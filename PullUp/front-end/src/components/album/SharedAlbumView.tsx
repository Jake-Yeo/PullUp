import AlbumCard from "./AlbumCard";
import { type Pullup } from "../pullup/types";

interface SharedAlbumViewProps {
    pullups: Pullup[];
}

export default function SharedAlbumView({pullups}: SharedAlbumViewProps) {
    const isEmpty = pullups.length === 0;
    return (
        <div className='box vertScroll' style={{ gridArea: 'box-2' }}>
            <h1>Pullup Albums</h1>
            <div className='albumResults'>
                {isEmpty && <p className='emptyMsg'>No pullup albums</p>}

                {pullups.map(({id, title, date, isHost}) => {
                    return <AlbumCard key={id} title={title} date={date} isHost={isHost} pullupId={id} />
                })}
            </div>
        </div>
    );
}