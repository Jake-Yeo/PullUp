import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'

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
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: "24px" } } }}
    >

      <DialogTitle
        sx={{
          textAlign: "center",
          pt: 4, pb: 0,
          fontSize: "var(--h1-font-size)",
          fontWeight: "bold",
          color: "var(--text-primary)"
        }}
      >
        {title}
      </DialogTitle>

      <DialogContent sx={{  px: 4.5, pt: 0, pb: 4, }}>
				{children}
			</DialogContent>

    </Dialog>
  )
}

export default AppModal
