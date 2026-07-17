
export interface SubjectGrade {
  id: string;
  subject: string;
  grade: string;
  score: number; // 0-4 scale
}

export interface StudentSkill {
  id: string;
  name: string;
  type: 'Skill' | 'Sport';
}

export type UniTier = 'PRESTIGIOUS' | 'STATE' | 'TECHNICAL' | 'VOCATIONAL';

export interface University {
  id: string;
  name: string;
  tier: UniTier;
  location: string;
  specialties: string[];
  description: string;
  minGpa: number;
  applicationUrl?: string;
  weightings: {
    academic: number;
    skills: number;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface UserProfile {
  name: string;
  grades: SubjectGrade[];
  skills: StudentSkill[];
  averageScore: number;
  recommendationLetter?: string; // Base64 or filename
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'STUDENT' | 'UNIVERSITY_PARTNER';
}

export type ApplicationStatus = 'PENDING' | 'UNDER_REVIEW' | 'ACCEPTED' | 'REJECTED';
export type ScholarshipStatus = 'NOT_APPLIED' | 'PENDING' | 'AWARDED' | 'NOT_AWARDED';

export interface Application {
  id: string;
  universityId: string;
  universityName: string;
  appliedDate: string;
  status: ApplicationStatus;
  scholarshipStatus: ScholarshipStatus;
  scholarshipAmount?: string;
}

// For the University Portal view
export interface Applicant {
  id: string;
  name: string;
  gpa: number;
  skills: string[];
  rankScore: number;
}
