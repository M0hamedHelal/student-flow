import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import '../../styles/courses.css';

export default function ConfirmModal({
  title = 'Are you sure?',
  message,
  confirmLabel = 'Delete',
  busy = false,
  onConfirm,
  onCancel,
}) {
  const cancelRef = useRef(null);

  // تركيز تلقائي على زر الإلغاء (الأأمن) + قفل بزر Escape
  useEffect(() => {
    cancelRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel]);

  return createPortal(
    <div
      className="course-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="course-modal" role="alertdialog" aria-modal="true">
        <h3>{title}</h3>
        <p className="confirm-message">{message}</p>
        <div className="course-form-actions">
          <button
            type="button"
            ref={cancelRef}
            className="course-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="course-btn course-btn-primary confirm-danger"
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
