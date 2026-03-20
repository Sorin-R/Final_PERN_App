// This file handles FollowUpList.tsx logic.
import type { JobApplication } from '../../types';
import Badge from '../ui/Badge';
import EmptyState from '../ui/EmptyState';
import { formatDate } from '../../utils/date';

interface FollowUpListProps {
  applications: JobApplication[];
}

export default function FollowUpList({ applications }: FollowUpListProps): JSX.Element {
  if (!applications.length) {
    return <EmptyState message="No follow-up dates yet." />;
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
          <small className="muted">Follow-up: {formatDate(app.followUpDate)}</small>
        </div>
      ))}
    </div>
  );
}
