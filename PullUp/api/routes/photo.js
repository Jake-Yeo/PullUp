import express from 'express';
import { getPhoto, deletePhoto } from '../controllers/photoController.js';
import { validatePhotoId } from '../middleware/validators.js';

const router = express.Router();

router.use(
    ['/:photo_id'],
    [validatePhotoId]
);

// GET /:photo_id - Return presigned URL for the image referenced by :photo_id
router.get("/:photo_id", getPhoto);

// DELETE /:photo_id - Delete the image referenced by :photo_id
router.delete("/:photo_id", deletePhoto);

export default router;