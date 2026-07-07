import './Circle.css'
import { useModal } from '../modal/ModalContext.js'


// Props: 
//  - name: string 
//  - img: url to image for circle 
interface CircleProps {
    name: string;
    id: string;
    members: any[];
    img?: string; // TODO: Update when caller passes in img prop
}

const Circle = ({ id, name, img, members }: CircleProps) => {
    const { openModal } = useModal()

    return (
        <div className="circle" onClick={() => openModal('editCircle', 
            { circleName: name, circleId: id, circleMembers: members })} 
        style={{ cursor: 'pointer' }}>
            <img src={img} />
            <h2 className='circleName'>{name}</h2>
        </div>
    )
}

export default Circle