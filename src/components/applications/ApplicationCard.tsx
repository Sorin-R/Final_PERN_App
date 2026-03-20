// This file handles ApplicationCard.tsx logic.
import type { JobApplication } from '../../types';
import { formatDate } from '../../utils/date';
import ApplicationActions from './ApplicationActions';
import Badge from '../ui/Badge';
import Card from '../ui/Card';

interface ApplicationCardProps {
  application: JobApplication;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ApplicationCard({ application, onEdit, onDelete }: ApplicationCardProps): JSX.Element {
  return (
    <Card className="mobile-card">
      <strong>{application.company}</strong>
      <p>{application.role}</p>
      <Badge status={application.status} />
      <p className="muted">Date Applied: {formatDate(application.dateApplied)}</p>
      <ApplicationActions onEdit={onEdit} onDelete={onDelete} />
    </Card>
  );
}
