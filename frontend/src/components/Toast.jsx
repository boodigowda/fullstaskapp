import { Check, X } from 'lucide-react';

function Toast({ message, onClose }) {
  if (!message) return null;
  return <div className="toast"><Check size={16} />{message}<button onClick={onClose} aria-label="Dismiss notification"><X size={14} /></button></div>;
}

export default Toast;
