import { DashboardPageClient } from '@/components/dashboard/DashboardPageClient';
import { ageGroups } from '@/lib/data';
import type { AgeGroup } from '@/lib/types';
import { notFound } from 'next/navigation';

export function generateMetadata({ params }: { params: { ageGroup: AgeGroup } }) {
  const ageGroupData = ageGroups.find((g) => g.name === params.ageGroup);
  if (!ageGroupData) {
    return {
      title: 'Dashboard | Life Matrix',
    };
  }
  return {
    title: `${ageGroupData.title} Dashboard | Life Matrix`,
  };
}

export default function DashboardPage({
  params,
}: {
  params: { ageGroup: AgeGroup };
}) {
  const ageGroupData = ageGroups.find((g) => g.name === params.ageGroup);

  if (!ageGroupData) {
    notFound();
  }

  return <DashboardPageClient ageGroup={params.ageGroup} />;
}
