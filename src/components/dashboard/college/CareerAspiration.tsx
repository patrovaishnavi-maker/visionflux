
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function CareerAspiration() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Career Aspiration Mapping</CardTitle>
        <CardDescription>
          Your skill path is ready! Check the "Skills" tab to see your
          step-by-step guide to becoming a Web Developer.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          We've prepared a foundational skill path for one of today's most
          in-demand careers. You can find your personalized roadmap in the
          "Skills" tab.
        </p>
      </CardContent>
    </Card>
  );
}
