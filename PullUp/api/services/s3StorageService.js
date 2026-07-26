import { S3Client, GetObjectCommand, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";

class S3StorageService {
  static fileExtension = {
    "image/jpeg" : "jpg",
    "image/png" : "png"
  };

  constructor() {
    this.s3Client = new S3Client({ region: process.env.AWS_REGION });
    this.bucketName = process.env.PULLUP_BUCKET_NAME;
    this.maxFileSize = 5242880; // 5 MB
    this.minFileSize = 1; // 1 Byte
    this.allowedMimeTypes = ["image/jpeg", "image/png"];
    this.signedGetUrls = new Map();
  }

  /**
   * 
   * @param {string} fileKey - Unique identifier for file on S3
   * @param {number} expiresInSeconds - Expiration time in seconds from creation time
   *
   */
  async getDownloadUrl(fileKey, expiresInSeconds) {
    const now = Date.now();
    if (!this.signedGetUrls.has(fileKey) || this.signedGetUrls.get(fileKey).expiresAt <= now) {
      const command = new GetObjectCommand({ 
        Bucket: this.bucketName, 
        Key: fileKey, 
        ResponseCacheControl: `max-age=${expiresInSeconds}`
      });

      const expiresAt = now + (expiresInSeconds * 1000); // expiry time in milliseconds
      const signedUrl = await getSignedUrl(this.s3Client, command, { expiresIn: expiresInSeconds });
      this.signedGetUrls.set(fileKey, {url: signedUrl, expiresAt});
    }
    return this.signedGetUrls.get(fileKey).url;
  }

  /**
   * 
   * @param {string} fileKey - Unique identifier for file on S3
   * @param {number} expiresInSeconds - Expiration time in seconds from creation time
   * @param {string} mimeType - Permissible content type for this link
   *
   */
  async getUploadUrl(fileKey, expiresInSeconds, mimeType) {
    const conditions = [
      ["content-length-range", this.minFileSize, this.maxFileSize],
      ["eq", "$Content-Type", mimeType]
    ];

    return createPresignedPost(this.s3Client, {
      Bucket : this.bucketName,
      Key : fileKey,
      Conditions : conditions,
      Fields : {
        "Content-Type" : mimeType
      },
      Expires: expiresInSeconds, 
    });
  }

  /**
   * 
   * @param {string} fileKey - Unique identifier for file on S3
   *
   */
  async deleteFile(fileKey) {
    const command = new DeleteObjectCommand({ Bucket: this.bucketName, Key: fileKey });
    await this.s3Client.send(command);
  }

  /**
   * @param {string} mimeType - Media type to get extension for
   * @returns {string} - File extension if it exists else empty string
   */
  getFileExtension(mimeType) {
    return S3StorageService.fileExtension[mimeType];
  }
  
}

export const storageService = new S3StorageService();