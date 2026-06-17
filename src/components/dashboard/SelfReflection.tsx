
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
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { CheckCircle } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import {
  useUser,
  useFirestore,
  addDocumentNonBlocking,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import { collection, serverTimestamp, query, orderBy, limit } from 'firebase/firestore';
import type { Reflection } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';
import { formatDistanceToNow } from 'date-fns';

export function SelfReflection() {
  const [habits, setHabits] = useState('');
  const [problems, setProblems] = useState('');
  const [improvements, setImprovements] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const { user } = useUser();
  const firestore = useFirestore();

  const reflectionsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, `users/${user.uid}/reflections`),
      orderBy('reflectionDate', 'desc'),
      limit(5)
    );
  }, [user, firestore]);

  const { data: pastReflections, isLoading: isLoadingReflections } = useCollection<Reflection>(reflectionsQuery);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setShowSuccess(false);

    if (!user) {
      setError("You must be logged in to save a reflection.");
      return;
    }

    if (!habits && !problems && !improvements) {
      setError("Please fill out at least one field to save your reflection.");
      return;
    }
    
    setIsLoading(true);

    try {
      if (firestore) {
        const reflectionRef = collection(firestore, `users/${user.uid}/reflections`);
        const newReflection: Omit<Reflection, 'id' | 'reflectionDate'> = {
          userId: user.uid,
          habits,
          problems,
          improvements,
          dailyChanges: '', 
          weeklyGoals: '',
          motivationTips: '',
        }
        addDocumentNonBlocking(reflectionRef, {
            ...newReflection,
            reflectionDate: serverTimestamp(),
        });
        
        // Clear form and show success message
        setHabits('');
        setProblems('');
        setImprovements('');
        setShowSuccess(true);
      }
    } catch (error) {
      console.error("Failed to save reflection:", error);
      setError('Sorry, something went wrong while saving your reflection. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Self-Reflection System</CardTitle>
        <CardDescription>
          Identify habits, face problems, and set goals for a better you. Your reflections are saved automatically.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="habits">What are your current habits?</Label>
            <Textarea
              id="habits"
              placeholder="e.g., Waking up late, spending too much time on social media..."
              value={habits}
              onChange={(e) => setHabits(e.target.value)}
              disabled={isLoading || !user}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="problems">What problems are you facing?</Label>
            <Textarea
              id="problems"
              placeholder="e.g., Lack of focus, procrastination..."
              value={problems}
              onChange={(e) => setProblems(e.target.value)}
               disabled={isLoading || !user}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="improve">What do you want to improve?</Label>
            <Textarea
              id="improve"
              placeholder="e.g., Build a reading habit, exercise more..."
              value={improvements}
              onChange={(e) => setImprovements(e.target.value)}
               disabled={isLoading || !user}
            />
          </div>
           {error && <p className="text-sm text-destructive">{error}</p>}
          
          {showSuccess && (
            <Alert variant="default" className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
              <AlertTitle className="text-green-800 dark:text-green-300">Reflection Saved!</AlertTitle>
              <AlertDescription className="text-green-700 dark:text-green-400">
                Great job on taking a moment to reflect. Keep up the great work!
              </AlertDescription>
            </Alert>
          )}

        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading || !user}>
            {isLoading ? 'Saving...' : 'Save Reflection'}
          </Button>
        </CardFooter>
      </form>
      <CardContent>
        <h3 className="mb-4 text-lg font-semibold">Past Reflections</h3>
        <ScrollArea className="h-48">
          <div className="space-y-4">
            {isLoadingReflections && (
              <>
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </>
            )}
            {!isLoadingReflections && !pastReflections?.length && (
              <p className="text-sm text-muted-foreground">No past reflections yet. Your saved reflections will appear here.</p>
            )}
            {pastReflections?.map(reflection => (
              <div key={reflection.id} className="text-sm border p-3 rounded-md">
                <p className="font-semibold">{reflection.improvements}</p>
                <p className="text-muted-foreground line-clamp-2">{reflection.problems || reflection.habits}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {reflection.reflectionDate?.toDate ? formatDistanceToNow(reflection.reflectionDate.toDate(), { addSuffix: true }) : 'Just now'}
                </p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
