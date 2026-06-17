
export type AgeGroup =
  | 'school-student'
  | 'college-student'
  | 'employee'
  | 'parent'
  | 'elder';

export interface UserProfile {
  id: string;
  displayName: string;
  ageGroup: AgeGroup;
  photoURL?: string;
  email?: string;
  registrationDate: string;
}

export interface SearchHistory {
  id: string;
  userId: string;
  query: string;
  timestamp: any; // Firestore Timestamp
}

export interface Reflection {
  id: string;
  userId:string;
  habits: string;
  problems: string;
  improvements: string;
  dailyChanges: string;
  weeklyGoals: string;
  motivationTips: string;
  imageUrl?: string;
  reflectionDate: any; // Firestore Timestamp
}

export interface SkillPath {
  id: string;
  userId: string;
  title: string;
  steps: {
    title: string;
    content: string;
  }[];
  timestamp: any; // Firestore Timestamp
}
