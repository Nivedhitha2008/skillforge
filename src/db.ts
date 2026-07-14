/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Enrollment, Certificate, User } from './types';
import { INITIAL_COURSES } from './mockData';

const KEY_COURSES = 'skillforge_courses';
const KEY_ENROLLMENTS = 'skillforge_enrollments';
const KEY_CERTIFICATES = 'skillforge_certificates';
const KEY_USERS = 'skillforge_users';
const KEY_CURRENT_USER = 'skillforge_current_user';

// Safe LocalStorage proxy wrapper to prevent SecurityError inside cross-origin iframe environments
const safeStorage = {
  getItem(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      console.warn("[Storage Fallback] Failed to getItem from localStorage:", e);
      return (window as any)[`__mem_storage_${key}`] || null;
    }
  },
  setItem(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      console.warn("[Storage Fallback] Failed to setItem to localStorage:", e);
      (window as any)[`__mem_storage_${key}`] = value;
    }
  },
  removeItem(key: string): void {
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      console.warn("[Storage Fallback] Failed to removeItem from localStorage:", e);
      delete (window as any)[`__mem_storage_${key}`];
    }
  }
};

const localStorage = safeStorage;

export function mockHashPassword(password: string): string {
  // Pure, deterministic fast hash code for realistic database protection
  let hash = 5381;
  for (let i = 0; i < password.length; i++) {
    hash = ((hash << 5) + hash) + password.charCodeAt(i);
  }
  return 'sf_' + Math.abs(hash).toString(16);
}

const DEFAULT_USERS: User[] = [
  {
    id: 'usr-std-1',
    name: 'Alex Mercer',
    username: 'alexmercer',
    email: 'student@skillforge.com',
    role: 'student',
    password: 'password',
    passwordHash: 'sf_df3d0a62', // hashed representation of "password"
    isEnabled: true,
    isEmailVerified: true,
    profilePicture: 'avatar-1',
    joinedAt: new Date('2026-01-10').toISOString(),
    loginHistory: [],
    accountSettings: { receiveCertEmails: true, isAccountPrivate: false }
  },
  {
    id: 'usr-adm-2',
    name: 'Director Sarah',
    username: 'directorsarah',
    email: 'admin@skillforge.com',
    role: 'admin',
    password: 'password',
    passwordHash: 'sf_df3d0a62', // hashed representation of "password"
    isEnabled: true,
    isEmailVerified: true,
    profilePicture: 'avatar-2',
    joinedAt: new Date('2026-01-01').toISOString(),
    loginHistory: [],
    accountSettings: { receiveCertEmails: true, isAccountPrivate: false }
  }
];

export function initLocalStorage(): void {
  const KEY_DB_VERSION = 'skillforge_db_version_v19_python_final';
  const hasV19 = localStorage.getItem(KEY_DB_VERSION);
  
  const cachedCoursesStr = localStorage.getItem(KEY_COURSES);
  let forceReset = !hasV19;
  if (!forceReset && cachedCoursesStr) {
    try {
      const cachedCourses = JSON.parse(cachedCoursesStr);
      if (Array.isArray(cachedCourses)) {
        const hasOutdated = cachedCourses.length !== INITIAL_COURSES.length || cachedCourses.some((c: any) => {
          if (!c || !c.id || !c.lessons || c.lessons.length === 0) return true;
          if (c.totalDuration === undefined) return true;
          if (!c.modules || c.modules.length < 6 || c.modules.length > 12) return true;
          if (!c.quiz || c.quiz.passingPercentage !== 65) return true;
          return false;
        });
        if (hasOutdated) {
          forceReset = true;
        } else {
          // Normal backfill missing courses
          const cachedIds = new Set(cachedCourses.map((c: any) => c && c.id).filter(Boolean));
          const missing = INITIAL_COURSES.filter(c => !cachedIds.has(c.id));
          if (missing.length > 0) {
            const updated = [...cachedCourses, ...missing];
            localStorage.setItem(KEY_COURSES, JSON.stringify(updated));
          }
        }
      } else {
        forceReset = true;
      }
    } catch (e) {
      forceReset = true;
    }
  } else {
    forceReset = true;
  }

  if (forceReset) {
    localStorage.setItem(KEY_COURSES, JSON.stringify(INITIAL_COURSES));
    localStorage.setItem(KEY_DB_VERSION, 'skillforge_db_version_v19_python_final');
  }
  if (!localStorage.getItem(KEY_USERS)) {
    localStorage.setItem(KEY_USERS, JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem(KEY_ENROLLMENTS)) {
    localStorage.setItem(KEY_ENROLLMENTS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEY_CERTIFICATES)) {
    localStorage.setItem(KEY_CERTIFICATES, JSON.stringify([]));
  }
}

// Courses
export function getCourses(): Course[] {
  initLocalStorage();
  const data = localStorage.getItem(KEY_COURSES);
  try {
    const list = data ? JSON.parse(data) : INITIAL_COURSES;
    if (Array.isArray(list)) {
      return list.filter((c): c is Course => c !== null && typeof c === 'object' && typeof c.id === 'string');
    }
    return INITIAL_COURSES;
  } catch (e) {
    console.error("Error parsing courses from localStorage:", e);
    return INITIAL_COURSES;
  }
}

export function saveCourses(courses: Course[]): void {
  localStorage.setItem(KEY_COURSES, JSON.stringify(courses));
}

export function updateCourse(updated: Course): void {
  const courses = getCourses();
  const idx = courses.findIndex(c => c.id === updated.id);
  if (idx !== -1) {
    courses[idx] = updated;
    saveCourses(courses);
  }
}

export function deleteCourse(courseId: string): void {
  const courses = getCourses();
  const filtered = courses.filter(c => c.id !== courseId);
  saveCourses(filtered);
}

// Enrollments
export function getEnrollments(): Enrollment[] {
  initLocalStorage();
  const data = localStorage.getItem(KEY_ENROLLMENTS);
  try {
    const list = data ? JSON.parse(data) : [];
    if (Array.isArray(list)) {
      return list.filter((e): e is Enrollment => e !== null && typeof e === 'object' && typeof e.id === 'string' && typeof e.userId === 'string' && typeof e.courseId === 'string');
    }
    return [];
  } catch (e) {
    console.error("Error parsing enrollments from localStorage:", e);
    return [];
  }
}

export function saveEnrollments(enrollments: Enrollment[]): void {
  localStorage.setItem(KEY_ENROLLMENTS, JSON.stringify(enrollments));
}

export function enrollInCourse(userId: string, courseId: string, isPremium: boolean): Enrollment {
  const enrollments = getEnrollments();
  const existing = enrollments.find(e => e.userId === userId && e.courseId === courseId);
  
  if (existing) {
    return existing;
  }

  const newEnrollment: Enrollment = {
    id: `enroll-${Math.random().toString(36).substr(2, 9)}`,
    userId,
    courseId,
    enrolledAt: new Date().toISOString(),
    progressPercentage: 0,
    completedLessons: [],
    quizCompleted: false,
    paymentStatus: 'completed'
  };

  enrollments.push(newEnrollment);
  saveEnrollments(enrollments);
  
  // Update Course Enrollment Count
  const courses = getCourses();
  const cIdx = courses.findIndex(c => c.id === courseId);
  if (cIdx !== -1) {
    courses[cIdx].enrollmentCount += 1;
    saveCourses(courses);
  }

  return newEnrollment;
}

export function updateEnrollmentProgress(userId: string, courseId: string, lessonId: string): Enrollment | null {
  const enrollments = getEnrollments();
  const idx = enrollments.findIndex(e => e.userId === userId && e.courseId === courseId);
  if (idx === -1) return null;

  const enrollment = enrollments[idx];
  if (!enrollment.completedLessons.includes(lessonId)) {
    enrollment.completedLessons.push(lessonId);
  }

  // Calculate percentage
  const courses = getCourses();
  const course = courses.find(c => c.id === courseId);
  if (course) {
    const totalLessons = (course.lessons || []).length;
    const cleanCompletedCount = enrollment.completedLessons.filter(lId => !lId.startsWith('module-quiz-')).length;
    enrollment.progressPercentage = totalLessons > 0 
      ? Math.min(100, Math.round((cleanCompletedCount / totalLessons) * 100))
      : 100;
  }

  enrollments[idx] = enrollment;
  saveEnrollments(enrollments);
  return enrollment;
}

export function completeEnrollmentPayment(userId: string, courseId: string): Enrollment | null {
  const enrollments = getEnrollments();
  const idx = enrollments.findIndex(e => e.userId === userId && e.courseId === courseId);
  if (idx === -1) return null;

  enrollments[idx].paymentStatus = 'completed';
  saveEnrollments(enrollments);
  return enrollments[idx];
}

export function completeCourseQuiz(userId: string, courseId: string, scorePercentage: number): Enrollment | null {
  const enrollments = getEnrollments();
  const idx = enrollments.findIndex(e => e.userId === userId && e.courseId === courseId);
  if (idx === -1) return null;

  enrollments[idx].quizCompleted = true;
  enrollments[idx].quizHighScore = Math.max(enrollments[idx].quizHighScore || 0, scorePercentage);
  
  // If passed, set progress to 100% (or make sure they filled lessons)
  enrollments[idx].progressPercentage = Math.max(enrollments[idx].progressPercentage, 100);

  saveEnrollments(enrollments);
  return enrollments[idx];
}

// Certificates
export function getCertificates(): Certificate[] {
  initLocalStorage();
  const data = localStorage.getItem(KEY_CERTIFICATES);
  try {
    const list = data ? JSON.parse(data) : [];
    if (Array.isArray(list)) {
      return list.filter((c): c is Certificate => c !== null && typeof c === 'object' && typeof c.id === 'string' && typeof c.userId === 'string' && typeof c.courseId === 'string');
    }
    return [];
  } catch (e) {
    console.error("Error parsing certificates from localStorage:", e);
    return [];
  }
}

export function saveCertificates(certificates: Certificate[]): void {
  localStorage.setItem(KEY_CERTIFICATES, JSON.stringify(certificates));
}

export function issueCertificate(userId: string, userName: string, courseId: string, courseTitle: string, score: number): Certificate {
  const certificates = getCertificates();
  
  // Check if already certified
  const existing = certificates.find(c => c.userId === userId && c.courseId === courseId);
  if (existing) return existing;

  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 90000 + 10000);
  const mockHash = `SF-${year}-${random}`;

  const newCertificate: Certificate = {
    id: `cert-${Math.random().toString(36).substr(2, 9)}`,
    userId,
    userName,
    courseId,
    courseTitle,
    issuedAt: new Date().toISOString(),
    score,
    certificateHash: mockHash
  };

  certificates.push(newCertificate);
  saveCertificates(certificates);
  return newCertificate;
}

// Users (for Auth management)
export function backfillUser(u: any): User {
  return {
    id: u.id,
    name: u.name || 'Anonymous User',
    username: u.username || u.name?.toLowerCase().replace(/\s+/g, '') || `user_${u.id}`,
    email: u.email || 'user@example.com',
    role: u.role || 'student',
    joinedAt: u.joinedAt || new Date().toISOString(),
    password: u.password || 'password',
    passwordHash: u.passwordHash || mockHashPassword(u.password || 'password'),
    isEnabled: u.isEnabled !== undefined ? u.isEnabled : true,
    isEmailVerified: u.isEmailVerified !== undefined ? u.isEmailVerified : true,
    verificationCode: u.verificationCode,
    resetPasswordToken: u.resetPasswordToken,
    resetPasswordExpires: u.resetPasswordExpires,
    profilePicture: u.profilePicture || 'avatar-1',
    loginHistory: u.loginHistory || [],
    accountSettings: u.accountSettings || { receiveCertEmails: true, isAccountPrivate: false }
  };
}

export function getUsers(): User[] {
  initLocalStorage();
  const data = localStorage.getItem(KEY_USERS);
  try {
    const list = data ? JSON.parse(data) : DEFAULT_USERS;
    if (Array.isArray(list)) {
      return list
        .filter((u): u is any => u !== null && typeof u === 'object' && typeof u.id === 'string')
        .map(backfillUser);
    }
    return DEFAULT_USERS;
  } catch (e) {
    console.error("Error parsing users from localStorage:", e);
    return DEFAULT_USERS;
  }
}

export function saveUsers(users: User[]): void {
  localStorage.setItem(KEY_USERS, JSON.stringify(users));
}

// User Profile Update
export function updateUserProfile(userId: string, name: string, email: string, username: string, avatar: string): User | null {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx === -1) return null;

  // Check if username / email already exists on other users
  const isDuplicate = users.some(u => u.id !== userId && (u.email.toLowerCase() === email.toLowerCase() || u.username.toLowerCase() === username.toLowerCase()));
  if (isDuplicate) return null;

  users[idx].name = name;
  users[idx].email = email;
  users[idx].username = username.toLowerCase().trim();
  users[idx].profilePicture = avatar;

  saveUsers(users);
  return users[idx];
}

// Change Password
export function updateUserPassword(userId: string, newPw: string): User | null {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx === -1) return null;

  users[idx].password = newPw;
  users[idx].passwordHash = mockHashPassword(newPw);
  saveUsers(users);
  return users[idx];
}

// Change settings
export function updateUserAccountSettings(userId: string, receiveCerts: boolean, isPrivate: boolean): User | null {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx === -1) return null;

  users[idx].accountSettings = {
    receiveCertEmails: receiveCerts,
    isAccountPrivate: isPrivate
  };
  saveUsers(users);
  return users[idx];
}

// Enable/Disable lock
export function updateUserActivation(userId: string, enabled: boolean): User | null {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx === -1) return null;

  users[idx].isEnabled = enabled;
  saveUsers(users);
  return users[idx];
}

// Add logs
export function addLoginAudit(userId: string, status: 'SUCCESS' | 'FAILED_PASSWORD' | 'FAILED_LOCKED' | 'FAILED_DISABLED'): void {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx === -1) return;

  const logs = users[idx].loginHistory || [];
  logs.unshift({
    timestamp: new Date().toISOString(),
    ip: '192.168.1.' + Math.floor(Math.random() * 254 + 1),
    status
  });
  users[idx].loginHistory = logs.slice(0, 20); // Keep last 20
  saveUsers(users);
}

// Email Verification Generator
export function generateVerificationCode(userId: string): string {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  const code = Math.floor(100000 + Math.random() * 900000).toString(); // Secure 6 digit code
  if (idx !== -1) {
    users[idx].verificationCode = code;
    saveUsers(users);
  }
  return code;
}

export function verifyUserEmail(userId: string, enteredCode: string): boolean {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx !== -1 && users[idx].verificationCode === enteredCode) {
    users[idx].isEmailVerified = true;
    users[idx].verificationCode = undefined;
    saveUsers(users);
    return true;
  }
  return false;
}

// Forgot password token generator
export function generatePasswordResetToken(emailOrUsername: string): { userId: string; token: string; code: string } | null {
  const users = getUsers();
  const target = users.find(u => u.email.toLowerCase() === emailOrUsername.toLowerCase() || u.username.toLowerCase() === emailOrUsername.toLowerCase());
  if (!target) return null;

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const token = 'tok_' + Math.random().toString(36).substr(2, 12);
  const expiry = new Date(Date.now() + 15 * 60 * 1000).toISOString(); // 15 mins expiry

  const idx = users.findIndex(u => u.id === target.id);
  users[idx].resetPasswordToken = token;
  users[idx].verificationCode = code;
  users[idx].resetPasswordExpires = expiry;
  saveUsers(users);

  return { userId: target.id, token, code };
}

// Reset password with code
export function resetPasswordWithTokenCode(emailOrUsername: string, code: string, newPw: string): boolean {
  const users = getUsers();
  const target = users.find(u => u.email.toLowerCase() === emailOrUsername.toLowerCase() || u.username.toLowerCase() === emailOrUsername.toLowerCase());
  if (!target) return false;

  const idx = users.findIndex(u => u.id === target.id);
  const user = users[idx];

  if (!user.verificationCode || user.verificationCode !== code) return false;
  if (user.resetPasswordExpires && new Date(user.resetPasswordExpires) < new Date()) {
    console.warn("Reset code expired!");
    return false; // Expired
  }

  users[idx].password = newPw;
  users[idx].passwordHash = mockHashPassword(newPw);
  users[idx].verificationCode = undefined;
  users[idx].resetPasswordToken = undefined;
  users[idx].resetPasswordExpires = undefined;
  // Ensure verified if they successfully recovered the account
  users[idx].isEmailVerified = true;
  
  saveUsers(users);
  return true;
}

export function registerUser(name: string, email: string, role: 'student' | 'admin', password?: string, username?: string): User | null {
  const users = getUsers();
  const cleanEmail = email.toLowerCase().trim();
  const cleanUsername = (username || name.toLowerCase().replace(/\s+/g, '')).toLowerCase().trim();
  
  const existing = users.find(u => u.email.toLowerCase() === cleanEmail || u.username.toLowerCase() === cleanUsername);
  if (existing) return null; // already exists

  const plainPassword = password || 'password';
  const newUser: User = {
    id: `usr-${Math.random().toString(36).substr(2, 9)}`,
    name,
    username: cleanUsername,
    email: cleanEmail,
    role,
    password: plainPassword,
    passwordHash: mockHashPassword(plainPassword),
    isEnabled: true,
    isEmailVerified: true, // Auto-verified on sign up
    profilePicture: 'avatar-1',
    joinedAt: new Date().toISOString(),
    loginHistory: [],
    accountSettings: { receiveCertEmails: true, isAccountPrivate: false }
  };

  users.push(newUser);
  saveUsers(users);
  return newUser;
}

export function loginUser(emailOrUsername: string, password?: string): { user: User | null; error?: 'DISABLED' | 'UNVERIFIED' | 'INVALID_CREDS' } {
  const users = getUsers();
  const target = users.find(u => u.email.toLowerCase() === emailOrUsername.toLowerCase() || u.username.toLowerCase() === emailOrUsername.toLowerCase());
  
  if (!target) {
    return { user: null, error: 'INVALID_CREDS' };
  }

  // Account disabled check
  if (target.isEnabled === false) {
    addLoginAudit(target.id, 'FAILED_DISABLED');
    return { user: null, error: 'DISABLED' };
  }

  // Checkpassword
  const userHash = target.passwordHash || mockHashPassword(target.password || 'password');
  const checkHash = password ? mockHashPassword(password) : '';
  
  if (password && userHash !== checkHash) {
    addLoginAudit(target.id, 'FAILED_PASSWORD');
    return { user: null, error: 'INVALID_CREDS' };
  }

  // Unverified checks
  if (!target.isEmailVerified) {
    // Generate code for them to activate
    generateVerificationCode(target.id);
    return { user: target, error: 'UNVERIFIED' };
  }

  addLoginAudit(target.id, 'SUCCESS');
  return { user: target };
}

// Session State helpers
export function getCurrentUser(): User | null {
  const data = localStorage.getItem(KEY_CURRENT_USER);
  try {
    if (!data || data === "undefined" || data === "null") return null;
    return JSON.parse(data);
  } catch (e) {
    console.error("Error parsing current user from localStorage:", e);
    return null;
  }
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem(KEY_CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEY_CURRENT_USER);
  }
}

export function resetDatabaseSystem(): void {
  localStorage.removeItem(KEY_COURSES);
  localStorage.removeItem(KEY_ENROLLMENTS);
  localStorage.removeItem(KEY_CERTIFICATES);
  localStorage.removeItem(KEY_CURRENT_USER);
  window.location.reload();
}
