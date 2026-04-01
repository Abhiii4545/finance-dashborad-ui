import { useEffect, useState } from 'react';
import useFinanceStore from '../../store/useFinanceStore';

export default function Toast() {
  const toasts = useFinanceStore((s) => s.toasts);
  const removeToast = useFinanceStore((s) => s.removeToast);

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onDismiss }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onDismiss, 200);
    }, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  const typeStyles = {
    success: { border: 'border-green-400/20', progressColor: 'bg-green-400' },
    error: { border: 'border-red-400/20', progressColor: 'bg-red-400' },
    info: { border: 'border-cyan-400/20', progressColor: 'bg-cyan-400' },
  };

  const typeIcons = {
    success: (
      <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
    error: (
      <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    info: (
      <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  const style = typeStyles[toast.type] || typeStyles.info;

  return (
    <div
      className={`pointer-events-auto relative overflow-hidden flex items-center gap-3 px-4 py-3 rounded-lg border
        bg-navy-900/95 backdrop-blur-md ${style.border}
        ${isExiting ? 'toast-exit' : 'toast-enter'}
        max-w-sm`}
    >
      {typeIcons[toast.type] || typeIcons.info}
      <p className="text-[13px] text-white/80 font-sans flex-1">{toast.message}</p>
      <button
        onClick={() => {
          setIsExiting(true);
          setTimeout(onDismiss, 200);
        }}
        className="text-white/20 hover:text-white/50 shrink-0 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]">
        <div className={`h-full ${style.progressColor} opacity-40 toast-progress-bar`} />
      </div>
    </div>
  );
}
