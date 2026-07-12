import { useSelector } from 'react-redux';
import { updateSocialCircle } from '../../redux/socialcircle/socialCircleActions.js';
import '../invitee/InviteePreview.css'
import { getSocialCircleMembers } from '../../redux/socialcircle/socialCircleActions.js'
import { useToast } from '../toast/ToastProvider.js';

// Component is based on InviteePreview, but for circles instead of friends

function getInitial(name: string) {
  return name.trim().charAt(0).toUpperCase();
}

function CirclePreview(
  {
    circles,
    selectedIds,
    friendId,
    onChange,
    error,
    onAddClick,
  }:
    {
      circles: any[];
      selectedIds: string[];
      friendId: string;
      onChange: (ids: string[]) => void;
      error?: string;
      onAddClick?: () => void;
    }
) {
  const userId = useSelector((state: any) => state.user.currentUser._id)
  const selectedSet = new Set<string>(selectedIds)
  const selectedCircles = circles.filter((circle) => selectedSet.has(circle.id))
  const { showToast } = useToast()

  const removeCircle = async (circleId: string) => {
    const oldMemberList = await getSocialCircleMembers(userId, circleId)
    const newMemberList = oldMemberList.filter((member: any) => member._id != friendId)
    console.log({ members: newMemberList.map((member: any) => member._id) })

    updateSocialCircle(userId, circleId, newMemberList.map((member: any) => member._id))
      .then(() => {
        onChange(selectedIds.filter((id) => id !== circleId))
        showToast({
          message: 'Removed from circle.',
          variant: 'success',
          autoDismiss: true,
        })
      })
      .catch((error: any) => {
        const message = typeof error === 'string' ? error : error?.message
        console.error(`Failed to remove friend from circle ${circleId}:`, message)
        showToast({
          message: message?.includes('2 or more')
            ? 'Cannot remove friend from circle of size 2.'
            : 'Failed to remove friend from circle.',
          variant: 'error',
          autoDismiss: true,
        })
      })
  }

  return (
    <div>
      <div className="inviteeCompactRow">
        <div className="inviteeSelectedList">
          {/* TODO: use profile picture if they have one */}
          {selectedCircles.map((circle) => (
            <div key={circle.id} className="inviteeChipWrap">
              <span className="inviteeChip" title={circle.name}>
                {getInitial(circle.name)}
              </span>
              <button
                type="button"
                className="inviteeChipRemove"
                aria-label={`Remove ${circle.name}`}
                onClick={() => removeCircle(circle.id)}
              >
                ×
              </button>
            </div>
          ))}
          <button
            type="button"
            className="inviteeAddBtn"
            onClick={onAddClick}
            aria-label='Add attendees'
          >
            <span className="inviteeAddBtnPlus" aria-hidden="true">+</span>
          </button>
        </div>
      </div>

      {error && <p className="inviteeError">{error}</p>}
    </div>
  )
}

export default CirclePreview
