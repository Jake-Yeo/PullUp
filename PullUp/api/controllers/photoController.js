
import { storageService } from "../services/s3StorageService.js";
import {Photo} from "../models/Photo.js";

/**
 * Get a presigned URL for a photo by ID
 */
export const getPhoto = async (req, res) => {
  try {
    const { photo_id: photoId } = req.params;
    const ttl = 300;

    const photo = await Photo.findById(photoId).select("creator fileKey");

    if (!photo) {
      return res.status(404).json({ error: "Photo not found" });
    }

    const presignedUrl = await storageService.getDownloadUrl(photo.fileKey, ttl);

    return res.status(200).json({
      creator: photo.creator,
      presignedUrl,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

/**
 * Delete a photo by ID
 */
export const deletePhoto = async (req, res) => {
  try {
    const { photo_id: photoId } = req.params;

    const photo = await Photo.findById(photoId).select("fileKey");

    if (!photo) {
      return res.status(404).json({ error: "Photo not found" });
    }

    await storageService.deleteFile(photo.fileKey);
    await photo.deleteOne();

    return res.status(200).json({ message: "Photo deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}