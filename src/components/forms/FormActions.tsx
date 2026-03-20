// This file handles FormActions.tsx logic.
import Button from '../ui/Button';

interface FormActionsProps {
  submitLabel: string;
  isSubmitting: boolean;
  onCancel: () => void;
}

export default function FormActions({ submitLabel, isSubmitting, onCancel }: FormActionsProps): JSX.Element {
  return (
    <div className="form-actions">
      <Button type="button" variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : submitLabel}
      </Button>
    </div>
  );
}
