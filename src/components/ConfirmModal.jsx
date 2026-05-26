export default function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal confirm-modal" onClick={event => event.stopPropagation()}>
        <div className="confirm-icon">!</div>
        <h2>Are you sure?</h2>
        <p className="subtitle">{message}</p>
        <div className="modal-footer">
          <button onClick={onCancel}>Cancel</button>
          <button className="button-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  )
}