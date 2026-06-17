import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link as LinkIcon } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const courses = [
  {
    name: 'Google IT Support Professional Certificate',
    description:
      'A great entry point into the IT field, covering troubleshooting, networking, and security. Offered on Coursera.',
    url: 'https://www.coursera.org/professional-certificates/google-it-support',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    description:
      'A foundational certification for understanding cloud concepts and the AWS ecosystem. Highly valuable in the tech industry.',
    url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  },
  {
    name: 'Certified Associate in Project Management (CAPM)',
    description:
      'An entry-level certification for aspiring project managers, offered by the Project Management Institute (PMI).',
    url: 'https://www.pmi.org/certifications/certified-associate-capm',
  },
  {
    name: 'Meta Social Media Marketing Professional Certificate',
    description:
      'Learn the fundamentals of social media marketing and advertising on platforms like Facebook and Instagram.',
    url: 'https://www.coursera.org/professional-certificates/meta-social-media-marketing',
  },
];

const platforms = [
  {
    name: 'Coursera',
    description: 'Offers a wide range of courses, specializations, and degrees from top universities and companies.',
    url: 'https://www.coursera.org/',
  },
  {
    name: 'Udemy',
    description: 'A global marketplace for learning and teaching online with over 155,000 courses.',
    url: 'https://www.udemy.com/',
  },
  {
    name: 'W3Schools',
    description: 'The world\'s largest web developer site. Free tutorials in all web development technologies.',
    url: 'https://www.w3schools.com/',
  },
  {
    name: 'YouTube',
    description: 'A vast resource for free tutorials and educational content on virtually any subject.',
    url: 'https://www.youtube.com/',
  },
  {
    name: 'Codecademy',
    description: 'An interactive platform that offers free coding classes in 12 different programming languages.',
    url: 'https://www.codecademy.com/',
  },
  {
    name: 'SoloLearn',
    description: 'A mobile-first platform for learning to code, with a focus on community and bite-sized lessons.',
    url: 'https://www.sololearn.com/',
  },
];


export function CertificationCourses() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Learning Resources</CardTitle>
        <CardDescription>
          Boost your resume with these industry-recognized certifications and learning platforms.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
            <h3 className="mb-4 text-lg font-semibold">Top Certification Courses</h3>
            <ul className="space-y-4">
            {courses.map((course) => (
                <li
                key={course.name}
                className="flex flex-col items-start justify-between gap-4 rounded-lg border bg-card p-4 text-card-foreground shadow-sm sm:flex-row sm:items-center"
                >
                <div className="flex-1">
                    <h4 className="font-semibold">{course.name}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                    {course.description}
                    </p>
                </div>
                <Button asChild variant="outline" className="shrink-0">
                    <a href={course.url} target="_blank" rel="noopener noreferrer">
                    <LinkIcon className="mr-2 h-4 w-4" />
                    Learn More
                    </a>
                </Button>
                </li>
            ))}
            </ul>
        </div>

        <Separator />

        <div>
            <h3 className="mb-4 text-lg font-semibold">Popular Learning Platforms</h3>
            <ul className="space-y-4">
            {platforms.map((platform) => (
                <li
                key={platform.name}
                className="flex flex-col items-start justify-between gap-4 rounded-lg border bg-card p-4 text-card-foreground shadow-sm sm:flex-row sm:items-center"
                >
                <div className="flex-1">
                    <h4 className="font-semibold">{platform.name}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                    {platform.description}
                    </p>
                </div>
                <Button asChild variant="outline" className="shrink-0">
                    <a href={platform.url} target="_blank" rel="noopener noreferrer">
                    <LinkIcon className="mr-2 h-4 w-4" />
                    Visit Site
                    </a>
                </Button>
                </li>
            ))}
            </ul>
        </div>
      </CardContent>
    </Card>
  );
}
