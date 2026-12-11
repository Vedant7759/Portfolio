import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

/** Fire-and-forget toast: showToast('Copied!') */
export const showToast = (message) => {
  window.dispatchEvent(new CustomEvent('show-toast', { detail: message }));
};

const Toast = () => {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;
    const handle = (event) => {
      window.clearTimeout(timer);
      setToast({ id: Date.now(), message: event.detail });
      timer = window.setTimeout(() => setToast(null), 2200);
    };
    window.addEventListener('show-toast', handle);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('show-toast', handle);
    };
  }, []);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="toast"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <Check size={16} />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
