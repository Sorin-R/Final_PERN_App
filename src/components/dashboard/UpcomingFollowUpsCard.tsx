// This file handles UpcomingFollowUpsCard.tsx logic.
import type { JobApplication } from '../../types';
import Card from '../ui/Card';
import FollowUpList from './FollowUpList';

interface UpcomingFollowUpsCardProps {
  applications: JobApplication[];
}

export default function UpcomingFollowUpsCard({ applications }: UpcomingFollowUpsCardProps): JSX.Element {
  return (
    <Card className="section-card">
      <h3>Upcoming Follow-Ups</h3>
      <FollowUpList applications={applications} />
    </Card>
  );
}
