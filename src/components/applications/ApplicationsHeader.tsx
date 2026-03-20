// This file handles ApplicationsHeader.tsx logic.
import Button from '../ui/Button';

interface ApplicationsHeaderProps {
  onAdd: () => void;
}

export default function ApplicationsHeader({ onAdd }: ApplicationsHeaderProps): JSX.Element {
  return (
    <div className="header-row">
      <h2>Applications</h2>
      <Button type="button" onClick={onAdd}>
        + Add Application
      </Button>
    </div>
  );
}
