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

const roadmapSteps = [
    {
        title: "Classes 8-10: Build Your Foundation",
        content: "Focus on core subjects like Science (Biology, Chemistry, Physics) and Mathematics. Develop strong study habits and aim for high scores. You can use platforms like Khan Academy and BYJU's for extra help."
    },
    {
        title: "Classes 11-12: Choose Your Stream",
        content: "Select the Science stream with Biology (PCB - Physics, Chemistry, Biology). This is a mandatory requirement for medical entrance exams."
    },
    {
        title: "Prepare for Entrance Exams",
        content: "Start preparing for medical entrance exams like NEET (National Eligibility cum Entrance Test). Join coaching classes or use online resources for structured preparation. Websites like Unacademy and Vedantu are popular choices."
    },
    {
        title: "Secure a College Seat",
        content: "Based on your NEET score, apply to various medical colleges. The goal is to get into a reputable government or private medical college for your MBBS degree."
    },
    {
        title: "Explore Scholarships",
        content: "Look for government and private scholarships for medical students to support your finances. Many are available based on merit and financial need. Check the National Scholarship Portal for government schemes."
    }
];


export function CareerRoadmap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Career Roadmap: Doctor</CardTitle>
        <CardDescription>
          A step-by-step guide to becoming a doctor in India.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible defaultValue="item-0">
          {roadmapSteps.map((step, index) => (
             <AccordionItem value={`item-${index}`} key={index}>
             <AccordionTrigger className="font-headline text-base">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    {step.title}
                </div>
             </AccordionTrigger>
             <AccordionContent className="pl-7 text-muted-foreground space-y-2">
               <p>{step.content}</p>
                {step.title.includes("Exams") && (
                    <Button variant="link" className="p-0 h-auto" asChild>
                    <a
                      href={`https://www.google.com/search?q=NEET+preparation+online`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LinkIcon className="mr-1 h-4 w-4" />
                      Find Exam Resources
                    </a>
                  </Button>
                )}
                {step.title.includes("Scholarships") && (
                    <Button variant="link" className="p-0 h-auto" asChild>
                    <a
                      href={`https://scholarships.gov.in/`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LinkIcon className="mr-1 h-4 w-4" />
                      Visit Scholarship Portal
                    </a>
                  </Button>
                )}
             </AccordionContent>
           </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
