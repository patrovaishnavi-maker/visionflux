import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { ageGroups } from '@/lib/data';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Life Matrix
        </h1>
        <p className="mx-auto mt-4 max-w-[700px] text-lg text-muted-foreground md:text-xl">
          Your personal guide for every stage of life. Simple, personalized, and
          always here for you.
        </p>
      </section>

      <section className="mt-16 text-center">
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          Who are you?
        </h2>
        <p className="mt-2 text-muted-foreground">
          Select a category to get personalized guidance.
        </p>
      </section>

      <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {ageGroups.map((group) => (
          <Link href={group.href} key={group.name} className="group">
            <Card className="h-full transform transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
              <CardHeader className="items-center">
                <div className="relative h-40 w-full overflow-hidden rounded-lg">
                  <Image
                    src={group.image}
                    alt={group.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={group.imageHint}
                  />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <group.icon className="h-6 w-6 text-primary" />
                  <CardTitle className="font-headline text-xl">
                    {group.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{group.description}</CardDescription>
                <div className="mt-4 flex items-center justify-end text-sm font-semibold text-primary">
                  Get Started
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
