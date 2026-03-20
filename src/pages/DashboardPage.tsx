// This file handles DashboardPage.tsx logic.
import { useEffect, useState } from 'react';
import RecentApplicationsCard from '../components/dashboard/RecentApplicationsCard';
import StatsGrid from '../components/dashboard/StatsGrid';
import UpcomingFollowUpsCard from '../components/dashboard/UpcomingFollowUpsCard';
import ErrorState from '../components/ui/ErrorState';
import LoadingState from '../components/ui/LoadingState';
import { useAuth } from '../hooks/useAuth';
import { mockApi } from '../services/mockApi';
import type { DashboardData } from '../types';

export default function DashboardPage(): JSX.Element {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [version, setVersion] = useState<number>(0);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');
      const nextData = mockApi.getDashboardData(user.id);
      setData(nextData);
    } catch {
      setError('Could not load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [user, version]);

  if (loading) {
    return <LoadingState message="Loading dashboard..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => setVersion((prev) => prev + 1)} />;
  }

  if (!data) {
    return <ErrorState message="No dashboard data found." />;
  }

  return (
    <div className="page">
      <h2>Dashboard</h2>

      <StatsGrid
        total={data.total}
        interviews={data.interviews}
        offers={data.offers}
        rejections={data.rejections}
      />

      <section className="grid-two">
        <UpcomingFollowUpsCard applications={data.upcomingFollowUps} />
        <RecentApplicationsCard applications={data.recentApplications} />
      </section>
    </div>
  );
}
