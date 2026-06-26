import './Circle.css'

// Props: 
//  - name: string 
//  - img: url to image for circle 
interface CircleProps {
    name: string;
    img?: string; // TODO: Update when caller passes in img prop
}

const Circle = ({ name, img } : CircleProps) => {
    return (
        <div className="circle">
            <img src={img}/>
            <h2 className='circleName'>{name}</h2>
        </div>
    )
}

export default Circle