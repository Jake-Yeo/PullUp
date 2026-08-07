import Photo from '../../utils/album/Photo';

import './PhotoCard.css';

interface PhotoModalContextProps {
    pos: number; 
    photos: Photo[];
    onUpdate: (pos: number) => void;
}

export default function PhotoModalContent({pos, photos, onUpdate} : PhotoModalContextProps) {
    const targetPhoto = photos[pos];

    const hasNext = (pos + 1) < photos.length;
    const hasPrev = (pos - 1) >= 0;

    const getNext = () => {
        if (!hasNext) return;
        onUpdate(pos + 1);
    }

    const getPrev = () => {
        if (!hasPrev) return;
        onUpdate(pos - 1);
    }

    const getPrevButtonTooltip = () => {
        return hasPrev ? 'Previous photo' : 'No previous photo to view';
    }

    const getNextButtonTooltip = () => {
        return hasNext ? 'Next photo' : 'No next photo to view';
    }

    return (
        <div className='photoModalContent'>
            <button className='leftNavBtn' onClick={getPrev} disabled={!hasPrev} title={getPrevButtonTooltip()}>{'◀'}</button>
            <img className='expandedPhoto' src={targetPhoto.src} crossOrigin='anonymous'/>
            <button className='rightNavBtn' onClick={getNext} disabled={!hasNext} title={getNextButtonTooltip()}>{'▶'}</button>
        </div>
    )
}