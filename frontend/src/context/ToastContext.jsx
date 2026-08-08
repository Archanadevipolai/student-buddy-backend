import { useCallback, useMemo, useState } from "react";
import { ToastContext } from "./contexts";
import ToastViewport from "../components/ui/Toast";

let toastId = 0;

export function ToastProvider({ children, duration = 4000 }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    ({ title, description, variant = "info", timeout = duration }) => {
      toastId += 1;
      const id = toastId;
      setToasts((current) => [...current, { id, title, description, variant }]);
      if (timeout) {
        setTimeout(() => dismiss(id), timeout);
      }
      return id;
    },
    [dismiss, duration],
  );

  const value = useMemo(
    () => ({
      toasts,
      notify,
      dismiss,
      success: (title, description) => notify({ title, description, variant: "success" }),
      error: (title, description) => notify({ title, description, variant: "error" }),
      info: (title, description) => notify({ title, description, variant: "info" }),
      warning: (title, description) => notify({ title, description, variant: "warning" }),
    }),
    [toasts, notify, dismiss],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export default ToastProvider;
