import './InviteePreview.css'
import { Tooltip } from '@mui/material';

function getInitial(name: string) {
  return name.trim().charAt(0).toUpperCase();
}

function InviteePreview(
  {
    friends,
    selectedIds,
    onChange,
    error,
    onAddClick,
  } : 
  {
    friends: any[];
    selectedIds: string[];
    onChange: (ids: string[]) => void;
    error?: string;
    onAddClick?: () => void;

    // TODO: add back empty msg ?
    // emptyMessage: string;
  }
) {

  const selectedSet = new Set<string>(selectedIds)
  const selectedFriends = friends.filter((friend) => selectedSet.has(friend.id))

  const removeFriend = (friendId: string) => {
    onChange(selectedIds.filter((id) => id !== friendId))
  }

  const getPlusOneTooltip = (friend: any) => {
    if (!friend.isPlusOne) {
      return friend.name
    }

    const inviter = friends.find((person) => person.id === friend.extendedBy)
    return `${friend.name} (${inviter.name}'s +1)`
  }

  return (
    <div>
      <div className="inviteeCompactRow">
        <div className="inviteeSelectedList">
          {/* TODO: use profile picture if they have one */}
          {selectedFriends.map((friend) => (
            <div key={friend.id} className="inviteeChipWrap">
              <Tooltip title={getPlusOneTooltip(friend)}>
                <span className="inviteeChip">
                  {getInitial(friend.name)}
                </span>
              </Tooltip>
              <button
                type="button"
                className="inviteeChipRemove"
                aria-label={`Remove ${friend.name}`}
                onClick={() => removeFriend(friend.id)}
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

export default InviteePreview
