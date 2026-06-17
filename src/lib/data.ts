import { BookOpen, Briefcase, GraduationCap, HeartPulse, Users, type LucideIcon } from 'lucide-react';
import type { AgeGroup } from './types';
import { PlaceHolderImages } from './placeholder-images';

type AgeGroupData = {
  name: AgeGroup;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  image: string;
  imageHint: string;
}

export const ageGroups: AgeGroupData[] = [
  {
    name: 'school-student',
    title: 'School Student',
    description: 'Guidance on career clarity, discipline, exam success, and scholarships to build a strong foundation.',
    icon: BookOpen,
    href: '/dashboard/school-student',
    image: PlaceHolderImages.find(p => p.id === 'school-student')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'school-student')?.imageHint || '',
  },
  {
    name: 'college-student',
    title: 'College Student',
    description: 'Focus on skills, internships, and job clarity to prepare for a successful career after graduation.',
    icon: GraduationCap,
    href: '/dashboard/college-student',
    image: PlaceHolderImages.find(p => p.id === 'college-student')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'college-student')?.imageHint || '',
  },
  {
    name: 'employee',
    title: 'Employee',
    description: 'Tools for career growth, stress management, and financial planning to achieve work-life harmony.',
    icon: Briefcase,
    href: '/dashboard/employee',
    image: PlaceHolderImages.find(p => p.id === 'employee')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'employee')?.imageHint || '',
  },
  {
    name: 'parent',
    title: 'Parent',
    description: 'Support for better parenting, child nutrition, and family finance management for a happy home.',
    icon: Users,
    href: '/dashboard/parent',
    image: PlaceHolderImages.find(p => p.id === 'parent')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'parent')?.imageHint || '',
  },
  {
    name: 'elder',
    title: 'Elder',
    description: 'Guidance on health, daily routines, and emotional well-being for a peaceful and fulfilling life.',
    icon: HeartPulse,
    href: '/dashboard/elder',
    image: PlaceHolderImages.find(p => p.id === 'elder')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'elder')?.imageHint || '',
  },
];
