// This file handles StatCard.tsx logic.
import Card from '../ui/Card';

interface StatCardProps {
  label: string;
  value: number;
}

export default function StatCard({ label, value }: StatCardProps): JSX.Element {
  return (
    <Card className="stat-card">
      <p>{label}</p>
      <h3>{value}</h3>
    </Card>
  );
}
