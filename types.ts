// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
  thumbnail?: string;
}

// Student object type
export interface Student extends CosmicObject {
  type: 'students';
  metadata: {
    full_name: string;
    email: string;
    phone?: string;
    college: string;
    major: string;
    graduation_year: string;
    gpa?: string;
    technical_skills?: string;
    soft_skills?: string;
    projects?: Array<{
      title: string;
      description: string;
      technologies: string;
    }>;
    work_experience?: Array<{
      company: string;
      role: string;
      duration: string;
      description: string;
    }>;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    resume_status?: {
      key: string;
      value: string;
    };
    readiness_score?: number;
    total_points?: number;
  };
}

// Resume object type
export interface Resume extends CosmicObject {
  type: 'resumes';
  metadata: {
    student?: Student;
    resume_file?: {
      url: string;
      imgix_url?: string;
    } | null;
    generation_date?: string;
    completeness_score?: number;
    status?: {
      key: string;
      value: string;
    };
    ai_suggestions?: string;
  };
}

// Mock Interview object type
export interface MockInterview extends CosmicObject {
  type: 'mock-interviews';
  metadata: {
    student?: Student;
    interview_type?: {
      key: string;
      value: string;
    };
    questions_responses?: Array<{
      question: string;
      response: string;
    }>;
    ai_feedback?: string;
    performance_score?: number;
    completed_date?: string;
    duration?: number;
  };
}

// Badge object type
export interface Badge extends CosmicObject {
  type: 'badges';
  metadata: {
    badge_name: string;
    description?: string;
    badge_icon?: {
      url: string;
      imgix_url: string;
    };
    criteria?: string;
    points_value?: number;
    badge_color?: string;
  };
}

// Student Badge object type
export interface StudentBadge extends CosmicObject {
  type: 'student-badges';
  metadata: {
    student?: Student;
    badge?: Badge;
    date_earned?: string;
    active?: boolean;
  };
}

// Career Tip object type
export interface CareerTip extends CosmicObject {
  type: 'career-tips';
  metadata: {
    tip_title: string;
    category?: {
      key: string;
      value: string;
    };
    content?: string;
    target_audience?: string;
    priority_level?: {
      key: string;
      value: string;
    };
    featured_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

// Type literals for select-dropdown values
export type ResumeStatus = 'not_started' | 'in_progress' | 'completed';
export type ResumeStatusValue = 'Not Started' | 'In Progress' | 'Completed';
export type InterviewType = 'behavioral' | 'technical';
export type InterviewTypeValue = 'Behavioral' | 'Technical';
export type TipCategory = 'resume' | 'interview' | 'networking' | 'skills';
export type TipCategoryValue = 'Resume Writing' | 'Interview Prep' | 'Networking' | 'Skill Development';
export type PriorityLevel = 'high' | 'medium' | 'low';
export type PriorityLevelValue = 'High' | 'Medium' | 'Low';

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}

// Helper type for optional metadata
export type OptionalMetadata<T extends CosmicObject> = Partial<T['metadata']>;