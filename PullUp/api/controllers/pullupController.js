import mongoose from 'mongoose';
import { randomUUID } from 'node:crypto';
import { storageService } from '../services/s3StorageService.js';
import { Pullup, Invitee } from '../models/Pullup.js';
import {Photo} from '../models/Photo.js';
import { moderatePullupFields } from '../utils/moderateContent.js';
import { DOWNLOAD_SECONDS_TO_LIVE, UPLOAD_SECONDS_TO_LIVE } from '../constants/photo.js';

const LOCATION_FIELDS = new Set(['lat', 'lng', 'address', 'name', 'placeId']);

const isValidLocation = (location, { allowNull = false } = {}) => {
    if (location === null) return allowNull;
    if (typeof location !== 'object' || Array.isArray(location)) return false;
    if (Object.keys(location).some(field => !LOCATION_FIELDS.has(field))) return false;
    if (!Number.isFinite(location.lat) || !Number.isFinite(location.lng)) return false;
    if (location.lat < -90 || location.lat > 90 || location.lng < -180 || location.lng > 180) return false;

    return ['address', 'name', 'placeId'].every(
        field => location[field] === undefined || typeof location[field] === 'string'
    );
};

/**
 * Create a new pullup
 */
export const createPullup = async (req, res) => {
    try {
        const { title, allowPlusOnes, description, location, creator, invitees, pullupDate } = req.body;

        if (typeof title !== 'string' || !title.trim() || allowPlusOnes === undefined || allowPlusOnes === null) {
            return res.status(400).json({ error: "title and allowPlusOnes are required" });
        }

        if (typeof allowPlusOnes !== 'boolean') {
            return res.status(400).json({ error: "allowPlusOnes must be a boolean", field: "allowPlusOnes" });
        }

        if (location !== undefined && !isValidLocation(location)) {
            return res.status(400).json({ error: "location must contain valid lat and lng coordinates", field: "location" });
        }

        if (!creator) {
            return res.status(400).json({ error: "creator is required" });
        }

        if (!Array.isArray(invitees) || invitees.length === 0) {
            return res.status(400).json({ error: "At least one invitee is required" });
        }

        if (!pullupDate) {
            return res.status(400).json({ error: "pullupDate is required", field: "dateTime" });
        }

        const parsedPullupDate = new Date(pullupDate);
        if (Number.isNaN(parsedPullupDate.getTime())) {
            return res.status(400).json({ error: "pullupDate is invalid", field: "dateTime" });
        }

        const floorNow = new Date();
        floorNow.setSeconds(0, 0);
        if (parsedPullupDate.getTime() < floorNow.getTime()) {
            return res.status(400).json({ error: "Date and time cannot be in the past", field: "dateTime" });
        }

        if (description?.length > 500) {
            return res.status(400).json({ error: "Description must not be greater than 500 characters", field: "description" });
        }

        const trimmedDescription = description?.trim() ?? '';
        const moderationViolations = moderatePullupFields({
            title: title.trim(),
            description: trimmedDescription,
        });
        if (moderationViolations.length > 0) {
            const violation = moderationViolations[0];
            return res.status(400).json({ error: violation.message, field: violation.field });
        }

        const inviteeSet = new Set(invitees.map(id => id.toString()))
        if (inviteeSet.size !== invitees.length) {
            return res.status(400).json({ error: "invitees must not contain duplicates"})
        }
        const inviteeIds = [...invitees];
        if (!inviteeIds.some(id => id.toString() === creator.toString())) {
            inviteeIds.push(creator)
        }

        const pullupData = {
            title: title.trim(),
            allowPlusOnes,
            pullupDate: parsedPullupDate,
            description: trimmedDescription,
            creator,
            album: { photos: [] },
            invitees: inviteeIds.map((inviteeId) => ({
                    inviteeId,
                    rsvp: inviteeId.toString() === creator.toString()
                })
            ),
        };

        if (location !== undefined) pullupData.location = location;

        const pullup = new Pullup(pullupData);
        const savedPullup = await pullup.save();

        return res.status(201).json({ id: savedPullup._id });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Get a specific pullup by ID
 */
export const getPullup = async (req, res) => {
    try {
        const pullup = req.pullup;
        await pullup.populate("creator", "name");
        await pullup.populate("invitees.inviteeId", "name");
        return res.status(200).json(pullup);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Delete a pullup by ID
 */
export const deletePullup = async (req, res) => {
    const deleteInvitees = async (invitees) => {
        const promises = [];
        invitees.forEach(invitee => {
            promises.push(invitee.deleteOne());
        });
        await Promise.all(promises);
    }

    const deletePhotos = async (photos) => {
        await Promise.all(photos.map((photo) => storageService.deleteFile(photo.fileKey)));
        await Photo.deleteMany({ _id: { $in: photos.map(photo => photo._id) } });
    }

    try {    
        const pullup = await req.pullup.populate('photos');

        const promises = [deleteInvitees(pullup.invitees), deletePhotos(pullup.photos)];
        await Promise.all(promises);
        const deleteResponse = await pullup.deleteOne();
        
        if (deleteResponse.deletedCount === 0) {
            return res.status(500).json({ error: "Failed to delete pullup" });
        }
        
        return res.status(200).json({ message: "Pullup deleted successfully" });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Update a pullup by ID
 * Note: This method is only for updating pullup fields. Updating invitees will be handled by a different endpoint.
 */
export const updatePullup = async (req, res) => {
    try {
        const pullup = req.pullup;  
        const { title, allowPlusOnes, description, location, pullupDate} = req.body;

        if (allowPlusOnes !== undefined && typeof allowPlusOnes !== 'boolean') {
            return res.status(400).json({ error: "allowPlusOnes must be a boolean", field: "allowPlusOnes" });
        }

        if (location !== undefined && !isValidLocation(location, { allowNull: true })) {
            return res.status(400).json({ error: "location must be null or contain valid lat and lng coordinates", field: "location" });
        }

        const moderationViolations = moderatePullupFields({ title, description });
        if (moderationViolations.length > 0) {
            const violation = moderationViolations[0];
            return res.status(400).json({ error: violation.message, field: violation.field });
        }
        
        // Update only expected fields
        if (title !== undefined) pullup.title = title;
        if (allowPlusOnes !== undefined) pullup.allowPlusOnes = allowPlusOnes;
        if (description?.length > 500) {
            return res.status(400).json({ error: "Description must not be greater than 500 characters", field: "description" });
        }
        pullup.description = description
        if (location !== undefined) pullup.location = location;
        if (pullupDate !== undefined) pullup.pullupDate = pullupDate;

        if (pullupDate) {
            const inputDate = new Date(pullupDate);
            const now = new Date();

            if (inputDate < now) {
                return res.status(400).json({ 
                    error: "pullupDate cannot be in the past." 
                });
            }
        }
        
        const updatedPullup = await pullup.save();
        await updatedPullup.populate("creator", "name");
        await updatedPullup.populate("invitees.inviteeId", "name");
        return res.status(200).json(updatedPullup);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Get RSVPs for a pullup (invitees who have RSVP'd)
 */
export const getRsvps = async (req, res) => {
    try {
        const pullup = req.pullup;
        
        // Filter invitees with rsvp: true and extract user ObjectIds
        const rsvpUserIds = pullup.invitees
            .filter(invitee => invitee.rsvp === true)
            .map(invitee => invitee.inviteeId);
        
        return res.status(200).json(rsvpUserIds);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Get all invitations for a pullup (all invitees)
 */
export const getInvitees = async (req, res) => {
    try {
        const pullup = req.pullup;
        
        // Extract all invitee ObjectIds and who invited them if they are a plus-one
        const invitees = pullup.invitees.map(invitee => ({
            inviteeId: invitee.inviteeId,
            extendedBy: invitee.extendedBy,
        }));
        
        return res.status(200).json(invitees);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Create new invitations for a pullup
 * Requires: List of invitees from req.body must not be involved in any existing invitations for this pullup.
 * The frontend is responsible for ensuring this invariant
 */
export const createInvitation = async (req, res) => {
    try {
        const pullup = req.pullup;
        const { invitees } = req.body;
        
        // Validate required field
        if (!Array.isArray(invitees) || invitees.length === 0 || invitees.some(invitee => !mongoose.isObjectIdOrHexString(invitee.inviteeId))) {
            return res.status(400).json({ error: "invitee_id's array is required and must not be empty" });
        }
        
        // Get existing invitee IDs for this pullup
        const existingInviteeIds = pullup.invitees.map(invitee => invitee.inviteeId.toString());
        
        // Check if any of the new invitees are already invited
        const alreadyInvited = invitees.filter(invitee => existingInviteeIds.includes(invitee.inviteeId.toString()));

        if (alreadyInvited.length > 0) {
            return res.status(400).json({ 
                error: "One or more invitees are already invited to this pullup",
                alreadyInvited: alreadyInvited
            });
        }
        
        // Create new invitation objects
        const newInvitations = invitees.map(invitee => ({
            inviteeId: invitee.inviteeId,
            rsvp: false,
            extendedBy: invitee.extendedBy,
        }));
        
        // Push all invitations to invitees array
        pullup.invitees.push(...newInvitations);
        
        // Save the pullup
        const updatedPullup = await pullup.save();
        
        // Get the _ids of the newly created invitations
        const createdInvitationIds = updatedPullup.invitees
            .slice(-newInvitations.length)
            .map(invitation => ({ id: invitation._id }));
        
        return res.status(201).json(
            pullup.invitees.map(invitee => ({
                inviteeId: invitee.inviteeId,
                extendedBy: invitee.extendedBy,
            }))
        );
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Remove invitations from a pullup
 * Requires: List of invitee_id's in the request body should all be involved in an invitation. The frontend is responsible for ensuring this invariant.
 */
export const removeInvitations = async (req, res) => {
    try {
        const pullup = req.pullup;
        const { user_ids: userIds } = req.body;
        
        // Validate required field
        if (!userIds || !Array.isArray(userIds) || userIds.length === 0 || userIds.some(userId => !mongoose.isObjectIdOrHexString(userId))) {
            return res.status(400).json({ error: "user_ids array is required and must not be empty" });
        }
        
        // Convert userIds to strings for comparison
        const userIdsToRemove = userIds.map(id => id.toString());
        
        // Filter out invitees matching the provided user IDs and their plus-one
        const initialCount = pullup.invitees.length;
        pullup.invitees = pullup.invitees.filter(
            invitee => {
                const inviteeId = invitee.inviteeId.toString();
                const extendedBy = invitee.extendedBy?.toString();

                const isRemovedInvitee = userIdsToRemove.includes(inviteeId);
                const isPlusOneOfRemovedUser = extendedBy && userIdsToRemove.includes(extendedBy)

                return !(
                    userIdsToRemove.includes(inviteeId) ||
                    (extendedBy && userIdsToRemove.includes(extendedBy))
                );
            }  
        );

        const removedCount = initialCount - pullup.invitees.length;
        
        // Save the pullup
        const updatedPullup = await pullup.save();
        
        return res.status(200).json({ 
            message: "Invitations removed successfully",
            removedCount: removedCount
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Update RSVP status for an invitation
 */
export const updateInvitationRsvp = async (req, res) => {
    try {
        const pullup = req.pullup;
        const invitationId = req.params.invitation_id;
        const { rsvp } = req.body;
        
        // Validate required field
        if (rsvp === undefined || typeof rsvp !== 'boolean') {
            return res.status(400).json({ error: "rsvp field is required" });
        }
        
        // Find the invitation in the invitees array
        const invitation = pullup.invitees.id(invitationId);
        
        if (!invitation) {
            return res.status(404).json({ error: "Invitation not found" });
        }
        
        // Update the rsvp field
        invitation.rsvp = rsvp;
        
        // Save the pullup
        await pullup.save();
        
        return res.status(200).json({ 
            message: "RSVP updated successfully",
            rsvp: invitation.rsvp
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Get a collection of presigned URLs to an album for a particular Pullup
 */
export const getPullupPhotos = async (req, res) => {
    try {
        const pullup = req.pullup;
        const ttl = DOWNLOAD_SECONDS_TO_LIVE
        
        const validPhotos = await Photo.find({ _id: { $in: pullup.photos } }).sort({dateTaken : "asc"});
        const photos = await Promise.all(
            validPhotos.map(async (photo) => {            
                return {
                    id: photo._id,
                    creator: photo.creator,
                    presignedUrl: await storageService.getDownloadUrl(photo.fileKey, ttl),
                    reactions: photo.reactions,
                    dateTaken: photo.dateTaken
                };
            }));

        return res.status(200).json(photos);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

/**
 * Upload a photo to a particular Pullup
 * @returns a presigned URL to upload the photo
 */
export const uploadPullupPhoto = async (req, res) => {
    try {
        const pullup = req.pullup;
        const { mimeType, creator, dateTaken } = req.body;
        const fileKey = `${randomUUID()}.${storageService.getFileExtension(mimeType)}`;
        const photo = await Photo.create({
            creator,
            dateTaken,
            fileKey,
            pullup : pullup._id
        });

        pullup.photos.push(photo._id);

        await pullup.save();

        const ttl = UPLOAD_SECONDS_TO_LIVE;
        const presignedUrl = await storageService.getUploadUrl(fileKey, ttl, mimeType);

        return res.status(201).json({ id: photo._id, presignedUrl });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
