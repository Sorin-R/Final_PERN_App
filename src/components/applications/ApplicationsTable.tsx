// This file handles ApplicationsTable.tsx logic.
import type { JobApplication } from '../../types';
import ApplicationsTableRow from './ApplicationsTableRow';

interface ApplicationsTableProps {
  applications: JobApplication[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function ApplicationsTable({
  applications,
  onEdit,
  onDelete
}: ApplicationsTableProps): JSX.Element {
  return (
    <div className="table-wrap card">
      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
            <th>Date Applied</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <ApplicationsTableRow
              key={application.id}
              application={application}
              onEdit={() => onEdit(application.id)}
              onDelete={() => onDelete(application.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
