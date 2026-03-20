// This file handles RecentApplicationsCard.tsx logic.
import type { JobApplication } from '../../types';
import Card from '../ui/Card';
import RecentApplicationsList from './RecentApplicationsList';

interface RecentApplicationsCardProps {
  applications: JobApplication[];
}

export default function RecentApplicationsCard({ applications }: RecentApplicationsCardProps): JSX.Element {
  return (
    <Card className="section-card">
      <h3>Recent Applications</h3>
      <RecentApplicationsList applications={applications} />
    </Card>
  );
}
