import { REACTIONS, type Reaction } from './reaction.ts'
import './PhotoCard.css'

interface ReactionsProps {
  reactions: Reaction[];
}

const Reactions = ({reactions} : ReactionsProps) => {
  const visibleReactions = reactions.filter(
    (reaction) => reaction.count > 0
  )

  if (visibleReactions.length === 0) {
    return null;
  }

  return (
    <div className='reactionHeader'>
      {visibleReactions.map((reaction) => (
          <div key={reaction.id} className='reactionDisplay'>
            <p>{REACTIONS[reaction.id]} {reaction.count}</p>
          </div>
      ))}
    </div>
  )
}

export default Reactions