// TODO: update image with actual photos
import placeholder2 from '../../assets/placeholder2.png'
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchPullupCoverPhoto } from '../../api/photo';

import './AlbumCard.css'

interface AlbumCardProps {
  isHost: boolean;
  date: string;
  title: string;
  pullupId: string;
}

// /**
//  * @param daysRemaining - non-negative whole numbers (e.g. 0, 1, 2, etc.) 
//  */
// const getTimeRemainingString = (daysRemaining : number) => {
//   if (daysRemaining > 1) {
//     return `${daysRemaining} days remaining`;
//   } else if (daysRemaining == 1) {
//     return `${daysRemaining} day remaining`;
//   } else {
//     return `Expires today`
//   }
// }

const AlbumCard = ({isHost, title, date, pullupId} : AlbumCardProps) => {
  // const daysTillExpiry : number = 0;
  const navigate = useNavigate();
  const [coverPhoto, setCoverPhoto] = useState(placeholder2);

  useEffect(() => {
    fetchPullupCoverPhoto(pullupId, setCoverPhoto);
  }, []);

  const onClickHandler = () => {
    navigate(`/album/${pullupId}`)
  }
  return (
    <div className='albumCard' onClick={onClickHandler}>
        <img className='albumImg' src={coverPhoto} crossOrigin='anonymous'/>
        <div className='albumDetails'>
          <h2>{title}</h2>
          <p>{date}{isHost ? `\t•\t 👑` : ''}  </p>
          {/* <p className='timeRemaining'>{getTimeRemainingString(daysTillExpiry)}</p> */}
        </div>
    </div>
  );
}

export default AlbumCard