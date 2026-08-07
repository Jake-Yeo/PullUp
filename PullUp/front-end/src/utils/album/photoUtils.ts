import ExifReader from 'exifreader';
import { uploadPhotoToPullup } from "../../api/photo";

export const MAX_CAPACITY = 50;
export const MAX_FILE_SIZE = 5242880;
export const MAX_UPLOAD_ARRAY_LENGTH = 5;
export const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png"];

export const uploadPhoto = async (file: File, pullupId: string, creator: string) => {
    const dateTaken = await extractDateTimeString(file);
    await uploadPhotoToPullup(pullupId, file, creator, dateTaken);
}

const isValidDateString = (input: string) => {
    return !Number.isNaN(Date.parse(input));
}

/**
 * 
 * @param file 
 * @returns A string accepted as a dateString by Javascript Date constructor / Date.parse() extracted from the specified
 * file or the or an ISO string for the current time as a fallback value
 */
const extractDateTimeString = async (file: File) => {
    const fallbackDate : string = (new Date()).toISOString();
    try {
        const tags = await ExifReader.load(file);
        const rawDateTime = tags.DateTimeOriginal?.description;

        if (!rawDateTime) {
            return fallbackDate;
        } else if (isValidDateString(rawDateTime)) {
            return rawDateTime;
        }
        
        const parts = rawDateTime.split(" ");
        if (parts.length < 2) {
            return fallbackDate
        }

        const [date, time] = parts;
        const rawOffsetTimeOriginal = tags.OffsetTimeOriginal?.description ?? ""
        const dateTimeString = `${date.replaceAll(":", "-")}T${time}${rawOffsetTimeOriginal}`;
        if (isValidDateString(dateTimeString)) {
            return dateTimeString;
        }

        return fallbackDate;
    } catch (e) {
        return fallbackDate;
    }
}