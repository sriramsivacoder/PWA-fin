import { Button } from "./Button";
import { Modal } from "./Modal";
function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  onConfirm,
  onClose
}) {
  return <Modal open={open} title={title} onClose={onClose}>
      <p className="text-sm leading-6 text-dark-400">{message}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="button" variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>;
}
export {
  ConfirmDialog
};
