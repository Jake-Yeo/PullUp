import { useParams } from 'react-router-dom';
import { type Pullup } from '../components/pullup/types';
import PhotoCard from '../components/album/PhotoCard';
import { useSelector } from 'react-redux'
import { useEffect, useState } from 'react';
import { useUserPullups } from '../hooks/useUserPullups';
import { getPullupPhotos, type GetPhotoResponse } from '../api/photo';
import { useToast } from '../components/toast/ToastProvider';
import Photo from '../utils/album/Photo';

import './AlbumPage.css';
import UploadPhotoButton from '../components/album/UploadPhotoButton';
import NotFound from '../components/album/NotFound';

export default function AlbumPage() {
    const { id } = useParams();
    const { _id: userId} = useSelector(
        (state: any) => state.user.currentUser,
    );
    
    const {upcoming, hosted} = useUserPullups(userId);
    const pullup : Pullup | undefined  = [...upcoming, ...hosted].find((pullup : Pullup) => pullup.id === id);
    if (!pullup) {
        return <NotFound/>
    }

    const {isHost, title} = pullup
    const [photos, setPhotos] = useState<GetPhotoResponse[]>([]);
    const {showToast} = useToast();
    useEffect(() => {
        const fetchPullupPhotos = async () => {
            const photos = await getPullupPhotos(id ?? '');
            setPhotos(photos);
        }

        const showDeleteToastIfNecessary = () => {
            const deleteSuccess = sessionStorage.getItem('photo_delete_success');
            if (deleteSuccess === "true") {
                showToast({
                    message: 'Photo was successfully deleted!',
                    variant: 'success',
                    autoDismiss: true,
                });
                sessionStorage.removeItem('photo_delete_success');
            }
        }
        
        fetchPullupPhotos();
        showDeleteToastIfNecessary();
    }, []);
    
    const photoCards = photos.map(({presignedUrl, id, creator, reactions}) => <PhotoCard key={id} photo={new Photo(id, creator, presignedUrl, reactions)} isHost={isHost}/>)

    return (
        <div className='albumPage'>
            <div className='albumHeaderRow'>
                <h1>Shared Album for {title}</h1>
                <UploadPhotoButton pullupId={id as string} creator={userId}/>
            </div>
            {(photos.length > 0) ? photoCards : <h2 style={{justifySelf: "center"}}>Upload some photos to get started!</h2>}
        </div>
    );
}