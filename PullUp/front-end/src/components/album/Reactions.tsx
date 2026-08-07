import { REACTIONS, type Reaction } from './ReactionTypes.ts'
import './PhotoCard.css'

interface ReactionsProps {
  reactions: Reaction[];
}

const Reactions = ({reactions} : ReactionsProps) => {
  const visibleReactions = reactions.filter(
    (reaction) => reaction.reactors.size > 0
  )

  if (visibleReactions.length === 0) {
    return null;
  }

  return (
    <div className='reactionHeader'>
      {visibleReactions.map((reaction) => (
          <div key={reaction.id} className='reactionDisplay'>
            <p>{REACTIONS[reaction.id]} {reaction.reactors.size}</p>
          </div>
      ))}
    </div>
  )
}

export default Reactions