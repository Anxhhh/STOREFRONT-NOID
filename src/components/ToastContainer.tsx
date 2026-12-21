import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  return (
    <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-[92vw] max-w-md pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl glass-surface border border-white/15 shadow-2xl"
          >
            {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-noid-greenText shrink-0" />}
            {toast.type === 'info' && <Info className="w-4 h-4 text-noid-red shrink-0" />}
            {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-noid-redBright shrink-0" />}
            <span className="text-[13px] font-medium text-white flex-1">{toast.message}</span>
            {toast.actionLabel && toast.actionTo && (
              <Link
                to={toast.actionTo}
                onClick={() => dismissToast(toast.id)}
                className="text-[12px] font-bold text-noid-redBright hover:underline whitespace-nowrap"
              >
                {toast.actionLabel}
              </Link>
            )}
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-noid-muted hover:text-white"
              aria-label="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
