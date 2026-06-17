import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import type { AgeGroup } from '@/lib/types';
import { InterestAssessment } from './school/InterestAssessment';
import { CareerRoadmap } from './school/CareerRoadmap';
import { StudyPlanner } from './school/StudyPlanner';
import { LearningMethods } from './school/LearningMethods';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { CareerAspiration } from './college/CareerAspiration';
import { SkillLearningPaths } from './college/SkillLearningPaths';
import { UserSearchHistory } from './UserSearchHistory';
import { InternshipGuidance } from './college/InternshipGuidance';
import { CertificationCourses } from './college/CertificationCourses';

const PlaceholderContent = ({ title }: { title: string }) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">This feature is coming soon!</p>
    </CardContent>
  </Card>
);

const CommonTabs = () => (
  <>
    <TabsTrigger value="history">History</TabsTrigger>
  </>
);

const CommonTabsContent = () => (
    <>
        <TabsContent value="history">
            <UserSearchHistory />
        </TabsContent>
    </>
)


export function FeatureTabs({ ageGroup }: { ageGroup: AgeGroup }) {
  switch (ageGroup) {
    case 'school-student':
      return (
        <Tabs defaultValue="assessment" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
            <TabsTrigger value="assessment">Assessment</TabsTrigger>
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            <TabsTrigger value="planner">Study Plan</TabsTrigger>
            <TabsTrigger value="methods">Learning</TabsTrigger>
            <CommonTabs />
          </TabsList>
          <TabsContent value="assessment">
            <InterestAssessment />
          </TabsContent>
          <TabsContent value="roadmap">
            <CareerRoadmap />
          </TabsContent>
          <TabsContent value="planner">
            <StudyPlanner />
          </TabsContent>
          <TabsContent value="methods">
            <LearningMethods />
          </TabsContent>
          <CommonTabsContent />
        </Tabs>
      );
    case 'college-student':
        return (
            <Tabs defaultValue="aspiration" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                <TabsTrigger value="aspiration">Aspiration</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                <TabsTrigger value="internships">Internships</TabsTrigger>
                <TabsTrigger value="certs">Courses</TabsTrigger>
                <CommonTabs />
              </TabsList>
              <TabsContent value="aspiration">
                <CareerAspiration />
              </TabsContent>
              <TabsContent value="skills">
                <SkillLearningPaths />
              </TabsContent>
              <TabsContent value="internships">
                <InternshipGuidance />
              </TabsContent>
              <TabsContent value="certs">
                <CertificationCourses />
              </TabsContent>
              <CommonTabsContent />
            </Tabs>
          );
    default:
      return (
        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid w-full grid-cols-1">
            <CommonTabs />
          </TabsList>
          <CommonTabsContent />
        </Tabs>
      );
  }
}
