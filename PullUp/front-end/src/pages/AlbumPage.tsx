import { useParams, Navigate } from 'react-router-dom';
import { type Pullup } from '../components/pullup/types';
import PhotoCard from '../components/album/PhotoCard';
import { useSelector } from 'react-redux'
import { useEffect, useState } from 'react';
import { useUserPullups } from '../hooks/useUserPullups';
import { getPullupPhotos, type GetPhotoResponse } from '../api/photo';
import Photo from '../utils/album/Photo';
import { MAX_CAPACITY } from '../utils/album/photoUtils';

import './AlbumPage.css';
import UploadPhotoButton from '../components/album/UploadPhotoButton';

export default function AlbumPage() {
    const { id } = useParams();
    const { _id: userId} = useSelector(
        (state: any) => state.user.currentUser,
    );

    const {upcoming, hosted} = useUserPullups(userId);
    const pullup : Pullup | undefined  = [...upcoming, ...hosted].find((pullup : Pullup) => pullup.id === id);
    if (!pullup) {
        return <Navigate to="/404-not-found" relative="route"/>;
    }

    const {isHost, title} = pullup
    const [photos, setPhotos] = useState<GetPhotoResponse[]>([]);
    const [refreshKey, setRefreshKey] = useState(0);
    useEffect(() => {
        const fetchPullupPhotos = async () => {
            const photos = await getPullupPhotos(id ?? '');
            setPhotos(photos);
        }

        const refreshInterval = 24*60*60*1000; // 24 hours * (60 minutes / hour) * (60 minutes / second) * (1000 second / ms)
        const intervalId = setInterval(fetchPullupPhotos, refreshInterval);
        
        fetchPullupPhotos();

        return () => {
            clearInterval(intervalId);
        }
    }, [refreshKey]);

    const incrementRefreshKey = () => {
        setRefreshKey(refreshKey + 1);
    }
    
    const shouldDisableUpload = photos.length === MAX_CAPACITY;
    const photoCards = photos.map(({presignedUrl, id, creator, reactions, dateTaken}) => <PhotoCard key={id} photo={new Photo(id, creator, presignedUrl, reactions, dateTaken)} isHost={isHost} onSuccess={incrementRefreshKey}/>)

    return (
        <div className='albumPage'>
            <div className='albumHeaderRow'>
                <h1> ({photos.length} / {MAX_CAPACITY}) Shared Album for "{title}</h1>
                <h1>"</h1>
                <UploadPhotoButton pullupId={id as string} creator={userId} disabled={shouldDisableUpload} onSuccess={incrementRefreshKey}/>
            </div>
            {(photos.length > 0) ? photoCards : <h2 style={{justifySelf: "center"}}>Upload some photos to get started!</h2>}
        </div>
    );
}