/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctOptionIndex: number;
}

export interface Quiz {
  id: string;
  title: string;
  durationMinutes: number; // 30 minutes
  passingPercentage: number; // 75%
  questions: Question[];
}

export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'article' | 'document';
  duration: string; // e.g. "12 mins"
  content: string; // Markdown or rich text content
  videoUrl?: string; // Simulated video reference
  videoUrls?: string[]; // Multiple video URLs for 2 or 3 videos per part
  videoId?: string; // Real YouTube Video ID
  durationSeconds?: number; // Duration of the YouTube video in seconds
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  parts?: Lesson[];
  quiz?: Quiz;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string; // e.g., "14 hours"
  totalDuration?: number; // auto-calculated
  rating: number; // e.g., 4.8
  enrollmentCount: number;
  imageUrl: string;
  isPremium: boolean;
  price: number; // 0 if free, otherwise price in dollars
  lessons: Lesson[];
  quiz: Quiz;
  modules?: Module[];
}

export interface LoginLog {
  timestamp: string;
  ip: string;
  status: 'SUCCESS' | 'FAILED_PASSWORD' | 'FAILED_LOCKED' | 'FAILED_DISABLED';
}

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: 'student' | 'admin';
  joinedAt: string;
  password?: string;
  passwordHash?: string; // Secure simulated hash storage
  isEnabled: boolean; // For Admin lockout
  isEmailVerified: boolean;
  verificationCode?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: string;
  profilePicture?: string; // Avatar name or data
  loginHistory?: LoginLog[];
  accountSettings?: {
    receiveCertEmails: boolean;
    isAccountPrivate: boolean;
  };
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
  progressPercentage: number; // 0 to 100
  completedLessons: string[]; // List of lessonIds completed
  quizCompleted: boolean;
  quizHighScore?: number; // percentage
  paymentStatus: 'none' | 'pending' | 'completed';
}

export interface Certificate {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  courseTitle: string;
  issuedAt: string;
  score: number;
  certificateHash: string; // For mock integrity verification
}
