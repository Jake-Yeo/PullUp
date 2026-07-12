// TODO: update image with actual photos
import placeholder2 from '../../assets/placeholder2.png'

import './AlbumCard.css'

interface AlbumCardProps {
  host: string;
  date: string;
  title: string;
}

const AlbumCard = ({host, title, date} : AlbumCardProps) => {
  return (
    <div className='albumCard'>
        <img className='albumImg' src={placeholder2} />
        <div className='albumDetails'>
          <h2>{title}</h2>
          <p>{date}  •  Hosted by {host}</p>
          <p className='timeRemaining'>7 day(s) remaining</p>
        </div>
    </div>
  )
}

export default AlbumCard