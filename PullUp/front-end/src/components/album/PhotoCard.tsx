import { useState , useEffect} from 'react'
import type { Reaction } from './reaction.ts'
import ActionPopover from './ActionPopover'
import Reactions from './Reactions'
import { useToast } from '../toast/ToastProvider.tsx'
import { useModal } from '../modal/ModalContext.js'

import './PhotoCard.css'
import Photo from '../../utils/album/Photo.ts'
import { getPhoto } from '../../api/photo.ts'

interface PhotoCardProps {
  photo: Photo;
}

function PhotoCard({photo} : PhotoCardProps) {
  const [showActions, setShowActions] = useState(false)
  const [imageSrc, setImageSrc] = useState<string>(photo.src);
  const { showToast } = useToast();
  const { openModal } = useModal();

  useEffect(() => {
    const refreshPresignedUrl = async () => {
      const {presignedUrl} = await getPhoto(photo.id);
      photo.src = presignedUrl;
      setImageSrc(presignedUrl);
    }

    const refreshInterval = 250 * 1000 // 250 seconds * 1000 (ms / second)
    setInterval(refreshPresignedUrl, refreshInterval);
  }, [])

  // TODO: get from db
  const [reactions, setReactions] = useState<Reaction[]>([
    { id: 'heart', count: 1, },
    { id: 'fire', count: 0, },
    { id: 'like', count: 6, }
  ])

  const handleMouseEnter = () => {
    setShowActions(true)
  }

  const handleMouseLeave = () => {
    setShowActions(false)
  }

  const handleReactionSelect = (selectedId: Reaction['id']) => {
    setReactions((current) => 
      current.map((reaction) => 
        reaction.id === selectedId ? {
          ...reaction,
          count: reaction.count + 1
        } : reaction
      )
    )
  }

  const handleDownload = async () => {
    try {
      await photo.download();
    } catch (e) {
      showToast({
        message: "Download failed. Please try again later!",
        variant: 'error',
        autoDismiss: true,
      }); 
    } 
  }

  const handleDeleteClicked = () => {
    openModal('deletePhoto', {photo})
  }

  const handlePhotoCardClicked = () => {
    openModal('viewPhoto', {photo})
  }

  return (
    <div className='photoCard'>
      <div className='photoContainer' onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        <img className="photoUpload" src={imageSrc} crossOrigin='anonymous' onClick={handlePhotoCardClicked}/>
          <Reactions reactions={reactions}/>
          {showActions && <ActionPopover onReactionSelect={handleReactionSelect} onDownload={handleDownload} onDelete={handleDeleteClicked}/>}
      </div>
    </div>
  );
}

export default PhotoCard;