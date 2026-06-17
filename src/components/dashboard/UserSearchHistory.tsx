'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  useUser,
  useFirestore,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import {
  collection,
  query,
  orderBy,
  limit,
} from 'firebase/firestore';
import type { SearchHistory } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { ScrollArea } from '../ui/scroll-area';
import { formatDistanceToNow } from 'date-fns';
import { FileText } from 'lucide-react';

export function UserSearchHistory() {
  const { user } = useUser();
  const firestore = useFirestore();

  const historyQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, `users/${user.uid}/search_history`),
      orderBy('timestamp', 'desc'),
      limit(20)
    );
  }, [user, firestore]);

  const {
    data: history,
    isLoading,
    error,
  } = useCollection<SearchHistory>(historyQuery);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Search History</CardTitle>
        <CardDescription>
          Your recent queries to the AI Life Coach.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          {isLoading && (
            <div className="space-y-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          )}
          {error && (
            <p className="text-destructive">
              Error loading history: {error.message}
            </p>
          )}
          {!isLoading && !history?.length && (
             <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-4">
                <FileText className="w-10 h-10 mb-4" />
                <p className="font-semibold">No history yet.</p>
                <p>Your past conversations with the AI Life Coach will appear here.</p>
            </div>
          )}
          <ul className="space-y-2">
            {history?.map((item) => (
              <li
                key={item.id}
                className='flex items-center justify-between rounded-md border p-3 transition-colors'
              >
                <p className="truncate ">{item.query}</p>
                <div className="flex items-center gap-2">
                  <p className="whitespace-nowrap pl-4 text-xs text-muted-foreground">
                    {item.timestamp
                      ? formatDistanceToNow(item.timestamp.toDate(), {
                          addSuffix: true,
                        })
                      : ''}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
