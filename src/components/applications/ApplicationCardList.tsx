// This file handles ApplicationCardList.tsx logic.
import type { JobApplication } from '../../types';
import ApplicationCard from './ApplicationCard';

interface ApplicationCardListProps {
  applications: JobApplication[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function ApplicationCardList({
  applications,
  onEdit,
  onDelete
}: ApplicationCardListProps): JSX.Element {
  return (
    <section className="mobile-cards">
      {applications.map((application) => (
        <ApplicationCard
          key={application.id}
          application={application}
          onEdit={() => onEdit(application.id)}
          onDelete={() => onDelete(application.id)}
        />
      ))}
    </section>
  );
}
