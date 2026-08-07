import mongoose from 'mongoose';
import { Pullup } from '../models/Pullup.js';
import { Photo } from '../models/Photo.js';
import { storageService } from '../services/s3StorageService.js';
import User from '../models/User.js';
import { auth } from 'express-oauth2-jwt-bearer';
import { ALBUM_MAX_CAPACITY } from '../constants/photo.js';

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
        console.log("idStr: ", idStr)
        console.log("user_id: ", user_id)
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
 * Middleware to validate that there is still space in a pullup for photo
 * Requires: validatePullupExists called before
 */
export const validateCapacityForPhotoUpload = async (req, res, next) => {
    if (req.pullup.photos.length === ALBUM_MAX_CAPACITY) {
        return res.status(400).json({error: "Album max capacity has been reached"});
    }
    next();
}

/**
 * Middleware to validate existence and validity of POST request body for /pullups/:pullup_id/photos endpoint
 */
export const validateUploadPhotoBody = async (req, res, next) => {
    const { mimeType, creator, fileSize, dateTaken } = req.body;

    if (!mimeType) {
        return res.status(404).json({ error: "Missing mimeType" });
    } else if (!creator) {
        return res.status(404).json({ error: "Missing creator" });
    } else if (!fileSize) {
        return res.status(404).json({ error: "Missing fileSize" });
    } else if (!dateTaken) {
        return res.status(404).json({error: "Missing dateTaken"});
    }

    if (!storageService.allowedMimeTypes.includes(mimeType)) {
        return res.status(415).json({ error: `Allowed values must be one of: ${storageService.allowedMimeTypes.toString()}`});
    } else if (!mongoose.Types.ObjectId.isValid(creator)) {
        return res.status(400).json({ error: "Invalid format for ID of creator" });
    } else if ((fileSize < storageService.minFileSize ) || (fileSize > storageService.maxFileSize) || !Number.isInteger(fileSize)) {
        return res.status(400).json({ error: `File size must be an integer within ${storageService.minFileSize} to ${storageService.maxFileSize} bytes` });
    } else if (Number.isNaN(Date.parse(dateTaken))) {
        return res.status(400).json({ error: `Invalid format for dateTaken` });
    } 
    
    next();
}

/**
 * Middleware to check if photo_id in request params is a valid object ID. 
 * If photo_id is valid object id, pass along to next middleware function. Otherwise, return 400 bad request
 */
export const validatePhotoId = (req, res, next) => {
    const photoId = req.params.photo_id;
    if (!mongoose.isObjectIdOrHexString(photoId)) {
        return res.status(400).json({ error: "Invalid Photo ID" });
    }

    next()
}

/**
 * Middleware to check if photo referenced by req.photo_id exists. 
 * If the photo referenced by photo_id exists, pass along to next middleware function. Otherwise, return 404 not found
 */
export const validatePhotoExists = async (req, res, next) => {
    const photo = await Photo.findById(req.params.photo_id).populate('pullup', 'creator photos');
    if (!photo) {
        return res.status(404).json({ error: "Photo not found" });
    } else {
        req.photo = photo;
    }
    
    next();
}

/**
 * Middleware to check photo params for reaction
 */
export const validateReactionPatchBody = (req, res, next) => {
    const { action, reaction, reactor } = req.body;

    const allowedActions = ["add", "remove"];
    const allowedReactions = ["heart", "fire", "like"];

    if (!allowedActions.includes(action)) {
        return res.status(400).json({ error: "action must be either 'add' or 'remove'" });
    }

    if (!allowedReactions.includes(reaction)) {
        return res.status(400).json({ error: `reaction must be one of: ${allowedReactions.join(", ")}` });
    }

    if (!mongoose.isObjectIdOrHexString(reactor)) {
        return res.status(400).json({ error: "reactor must be a valid ObjectId string" });
    }

    next();
}

/**
 * Middleware to check that users authID equals the authID in the JWT
 */
export const validateUserOwnership = async (req, res, next) => {
    try {
        const user_id = req.validatedUserId;
        
        const tokenAuthId = req.auth?.payload?.sub; 

        if (!tokenAuthId) {
            return res.status(401).json({ error: "Unauthorized: Invalid or missing token payload." });
        }

        const user = await User.findById(user_id);

        if (!user) {
            return res.status(404).json({ error: "User not found." });
        }

        if (user.authId !== tokenAuthId) {
            return res.status(403).json({ error: "Forbidden: You do not have permission to modify this resource." });
        }

        next();
    } catch (error) {
        console.error("Ownership validation error:", error);
        return res.status(500).json({ error: "Internal server error during authorization verification." });
    }
};

/**
 * Middleware to check that the owner of the token's authId is the creator of the pullup
 */
export const validatePullupOwnership = async (req, res, next) => {
    try {

        const { pullup_id } = req.params;
        const tokenAuthId = req.auth?.payload?.sub;

        if (!tokenAuthId) {
            return res.status(401).json({ error: "Unauthorized: Invalid or missing token payload." });
        }

        if (!pullup_id) {
            return res.status(400).json({ error: "Bad Request: Missing pullup ID parameter." });
        }

        const user = await User.findOne({ authId: tokenAuthId });
        if (!user) {
            return res.status(404).json({ error: "Authenticated user context not found in database." });
        }

        const pullup = await Pullup.findById(pullup_id);
        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found." });
        }

        if (!pullup.creator.equals(user._id)) {
            return res.status(403).json({ error: "Forbidden: You are not the creator of this pullup." });
        }

        next();
    } catch (error) {
        console.error("Pullup ownership validation error:", error);
        return res.status(500).json({ error: "Internal server error during ownership verification." });
    }
};

/**
 * Middleware to check that the owner of the token's authId is authorized to access the photo.
 * Requires: validatePhotoExists middleware called first to assert that photo exists
 */
export const validatePhotoDeletionAuthorized = async (req, res, next) => {
    try {
        const tokenAuthId = req.auth?.payload?.sub;
        const photo = req.photo;

        if (!tokenAuthId) {
            return res.status(401).json({ error: "Unauthorized: Invalid or missing token payload." });
        }

        const user = await User.findOne({ authId: tokenAuthId });
        if (!user) {
            return res.status(404).json({ error: "Authenticated user context not found in database." });
        }

        if (!photo.creator.equals(user._id) && !photo.pullup.creator.equals(user._id)) {
            return res.status(403).json({ 
                error: "Forbidden: You are neither the creator of this photo nor the host of the pullup this photo was uploaded to." 
            });
        }

        next();
    } catch (error) {
        console.error("Photo ownership validation error:", error);
        return res.status(500).json({ error: "Internal server error during ownership verification." });
    }
};

/**
 * Middleware to validate incoming Auth0 Bearer tokens.
 * Automatically throws a 401 Unauthorized if missing, expired, or tampered with.
 */
const DEFAULT_TEST_AUTH_ID = 'auth0|6a50a6f0ca7024dab33e7fda';

export const validateToken = (req, res, next) => {
    if (process.env.NODE_ENV === 'test') {
        const sub = req.headers['x-test-auth-id'] || DEFAULT_TEST_AUTH_ID;
        req.auth = { payload: { sub } };
        req.authId = sub;
        return next();
    }

    if (req.oidc?.isAuthenticated()) {
        const sub = req.oidc.user?.sub;
        req.auth = { payload: { sub } };
        req.authId = sub;
        return next();
    }

    return auth({
        audience: process.env.AUTH0_CLIENT_ID,
        issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
        tokenSigningAlg: 'RS256'
    })(req, res, (err) => {
        if (err) return next(err);

        req.authId = req.auth?.payload?.sub;
        next();
    });
};
