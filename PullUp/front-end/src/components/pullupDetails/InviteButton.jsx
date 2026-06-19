import './PullupDetailsForm.css';

export default function InviteButton({pullup, onInvite, isHost}) {
    const label = isHost ? "Invite Friends" : "Invite Plus Ones";

    return (
        <button className="invite-button">
            {label}
        </button>
    );
}