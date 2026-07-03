// import { useEffect } from 'react'
// import './Modal.css'

// interface ModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   titleId: string;
//   children: any;
//   title?: string;
// }

// function Modal({ isOpen, onClose, title, titleId, children } : ModalProps) {
//   useEffect(() => {
//     if (!isOpen) return undefined

//     const previousOverflow = document.body.style.overflow
//     document.body.style.overflow = 'hidden'

//     const handleKeyDown = (event : KeyboardEvent) => {
//       if (event.key === 'Escape') {
//         onClose()
//       }
//     }

//     window.addEventListener('keydown', handleKeyDown)
//     return () => {
//       document.body.style.overflow = previousOverflow
//       window.removeEventListener('keydown', handleKeyDown)
//     }
//   }, [isOpen, onClose])

//   if (!isOpen) return null

//   return (
//     <div
//       className="modalBackdrop"
//       onClick={onClose}
//       role="presentation"
//     >
//       <div
//         className="modalDialog"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby={titleId}
//         onClick={(event) => event.stopPropagation()}
//       >
//         {title && (
//           <h2 id={titleId} className="modalTitle">
//             {title}
//           </h2>
//         )}
//         {children}
//       </div>
//     </div>
//   )
// }

// export default Modal
