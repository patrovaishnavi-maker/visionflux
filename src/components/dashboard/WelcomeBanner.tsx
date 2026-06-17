import { Card, CardContent, CardTitle } from '@/components/ui/card';

export function WelcomeBanner({ title }: { title: string }) {
  return (
    <Card className="bg-gradient-to-r from-primary/80 to-primary/60 text-primary-foreground">
      <CardContent className="p-6">
        <CardTitle className="font-headline text-3xl">{title}</CardTitle>
        <p className="mt-2 text-lg">
          Here are some tools and resources to guide you.
        </p>
      </CardContent>
    </Card>
  );
}
