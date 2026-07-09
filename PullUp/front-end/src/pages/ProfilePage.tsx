import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'

import { MOCK_USER } from '../lib/mockUser'
import { useState } from 'react'
import { useToast } from '../components/toast/ToastProvider'

import './ProfilePage.css'

function ProfilePage() {
  
  const initialProfile = {
    displayName: MOCK_USER.name,
    // Get these from db, filled in when user creates account
    username: 'TODO: replace',
    bio: 'TODO: replace'
  }

  const { showToast } = useToast()
  
  const [displayName, setDisplayName] = useState(initialProfile.displayName);
  const [username, setUsername] = useState(initialProfile.username);
  const [bio, setBio] = useState(initialProfile.bio);
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleDiscard = () => {
    setDisplayName(initialProfile.displayName)
    setUsername(initialProfile.username)
    setBio(initialProfile.bio)
  }

  const handleSave = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    // TODO: save changes
    event.preventDefault()

    const updatedProfile = { displayName, username, bio }

    setIsSubmitting(true)

    try {

      // TODO: update db

      showToast({
        message: 'Profile updated successfully.',
        variant: 'success',
        autoDismiss: true,
      })
    } catch (error : any) {

      showToast({
        message: error.message ?? 'Something went wrong while updating your profile.',
        variant: 'error',
        autoDismiss: false,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Box
      component="form"
      className="modalForm profileForm"
      onSubmit={handleSave}
    >

      <h1>Profile</h1>

      <div className='profileHeader'>
        {/* TODO: replace with profile picture (use className='profilePicture') */}
        <div className="friendCardAvatar friendCardAvatarDefault profilePicture">{MOCK_USER.name.charAt(0)}</div>
        
        <div className='userDetails'>
          <h1>{displayName}</h1>
          {/* TODO: get numbers from db (?) */}
          <h2>15 friends  •  3 pullups hosted</h2>
        </div>
      </div>

      <div className='pullupField'>
        <h2>Display name</h2>
        <TextField
          id="profile-displayName"
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
          disabled={isSubmitting}
          fullWidth
        />
      </div>

      <div className='pullupField'>
        <h2>Username</h2>
        <TextField
          id="profile-username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          disabled={isSubmitting}
          fullWidth
        />
      </div>

      <div className='pullupField'>
        <h2>Bio</h2>
        <TextField
          id="profile-bio"
          value={bio}
          onChange={(event) => setBio(event.target.value)}
          disabled={isSubmitting}
          multiline
          minRows={3}
          maxRows={3}
          fullWidth
        />
      </div>

      <Box className="formActions profileActions">
        <Button
          type="button"
          variant="outlined"
          color="inherit"
          onClick={handleDiscard}
          disabled={isSubmitting}
          fullWidth
          >
            Discard
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting}
          fullWidth
        >
          {isSubmitting ? 'Saving…' : 'Save'}
        </Button>
      </Box>

    </Box>
  )
}

export default ProfilePage