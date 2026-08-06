import { useState } from 'react'
import type { Reaction, ReactionId } from './ReactionTypes.ts'
import ActionPopover from './ActionPopover'
import Reactions from './Reactions'
import { type Reaction as RawReaction, type UpdateReactionPayload } from '../../api/photo.ts'
import { useToast } from '../toast/ToastProvider.tsx'
import { useModal } from '../modal/ModalContext.js'
import { useSelector } from 'react-redux'

import './PhotoCard.css'
import Photo from '../../utils/album/Photo.ts'

interface PhotoCardProps {
  photo: Photo;
  isHost: boolean;
  onSuccess: () => void;
}

function PhotoCard({photo, isHost, onSuccess} : PhotoCardProps) {
  const [showActions, setShowActions] = useState(false)
  const { showToast } = useToast();
  const { openModal } = useModal();
  const { _id: userId} = useSelector((state: any) => state.user.currentUser);

  const initalizeReactions = () : Reaction[]=> {
    const fireReactors = new Set<string>();
    const heartReactors = new Set<string>();
    const likeReactors = new Set<string>();

    photo.reactions.forEach(({reaction, reactor} : RawReaction) => {
      if (reaction === 'fire')
        fireReactors.add(reactor);
      else if (reaction === 'heart')
        heartReactors.add(reactor);
      else
        likeReactors.add(reactor);
    });

    return [
      { id: 'heart', reactors: heartReactors},
      { id: 'fire', reactors: fireReactors},
      { id: 'like', reactors: likeReactors}
    ];
  }

  const [reactions, setReactions] = useState<Reaction[]>(initalizeReactions);

  const handleMouseEnter = () => {
    setShowActions(true)
  }

  const handleMouseLeave = () => {
    setShowActions(false)
  }

  const handleReactionSelect = async (selectedId: ReactionId) => {
    const getUpdatePayload = () => {
      const updatePayload : UpdateReactionPayload = {
        "action": "add",
        "reaction": selectedId,
        "reactor": userId
      }
      const targetReaction : Reaction = reactions.find(({id}) => id === selectedId) as Reaction
      if (targetReaction.reactors.has(userId)) { // un-react
        updatePayload.action = "remove"
      } 
      return updatePayload;
    }
    
    const getUpdatedReactions = (current: Reaction[]) => {
      const nextReactions : Reaction[] = [];
      current.forEach(({id, reactors}) => {
        const notTargetReaction = (id !== selectedId);
        if (notTargetReaction) {
          nextReactions.push({id, reactors})
        } else {
          const newReactors = new Set(reactors);
          if (reactors.has(userId)) { // un-react
            newReactors.delete(userId);
            nextReactions.push({id, reactors: newReactors})
          } else { // react
            newReactors.add(userId);
            nextReactions.push({id, reactors: newReactors})
          }
      }
    });
      return nextReactions;
    }
    try {
      const updatePayload = getUpdatePayload();
      await photo.updateReaction(updatePayload);
      setReactions(getUpdatedReactions);
    } catch (e) {
      showToast({
        message: "Could not react to photo. Please try again later!",
        variant: "error",
        autoDismiss: true
      });
    }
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
    openModal('deletePhoto', {photo, onSuccess})
  }

  const handlePhotoCardClicked = () => {
    openModal('viewPhoto', photo.src)
  }

  const disableDelete : boolean = userId !== photo.creator && !isHost;

  return (
    <div className='photoCard'>
      <div className='photoContainer' onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        <img className="photoUpload" src={photo.src} crossOrigin='anonymous' onClick={handlePhotoCardClicked}/>
          <Reactions reactions={reactions}/>
          {showActions && 
          <ActionPopover 
            onReactionSelect={handleReactionSelect} 
            onDownload={handleDownload} 
            onDelete={handleDeleteClicked}
            disableDelete={disableDelete}
          />}
      </div>
    </div>
  );
}

export default PhotoCard;