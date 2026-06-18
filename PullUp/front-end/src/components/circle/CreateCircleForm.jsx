import Box from '@mui/material/Box'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const CreateCircleForm = () => {
    return (
        <Box sx={style}>
            <h1>This is the form for creating a circle</h1>
        </Box>
    )
}

export default CreateCircleForm
