import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BrainCircuit, Book, Ear, PenTool } from 'lucide-react';

const methods = [
  {
    icon: BrainCircuit,
    title: 'Visual Learner',
    description: 'Use diagrams, charts, and colors to remember information.',
  },
  {
    icon: Book,
    title: 'Reading/Writing',
    description: 'Make detailed notes and read them repeatedly to learn.',
  },
  {
    icon: Ear,
    title: 'Auditory Learner',
    description: 'Listen to lectures or record yourself reading notes to study.',
  },
  {
    icon: PenTool,
    title: 'Practice-Based',
    description:
      'Solve problems, do experiments, and apply concepts to learn best.',
  },
];

export function LearningMethods() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Find Your Learning Style</CardTitle>
        <CardDescription>
          Understand how you learn best to make studying more effective and fun.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {methods.map((method) => (
          <div
            key={method.title}
            className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm"
          >
            <div className="flex items-center gap-3">
              <method.icon className="h-8 w-8 text-primary" />
              <h3 className="font-headline text-lg font-semibold">
                {method.title}
              </h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {method.description}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
