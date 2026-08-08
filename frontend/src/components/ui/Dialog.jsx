import { AlertTriangle, Info } from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";
import cn from "../../utils/cn";

const TONES = {
  default: { icon: Info, wrap: "bg-coral-100 text-coral-600", confirm: "primary" },
  danger: { icon: AlertTriangle, wrap: "bg-error-soft text-error", confirm: "danger" },
};

/** Confirmation dialog built on top of Modal. */
export default function Dialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "default",
  loading = false,
}) {
  const { icon: Icon, wrap, confirm } = TONES[tone] ?? TONES.default;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      title={title}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button variant={confirm} onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex gap-4">
        <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl", wrap)}>
          <Icon className="h-5 w-5" />
        </span>
        <p className="text-sm leading-relaxed text-ink-muted">{message}</p>
      </div>
    </Modal>
  );
}
