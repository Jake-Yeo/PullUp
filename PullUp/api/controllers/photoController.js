
import mongoose from "mongoose";
import { storageService } from "../services/s3StorageService.js";
import {Photo} from "../models/Photo.js";

/**
 * Get a presigned URL for a photo by ID
 */
export const getPhoto = async (req, res) => {
  try {
    const { photo_id: photoId } = req.params;
    const ttl = 300;

    const photo = await Photo.findById(photoId);

    if (!photo) {
      return res.status(404).json({ error: "Photo not found" });
    }

    const presignedUrl = await storageService.getDownloadUrl(photo.fileKey, ttl);

    return res.status(200).json({
      creator: photo.creator,
      presignedUrl,
      reactions: photo.reactions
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

/**
 * Update the reactions for a photo
 */
export const updatePhotoReactions = async (req, res) => {
  try {
    const { photo_id: photoId } = req.params;
    const { action, reaction, reactor : rawReactor } = req.body;

    const reactor = new mongoose.Types.ObjectId(rawReactor);
    const photo = await Photo.findById(photoId);

    if (!photo) {
      return res.status(404).json({ error: "Photo not found" });
    }

    const alreadyReacted = photo.reactions.some(({reaction: storedReaction, reactor : storedReactor}) => (storedReaction === reaction) && (storedReactor.equals(reactor)));

    if (action === "add") {
      if (alreadyReacted) {
        return res.status(400).json({ error: "Reaction already exists for this user" });
      } else {
        photo.reactions.push({ reaction, reactor });
      }
    } else {
      if (!alreadyReacted) {
        return res.status(400).json({ error: "User has never reacted with this reaction before" });
      }
      photo.reactions = photo.reactions.filter(({reaction: storedReaction, reactor: storedReactor}) => (storedReaction !== reaction) || !(storedReactor.equals(reactor)));
    }

    const updatedPhoto = await photo.save();

    return res.status(200).json({ reactions: updatedPhoto.reactions });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}