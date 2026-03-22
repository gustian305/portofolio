interface Props {
  isOpen: boolean
  title?: string
  children: React.ReactNode
  onClose: () => void
  onSubmit?: () => void
}

const Modal = ({ isOpen, title, children, onClose, onSubmit }: Props) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-lg">

        {title && (
          <h2 className="text-lg font-bold mb-4">{title}</h2>
        )}

        <div>{children}</div>

        <div className="flex justify-end gap-2 mt-6">
          <button onClick={onClose} className="px-4 py-2">
            Cancel
          </button>

          {onSubmit && (
            <button
              onClick={onSubmit}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Modal