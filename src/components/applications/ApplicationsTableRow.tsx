// This file handles ApplicationsTableRow.tsx logic.
import { formatDate } from '../../utils/date';
import type { JobApplication } from '../../types';
import Badge from '../ui/Badge';
import ApplicationActions from './ApplicationActions';

interface ApplicationsTableRowProps {
  application: JobApplication;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ApplicationsTableRow({
  application,
  onEdit,
  onDelete
}: ApplicationsTableRowProps): JSX.Element {
  return (
    <tr>
      <td>{application.company}</td>
      <td>{application.role}</td>
      <td>
        <Badge status={application.status} />
      </td>
      <td>{formatDate(application.dateApplied)}</td>
      <td>
        <ApplicationActions onEdit={onEdit} onDelete={onDelete} />
      </td>
    </tr>
  );
}
