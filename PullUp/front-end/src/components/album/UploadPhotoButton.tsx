import { useRef, useEffect } from 'react';
import {MAX_FILE_SIZE, ALLOWED_MIME_TYPES, uploadPhoto} from '../../utils/album/photoUtils';
import { useToast } from '../toast/ToastProvider.js';

import '../Button.css';
import '../../pages/AlbumPage.css';

interface UploadPhotoButtonProps {
    pullupId: string;
    creator: string;
    disabled: boolean;
}

export default function UploadPhotoButton({pullupId, creator, disabled} : UploadPhotoButtonProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const {showToast} = useToast();

    useEffect(() => {
        const uploadSuccess = sessionStorage.getItem('photo_upload_success');
        
        if (uploadSuccess === 'true') {
            showToast({
                message: 'Photo was successfully uploaded to the shared album!',
                variant: 'success',
                autoDismiss: true,
            });

            sessionStorage.removeItem('photo_upload_success');
        }
    }, []);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        const file = files[0];
        if (file.size > MAX_FILE_SIZE) {
            showToast({
                message: "Image cannot exceed a file size of 5 MB",
                variant: 'error',
                autoDismiss: true,
            }); 
            return;
        } else if (!ALLOWED_MIME_TYPES.includes(file.type)) {
            showToast({
                message: "Only JPEGs or PNGs file types are allowed for upload",
                variant: 'error',
                autoDismiss: true,
            }); 
            return;
        }

        try {
            await uploadPhoto(file, pullupId, creator);
            sessionStorage.setItem('photo_upload_success', 'true');
            window.location.reload();
        } catch (e) {
            showToast({
                message: 'Failed to upload photo to the shared album. Please try again later!',
                variant: 'error',
                autoDismiss: true,
            }); 
        }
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