
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUser } from '@/firebase';

export function InterestAssessment() {
    const { user } = useUser();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Interest & Skill Assessment</CardTitle>
        <CardDescription>
          Answer a few questions to discover career options tailored for you.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="subjects">What subjects do you like?</Label>
          <Input id="subjects" placeholder="e.g., Science, History, Art" disabled={!user}/>
        </div>
        <div className="space-y-2">
          <Label htmlFor="hobbies">What are your hobbies?</Label>
          <Input id="hobbies" placeholder="e.g., Reading, Gaming, Sports" disabled={!user}/>
        </div>
        <div className="space-y-2">
          <Label htmlFor="dream-job">What do you want to become?</Label>
          <Input id="dream-job" placeholder="e.g., Doctor, Artist, Engineer" disabled={!user}/>
        </div>
      </CardContent>
      <CardFooter>
        <Button disabled={!user}>Get My Career Options</Button>
      </CardFooter>
    </Card>
  );
}
