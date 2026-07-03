import './InviteePreview.css'

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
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

    // TODO: remove original
    // selectedIds: [];
    // error: any;
    // onChange: (selectedFriends: any[]) => void;
    // autoSelectAll: boolean;
    // showSocialCircles: boolean;
    // emptyMessage: string;
    // onAddClick?: () => void;
  }
) {

  const selectedSet = new Set<string>(selectedIds)
  const selectedFriends = friends.filter((friend) => selectedSet.has(friend.id))

  const removeFriend = (friendId: string) => {
    onChange(selectedIds.filter((id) => id !== friendId))
  }

  return (
    <div className={`InviteePreview${error ? ' InviteePreviewError' : ''}`}>

      <div className="inviteeCompactRow">
        <div className="inviteeSelectedList">
          {selectedFriends.map((friend) => (
            <div key={friend.id} className="inviteeChipWrap">
              <span className="inviteeChip" title={friend.name}>
                {getInitials(friend.name)}
              </span>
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
