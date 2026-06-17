'use client';

import type { AgeGroup } from '@/lib/types';
import { WelcomeBanner } from './WelcomeBanner';
import { FeatureTabs } from './FeatureTabs';
import { AIGuidanceChat } from '../ai/AIGuidanceChat';
import { SelfReflection } from './SelfReflection';
import { ProgressTracker } from './ProgressTracker';
import { ageGroups } from '@/lib/data';

export function DashboardPageClient({ ageGroup }: { ageGroup: AgeGroup }) {
  const ageGroupData = ageGroups.find((g) => g.name === ageGroup);

  return (
    <div className="flex flex-col gap-8">
      <WelcomeBanner title={`Welcome, ${ageGroupData?.title || 'User'}`} />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FeatureTabs ageGroup={ageGroup} />
        </div>
        <div className="flex flex-col gap-8">
          <AIGuidanceChat ageGroup={ageGroup} />
          <SelfReflection />
          <ProgressTracker />
        </div>
      </div>
    </div>
  );
}
