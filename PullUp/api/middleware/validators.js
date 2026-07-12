import mongoose from 'mongoose';
import {Pullup} from '../models/Pullup.js';
import { storageService } from '../services/s3StorageService.js';

/**
 * Middleware to validate user_id parameter
 * Attaches validated ID to req.validatedUserId if valid
 */
export const validateUserParam = (req, res, next) => {
    const { user_id } = req.params;

    if (user_id === undefined || user_id === null) {
        return res.status(400).json({ error: "Missing user_id" });
    }

    const idStr = (typeof user_id === 'string' ? user_id.trim() : String(user_id));
    if (!idStr) {
        return res.status(400).json({ error: "Empty user_id" });
    }

    if (!mongoose.Types.ObjectId.isValid(idStr)) {
        return res.status(400).json({ error: "Invalid user_id format" });
    }

    req.validatedUserId = idStr;
    next();
};

/**
 * Middleware to validate social_circle_id parameter
 * Attaches validated ID to req.validatedSocialCircleId if valid
 */
export const validateSocialCircleParam = (req, res, next) => {
    const { social_circle_id } = req.params;

    if (!social_circle_id) {
        return res.status(400).json({ error: "Missing social_circle_id" });
    }

    if (!mongoose.Types.ObjectId.isValid(social_circle_id)) {
        return res.status(400).json({ error: "Invalid social_circle_id format" });
    }

    req.validatedSocialCircleId = social_circle_id;
    next();
};

/**
 * Middleware to check if pullup referenced by req.pullup_id exists. 
 * If pullupId is valid object id, pass along to next middleware function, otherwise return 400 bad request
 */
export const validatePullupId = (req, res, next) => {
    const pullupId = req.params.pullup_id;
    if (!mongoose.isObjectIdOrHexString(pullupId)) {
        return res.status(400).json({ error: "Invalid Pullup ID" });
    }

    next()
}

/**
 * Middleware to check if pullup referenced by req.pullup_id exists. 
 * If pullupId is valid object id, pass along to next middleware function, otherwise return 400 bad request
 */
export const validateInvitationId = (req, res, next) => {
    const invitationId = req.params.invitation_id;
    if (!mongoose.isObjectIdOrHexString(invitationId)) {
        return res.status(400).json({ error: "Invalid Invitation ID" });
    }

    next()
}

/**
 * Middleware to check if pullup referenced by req.pullup_id exists. 
 * If pullup exists, attach pullup to req.pullup, otherwise return 404 not found response 
 * Requires: req.params.pullup_id is a valid objectId
 */
export const validatePullupExists = async (req, res, next) => {
    const pullup = await Pullup.findById(req.params.pullup_id);
    if (!pullup) {
        return res.status(404).json({ error: "Pullup not found" });
    } else {
        req.pullup = pullup
    }
    next()
}

/**
 * Middleware to validate existence and validity of POST request body for /pullups/:pullup_id/photos endpoint
 */
export const validateUploadPhotoBody = async (req, res, next) => {
    const { mimeType, creator, fileSize } = req.body;

    if (!mimeType) {
        return res.status(404).json({ error: "Missing mimeType" });
    } else if (!creator) {
        return res.status(404).json({ error: "Missing creator" });
    } else if (!fileSize) {
        return res.status(404).json({ error: "Missing fileSize" });
    }

    if (!storageService.allowedMimeTypes.includes(mimeType)) {
        return res.status(415).json({ error: `Allowed values must be one of: ${storageService.allowedMimeTypes.toString()}`});
    } else if (!mongoose.Types.ObjectId.isValid(creator)) {
        return res.status(400).json({ error: "Invalid format for ID of creator" });
    } else if (fileSize > storageService.maxFileSize) {
        return res.status(400).json({ error: `File size exceeds maximum allowed size of: ${storageService.maxFileSize} bytes` });
    }
    
    next();
}

/**
 * Middleware to check if photo referenced by req.photo_id exists. 
 * If photo_id is valid object id, pass along to next middleware function, otherwise return 400 bad request
 */
export const validatePhotoId = (req, res, next) => {
    const photoId = req.params.photo_id;
    if (!mongoose.isObjectIdOrHexString(photoId)) {
        return res.status(400).json({ error: "Invalid Photo ID" });
    }

    next()
}