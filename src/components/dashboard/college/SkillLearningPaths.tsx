
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Link as LinkIcon } from 'lucide-react';

const staticSkillPath = {
  title: 'Skill Path: Full Stack Web Developer',
  steps: [
    {
      title: 'Step 1: Master the Fundamentals (HTML, CSS, JavaScript)',
      content:
        "Build a strong foundation. Learn how to structure web pages with HTML, style them with CSS, and add interactivity with JavaScript. These three are the absolute cornerstones of web development. Practice by building simple static websites.",
    },
    {
      title: 'Step 2: Learn a Frontend Framework (React)',
      content:
        "Dive into React, the most popular frontend library. Understand concepts like components, state, and props. Build a few single-page applications (SPAs) like a to-do list or a simple blog to solidify your understanding. This will be your primary tool for building user interfaces.",
    },
    {
      title: 'Step 3: Understand Backend Development (Node.js & Express)',
      content:
        'Learn how to build the server-side of applications with Node.js and the Express framework. Focus on creating APIs, managing databases (like MongoDB or PostgreSQL), and handling user authentication. This will allow you to build complete, dynamic web applications.',
    },
    {
      title: 'Step 4: Explore Databases',
      content:
        'Every web application needs to store data. Learn about both SQL (like PostgreSQL) and NoSQL (like MongoDB) databases. Understand the differences and when to use each. Practice connecting your backend to a database to perform CRUD (Create, Read, Update, Delete) operations.',
    },
    {
      title: 'Step 5: Build and Deploy Full-Stack Projects',
      content:
        'Combine your frontend and backend skills to build complete projects. Ideas include a simple e-commerce site, a social media clone, or a project management tool. Learn to deploy your applications to services like Vercel, Netlify, or AWS to make them publicly available.',
    },
  ],
};

export function SkillLearningPaths() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{staticSkillPath.title}</CardTitle>
        <CardDescription>
          Your personalized, step-by-step guide to becoming a skilled
          professional.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible defaultValue="item-0">
          {staticSkillPath.steps.map((step, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="font-headline text-base">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  {step.title}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-7 text-muted-foreground space-y-2">
                <p>{step.content}</p>
                <Button variant="link" className="h-auto p-0" asChild>
                  <a
                    href={`https://www.google.com/search?q=${encodeURIComponent(
                      step.title + ' tutorials'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkIcon className="mr-1 h-4 w-4" />
                    Find Resources
                  </a>
                </Button>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
