// This file handles StatsGrid.tsx logic.
import StatCard from './StatCard';

interface StatsGridProps {
  total: number;
  interviews: number;
  offers: number;
  rejections: number;
}

export default function StatsGrid({ total, interviews, offers, rejections }: StatsGridProps): JSX.Element {
  return (
    <section className="stats-grid">
      <StatCard label="Total Applications" value={total} />
      <StatCard label="Interviews" value={interviews} />
      <StatCard label="Offers" value={offers} />
      <StatCard label="Rejections" value={rejections} />
    </section>
  );
}
