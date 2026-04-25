// src/context/ToastContext.jsx
import { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

const ICONS = {
  success: CheckCircle,
  error:   XCircle,
  warning: AlertCircle,
  info:    Info,
};

const STYLES = {
  success: 'border-green-400/40 bg-green-950/80 text-green-300',
  error:   'border-red-400/40 bg-red-950/80 text-red-300',
  warning: 'border-amber-400/40 bg-amber-950/80 text-amber-300',
  info:    'border-blue-400/40 bg-blue-950/80 text-blue-300',
};

function Toast({ toast, onDismiss }) {
  const Icon = ICONS[toast.type];
  return (
    <div
      className={`flex items-start gap-3 border backdrop-blur-md px-4 py-3.5 rounded-sm shadow-xl min-w-[260px] max-w-sm animate-fade-up ${STYLES[toast.type]}`}
    >
      <Icon size={16} className="shrink-0 mt-0.5" />
      <div className="flex-1">
        {toast.title && <p className="font-sans text-xs font-semibold mb-0.5">{toast.title}</p>}
        <p className="font-sans text-xs leading-relaxed opacity-90">{toast.message}</p>
      </div>
      <button onClick={() => onDismiss(toast.id)} className="shrink-0 opacity-50 hover:opacity-100 transition-opacity">
        <X size={13} />
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts(p => p.filter(t => t.id !== id));
  }, []);

  const toast = useCallback(({ type = 'info', title, message, duration = 4000 }) => {
    const id = Date.now() + Math.random();
    setToasts(p => [...p, { id, type, title, message }]);
    if (duration > 0) setTimeout(() => dismiss(id), duration);
  }, [dismiss]);

  // Convenience methods
  toast.success = (message, title) => toast({ type: 'success', title, message });
  toast.error   = (message, title) => toast({ type: 'error',   title, message });
  toast.warning = (message, title) => toast({ type: 'warning', title, message });
  toast.info    = (message, title) => toast({ type: 'info',    title, message });

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Toast portal */}
      <div className="fixed bottom-6 left-6 z-[9998] flex flex-col gap-2">
        {toasts.map(t => (
          <Toast key={t.id} toast={t} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
