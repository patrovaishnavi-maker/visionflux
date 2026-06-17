import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link as LinkIcon } from 'lucide-react';

const internshipPortals = [
  {
    name: 'LinkedIn',
    description:
      'A professional networking site that also features a robust job and internship board. Great for finding opportunities at top companies.',
    url: 'https://www.linkedin.com/jobs/internship-jobs/',
  },
  {
    name: 'Internshala',
    description:
      'A very popular platform in India specifically for finding internships. Offers a wide variety of roles, including remote and part-time.',
    url: 'https://internshala.com/',
  },
  {
    name: 'Glassdoor',
    description:
      'Known for company reviews and salary data, Glassdoor also has a comprehensive internship search feature.',
    url: 'https://www.glassdoor.com/Job/intern-jobs-SRCH_KO0,6.htm',
  },
  {
    name: 'Indeed',
    description:
      'One of the largest job search engines, Indeed aggregates internship listings from various sources across the web.',
    url: 'https://www.indeed.com/q-internship-jobs.html',
  },
];

export function InternshipGuidance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Internship & Project Guidance</CardTitle>
        <CardDescription>
          Discover top platforms to find internships and gain real-world
          experience.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-4">
          {internshipPortals.map((portal) => (
            <li
              key={portal.name}
              className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
            >
              <div className="flex-1">
                <h3 className="font-semibold">{portal.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {portal.description}
                </p>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <a href={portal.url} target="_blank" rel="noopener noreferrer">
                  <LinkIcon className="mr-2 h-4 w-4" />
                  Visit Site
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
