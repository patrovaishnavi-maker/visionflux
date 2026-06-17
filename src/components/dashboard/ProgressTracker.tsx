import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Award, Star, Trophy } from 'lucide-react';
import { Badge } from '../ui/badge';

const achievements = [
  { icon: Award, title: 'First Step', color: 'bg-yellow-400' },
  { icon: Star, title: 'Goal Setter', color: 'bg-blue-400' },
  { icon: Trophy, title: 'Week 1 Streak', color: 'bg-green-400' },
];

export function ProgressTracker() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Progress & Achievements</CardTitle>
        <CardDescription>Track your journey and celebrate your wins.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold">Weekly Goals</h4>
            <div className="mt-2 flex items-center gap-4">
              <p className="text-4xl font-bold font-headline text-primary">2/5</p>
              <p className="text-sm text-muted-foreground">goals completed</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold">Badges Earned</h4>
            <div className="mt-2 flex space-x-2">
              {achievements.map((ach) => (
                <Badge key={ach.title} variant="outline" className="flex items-center gap-1 p-2">
                  <ach.icon className={`h-4 w-4 ${ach.color.replace('bg-', 'text-')}`} />
                  <span>{ach.title}</span>
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
