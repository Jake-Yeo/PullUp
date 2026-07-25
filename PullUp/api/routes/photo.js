import express from 'express';
import { deletePhoto, getPhoto, updatePhotoReactions } from '../controllers/photoController.js';
import { validatePhotoExists, validatePhotoId, validatePhotoDeletionAuthorized, validateReactionPatchBody, validateToken } from '../middleware/validators.js';

const router = express.Router();

router.use(
    ['/:photo_id'],
    [validateToken, validatePhotoId, validatePhotoExists]
);

router.delete(
    ['/:photo_id'],
    [validatePhotoDeletionAuthorized]
);

router.use(
    ['/:photo_id/reactions'],
    [validateReactionPatchBody]
);

// GET /:photo_id - Return presigned URL for the image referenced by :photo_id
router.get("/:photo_id", getPhoto);

// DELETE /:photo_id - Delete the image referenced by :photo_id
router.delete("/:photo_id", deletePhoto);

// PATCH /:photo_id/reactions - Update reactions for the image referenced by :photo_id
router.patch("/:photo_id/reactions", updatePhotoReactions);

export default router;