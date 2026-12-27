import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import type { ToastMessage } from '../types/foodie';

interface ToastStackProps {
  toasts: ToastMessage[];
  onDismiss: (id: number) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => {
        const icon =
          toast.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
          ) : toast.tone === 'error' ? (
            <AlertCircle className="w-4 h-4 text-light-error shrink-0" aria-hidden="true" />
          ) : (
            <Info className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
          );

        return (
          <div
            key={toast.id}
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-lg text-sm font-medium text-light-on-surface transition-all duration-200"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {icon}
              <span className="truncate">{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="text-light-on-surface-variant hover:text-light-on-surface p-0.5 rounded-full shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
