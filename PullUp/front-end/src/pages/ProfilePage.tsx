import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { styled } from '@mui/material/styles'
import { useAuth0 } from '@auth0/auth0-react'

import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useToast } from '../components/toast/ToastProvider'
import { updateUser } from '../redux/user/userActions'

const LogoutButton = styled(Button)(({ theme }) => ({
  '&&': {
    backgroundColor: theme.palette.error.main,
    color: '#fff',
    boxShadow: 'none',
    '&:hover': {
      backgroundColor: theme.palette.error.dark,
      boxShadow: 'none',
    },
    '&:disabled': {
      backgroundColor: theme.palette.error.light,
      color: '#fff',
    },
  },
}))

import './ProfilePage.css'

function ProfilePage() {
  const { logout } = useAuth0()
  const { showToast } = useToast()

  const reduxUser = useSelector((state: any) => state.user?.currentUser);

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (reduxUser) {
      setDisplayName(reduxUser.name || '');
      setUsername(reduxUser.username || 'TODO: replace');
    }
  }, [reduxUser])

  const handleDiscard = () => {
    if (reduxUser) {
      setDisplayName(reduxUser.name || '');
      setUsername(reduxUser.username || '');
    }
  }

  const handleSave = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!reduxUser?._id) {
      showToast({
        message: 'Unable to update profile: User ID is missing.',
        variant: 'error',
        autoDismiss: false,
      })
      return;
    }

    setIsSubmitting(true)

    try {
      await updateUser(reduxUser._id, displayName, username);

      showToast({
        message: 'Profile updated successfully.',
        variant: 'success',
        autoDismiss: true,
      })
    } catch (error) {
      showToast({
        message: 'Something went wrong while updating your profile.',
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
        <div className="friendCardAvatar friendCardAvatarDefault profilePicture">
          {displayName ? displayName.charAt(0) : '?'}
        </div>

        <div className='userDetails'>
          <h1>{displayName}</h1>
          <h2>{reduxUser?.friends?.length || 0} friends</h2>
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
          slotProps={{
            htmlInput: {
              pattern: "(?!\\s+$)[a-zA-Z\\s.']{1,50}$",
              title: "Name can only contain alphanumeric characters, and periods; 50 characters max",
              required: true
            }
          }}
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
          slotProps={{
            htmlInput: {
              pattern: `[a-zA-Z0-9\\._\\-]{1,50}$`,
              title: "Username can only contain alphanumeric characters, hyphens, underscore, and periods; 50 characters max",
              required: true
            }
          }}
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
        <LogoutButton
          type="button"
          variant="contained"
          disabled={isSubmitting}
          onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
          fullWidth
        >
          {isSubmitting ? 'Logging out…' : 'Log out'}
        </LogoutButton>
      </Box>
    </Box>
  )
}

export default ProfilePage