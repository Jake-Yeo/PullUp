import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import IconButton from '@mui/material/IconButton'

import './AppModal.css'

function AppModal({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog className='appModal'
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >

      <DialogTitle>{title}</DialogTitle>

      <DialogContent>{children}</DialogContent>

    </Dialog>
  )
}

export default AppModal