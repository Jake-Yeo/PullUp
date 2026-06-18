import mongoose from 'mongoose';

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
