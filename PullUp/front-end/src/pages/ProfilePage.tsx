import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'

import { MOCK_USER } from '../lib/mockUser'

import './ProfilePage.css'

function ProfilePage() {

  const handleDiscard = () => {
    // TODO: discard any changes
  }

  const handleSave = async () => {
    // TODO: save changes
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
          <h1>{MOCK_USER.name}</h1>
          {/* TODO: update # friends and date joined */}
          <h2>15 friends  •  Joined on Sep 3, 2025</h2>
        </div>
      </div>

      <div className='pullupField'>
        <h2>Display name</h2>
        <TextField
          id="pullup-title"
          value="title"
          // onChange={(event) => setTitle(event.target.value)}
          // disabled={isSubmitting}
          fullWidth
        />
      </div>

      <div className='pullupField'>
        <h2>Username</h2>
        <TextField
          id="pullup-title"
          value="title"
          // onChange={(event) => setTitle(event.target.value)}
          // disabled={isSubmitting}
          fullWidth
        />
      </div>

      <div className='pullupField'>
        <h2>Bio</h2>
        <TextField
          id="pullup-description"
          value="some description"
          // onChange={(event) => setDescription(event.target.value)}
          // disabled={isSubmitting}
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
          // disabled={isSubmitting}
          fullWidth
          >
            Discard
        </Button>
        <Button
          type="submit"
          variant="contained"
          // disabled={isSubmitting}
          fullWidth
        >
          Save
          {/* {isSubmitting ? 'Saving…' : 'Save'} */}
        </Button>
      </Box>

    </Box>
  )
}

export default ProfilePage