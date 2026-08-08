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

    const getPrevButtonTooltip = 'Previous photo';
    const getNextButtonTooltip = 'Next photo';

    return (
        <div className='photoModalContent'>
            {hasPrev && <button className='leftNavBtn' onClick={getPrev} title={getPrevButtonTooltip}>{'◀'}</button>}
            <img className='expandedPhoto' src={targetPhoto.src} crossOrigin='anonymous'/>
            {hasNext && <button className='rightNavBtn' onClick={getNext} title={getNextButtonTooltip}>{'▶'}</button>}
        </div>
    )
}