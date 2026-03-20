// This file handles Badge.tsx logic.
import type { ApplicationStatus } from '../../types';

interface BadgeProps {
  status: ApplicationStatus;
}

function classNameForStatus(status: ApplicationStatus): string {
  switch (status) {
    case 'Saved':
      return 'saved';
    case 'Applied':
      return 'applied';
    case 'Interview':
      return 'interview';
    case 'Offer':
      return 'offer';
    case 'Rejected':
      return 'rejected';
    default:
      return '';
  }
}

export default function Badge({ status }: BadgeProps): JSX.Element {
  return <span className={`badge ${classNameForStatus(status)}`}>{status}</span>;
}
