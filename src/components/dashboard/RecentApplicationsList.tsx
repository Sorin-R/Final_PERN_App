// This file handles RecentApplicationsList.tsx logic.
import type { JobApplication } from '../../types';
import Badge from '../ui/Badge';
import EmptyState from '../ui/EmptyState';
import { formatDate } from '../../utils/date';

interface RecentApplicationsListProps {
  applications: JobApplication[];
}

export default function RecentApplicationsList({ applications }: RecentApplicationsListProps): JSX.Element {
  if (!applications.length) {
    return <EmptyState message="No recent applications." />;
  }

  return (
    <div className="simple-list">
      {applications.map((app) => (
        <div key={app.id} className="simple-list-item">
          <strong>{app.company}</strong>
          <span>{app.role}</span>
          <div style={{ marginTop: '0.3rem' }}>
            <Badge status={app.status} />
          </div>
          <small className="muted">Updated: {formatDate(app.updatedAt)}</small>
        </div>
      ))}
    </div>
  );
}
