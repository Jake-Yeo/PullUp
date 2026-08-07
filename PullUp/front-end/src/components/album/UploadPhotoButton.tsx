import { useRef } from 'react';
import {MAX_FILE_SIZE, ALLOWED_MIME_TYPES, MAX_UPLOAD_ARRAY_LENGTH, uploadPhoto} from '../../utils/album/photoUtils';
import { useToast } from '../toast/ToastProvider.js';

import '../Button.css';
import '../../pages/AlbumPage.css';

interface UploadPhotoButtonProps {
    pullupId: string;
    creator: string;
    disabled: boolean;
    onSuccess: () => void;
}

export default function UploadPhotoButton({pullupId, creator, disabled, onSuccess} : UploadPhotoButtonProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const {showToast} = useToast();

    const validateFiles = (files : File[]) => {
        const anyFileTooBig = files.some(({size}) => size > MAX_FILE_SIZE);
        const anyFileMimeTypeUnsupported = files.some(({type})=> !ALLOWED_MIME_TYPES.includes(type)); 

        if (anyFileTooBig) {
            showToast({
                message: "The maximum size per image is 5 MB",
                variant: 'error',
                autoDismiss: true,
            }); 
            return false;
        } else if (anyFileMimeTypeUnsupported) {
            showToast({
                message: "Only JPEGs or PNGs file types are allowed for upload",
                variant: 'error',
                autoDismiss: true,
            }); 
            return false;
        } else if (files.length > MAX_UPLOAD_ARRAY_LENGTH) {
            showToast({
                message: `You can only upload a maximum of ${MAX_UPLOAD_ARRAY_LENGTH} images at a time!`,
                variant: 'error',
                autoDismiss: true,
            }); 
            return false;
        }
        return true;
    }

    const uploadFiles = async (files: File[]) => {
        try {
            const promises = files.map(async (file) => await uploadPhoto(file, pullupId, creator));
            await Promise.all(promises);
            onSuccess();
            showToast({
                message: 'Successfully uploaded photos to the shared album!',
                variant: 'success',
                autoDismiss: true,
            });
        } catch (e) {
            showToast({
                message: 'Failed to upload photos to the shared album. Please try again later!',
                variant: 'error',
                autoDismiss: true,
            }); 
        }
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        const filesToUpload = [...files];
        if (!validateFiles(filesToUpload)) return;
        
        await uploadFiles(filesToUpload);
    }

    const onClickHandler = () => {
        fileInputRef.current?.click();
    }

    const getTooltipString = () => {
        const disableTooltip = "Max capacity has been reached for this shared album. To upload a new photo, delete a photo to make room!";
        return disabled ? disableTooltip : "";
    }
    
    return (
        <>
            <input
                type='file'
                accept='image/jpeg, image/png'
                hidden={true}
                onChange={handleFileChange}
                ref={fileInputRef}
                multiple={true}
            />
            <button 
                className='smallBtn uploadButton' 
                type="button" 
                onClick={onClickHandler} 
                disabled={disabled}
                title={getTooltipString()}
            >
                Upload Photo
            </button>
        </>
    )
}