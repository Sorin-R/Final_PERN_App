// This file handles ApplicationActions.tsx logic.
import Button from '../ui/Button';

interface ApplicationActionsProps {
  onEdit: () => void;
  onDelete: () => void;
}

export default function ApplicationActions({ onEdit, onDelete }: ApplicationActionsProps): JSX.Element {
  return (
    <div className="actions">
      <Button type="button" variant="secondary" onClick={onEdit}>
        Edit
      </Button>
      <Button type="button" variant="danger" onClick={onDelete}>
        Delete
      </Button>
    </div>
  );
}
