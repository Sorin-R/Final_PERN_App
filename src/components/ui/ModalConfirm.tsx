// This file handles ModalConfirm.tsx logic.
import Button from './Button';
import Card from './Card';

interface ModalConfirmProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ModalConfirm({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel
}: ModalConfirmProps): JSX.Element | null {
  if (!isOpen) {
    return null;
  }

  return (
    <>
      <button className="drawer-overlay" type="button" onClick={onCancel} aria-label="Close confirmation" />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          position: 'fixed',
          inset: '0',
          zIndex: 35,
          display: 'grid',
          placeItems: 'center',
          padding: '1rem'
        }}
      >
        <Card className="form-card" >
          <h3>{title}</h3>
          <p>{message}</p>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="button" variant="danger" onClick={onConfirm}>
              Delete
            </Button>
          </div>
        </Card>
      </div>
    </>
  );
}
