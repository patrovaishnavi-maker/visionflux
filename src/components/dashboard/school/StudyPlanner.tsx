
'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const staticTimetable = {
  title: "Weekly Study Timetable",
  timetable: [
    {
      week: "Week 1: Foundational Concepts",
      plan: "• Physics: Units & Measurements, Motion in a Straight Line\n• Chemistry: Some Basic Concepts of Chemistry, Structure of Atom\n• Math: Sets, Relations & Functions"
    },
    {
      week: "Week 2: Core Principles",
      plan: "• Physics: Motion in a Plane, Laws of Motion\n• Chemistry: Classification of Elements, Chemical Bonding\n• Math: Trigonometric Functions, Principle of Mathematical Induction"
    },
    {
        week: "Week 3: Advanced Topics",
        plan: "• Physics: Work, Energy & Power, System of Particles\n• Chemistry: States of Matter, Thermodynamics\n• Math: Complex Numbers, Linear Inequalities"
    },
    {
        week: "Week 4: Revision & Practice",
        plan: "• Revise all topics from Week 1-3.\n• Solve practice papers and previous year questions for all subjects.\n• Focus on weak areas and clarify doubts."
    }
  ]
};

export function StudyPlanner() {

  return (
    <Card>
      <CardHeader>
        <CardTitle>Study Planner</CardTitle>
        <CardDescription>
            A sample study plan to help you get started with your exam preparation.
        </CardDescription>
      </CardHeader>
      
      <CardContent>
          <CardTitle className="mb-4 text-xl">
            {staticTimetable.title}
          </CardTitle>
          <Accordion type="single" collapsible className="w-full" defaultValue='item-0'>
            {staticTimetable.timetable.map((week, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>{week.week}</AccordionTrigger>
                <AccordionContent className="whitespace-pre-wrap font-body">
                  {week.plan}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
      </CardContent>
    </Card>
  );
}
