/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, GraduationCap, Award, Calendar, ExternalLink, Clock, FileText, CheckCircle2, ChevronRight, BookmarkCheck, ArrowRight, Printer, Share2, Copy, Check, Eye, EyeOff, Save, History, Settings, ShieldCheck, Mail, Lock, User as UserIcon } from 'lucide-react';
import { Course, Enrollment, Certificate, User } from '../types';
import { getCourses, getEnrollments, getCertificates, updateUserProfile, updateUserPassword, updateUserAccountSettings, mockHashPassword, issueCertificate } from '../db';

interface StudentDashboardProps {
  currentUser: User | null;
  onSelectCourse: (courseId: string) => void;
  onNavigateToListings: () => void;
  onUpdateUser?: (updated: User) => void;
}

export default function StudentDashboard({
  currentUser,
  onSelectCourse,
  onNavigateToListings,
  onUpdateUser
}: StudentDashboardProps) {
  const [activeTab, setActiveTab ] = useState<'courses' | 'certificates' | 'profile'>('courses');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copiedCert, setCopiedCert] = useState(false);

  // Profile form states
  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profileUsername, setProfileUsername] = useState(currentUser?.username || '');
  const [profileEmail, setProfileEmail] = useState(currentUser?.email || '');
  const [profileAvatar, setProfileAvatar] = useState(currentUser?.profilePicture || 'avatar-1');

  // Password update states
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmNewPw, setConfirmNewPw] = useState('');
  const [showPw, setShowPw] = useState(false);

  // Settings states
  const [certEmails, setCertEmails] = useState(currentUser?.accountSettings?.receiveCertEmails ?? true);
  const [privateAccount, setPrivateAccount] = useState(currentUser?.accountSettings?.isAccountPrivate ?? false);

  // Feedback notifications
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess('');
    setProfileError('');
    if (!currentUser) return;

    if (!profileName.trim() || !profileUsername.trim() || !profileEmail.trim()) {
      setProfileError('All profile fields are required.');
      return;
    }

    const updated = updateUserProfile(currentUser.id, profileName.trim(), profileEmail.trim(), profileUsername.trim().toLowerCase(), profileAvatar);
    if (updated) {
      setProfileSuccess('Profile details saved successfully!');
      if (onUpdateUser) onUpdateUser(updated);
    } else {
      setProfileError('Failed to save profile. Email or Username might already be in use.');
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess('');
    setProfileError('');
    if (!currentUser) return;

    if (!currentPw || !newPw || !confirmNewPw) {
      setProfileError('All password fields must be filled.');
      return;
    }

    const currentHash = mockHashPassword(currentPw);
    const userHash = currentUser.passwordHash || mockHashPassword(currentUser.password || 'password');

    if (currentHash !== userHash) {
      setProfileError('Current password does not match.');
      return;
    }
    if (newPw !== confirmNewPw) {
      setProfileError('Confirm new password does not match.');
      return;
    }
    if (newPw.length < 5) {
      setProfileError('New password must be at least 5 characters for robust account defense.');
      return;
    }

    const updated = updateUserPassword(currentUser.id, newPw);
    if (updated) {
      setProfileSuccess('Password successfully updated and hardened!');
      setCurrentPw('');
      setNewPw('');
      setConfirmNewPw('');
      if (onUpdateUser) onUpdateUser(updated);
    } else {
      setProfileError('Failed to change password.');
    }
  };

  const handleUpdateSettings = () => {
    setProfileSuccess('');
    setProfileError('');
    if (!currentUser) return;

    const updated = updateUserAccountSettings(currentUser.id, certEmails, privateAccount);
    if (updated) {
      setProfileSuccess('Account privacy and notification settings synchronized!');
      if (onUpdateUser) onUpdateUser(updated);
    } else {
      setProfileError('Failed to save settings.');
    }
  };

  // Load from LocalDB
  const courses = getCourses();
  const enrollments = currentUser ? getEnrollments().filter(e => e.userId === currentUser.id) : [];
  const certificates = currentUser ? getCertificates().filter(c => c.userId === currentUser.id) : [];

  // Auto-generate certificates for fully completed courses in background
  React.useEffect(() => {
    if (!currentUser) return;
    
    let updated = false;
    enrollments.forEach(e => {
      const courseItem = courses.find(c => c.id === e.courseId);
      if (!courseItem) return;
      
      // Check if certificate already exists
      const hasCert = certificates.some(c => c.courseId === e.courseId);
      if (hasCert) return;
      
      // Verify learning progress is 100%
      const totalLessonsCount = (courseItem.lessons || []).length;
      const cleanCompletedCount = e.completedLessons.filter(lId => !lId.startsWith('module-quiz-')).length;
      const allPartsComplete = cleanCompletedCount >= totalLessonsCount;
      const isProgress100 = e.progressPercentage === 100 || allPartsComplete;
      const courseQuizPassed = e.quizCompleted && (e.quizHighScore !== undefined && e.quizHighScore >= 65);
      
      // Verify all modules are passed
      let allModulesPassed = true;
      if (courseItem.modules && courseItem.modules.length > 0) {
        allModulesPassed = courseItem.modules.every(m => {
          const mKey = m.id || m.title;
          const rKey = `skillforge_module_test_v1_${currentUser.id}_${courseItem.id}_${mKey.replace(/\s+/g, '-').toLowerCase()}`;
          const rData = localStorage.getItem(rKey);
          if (!rData) return false;
          try {
            return JSON.parse(rData).passed;
          } catch (err) {
            return false;
          }
        });
      }
      
      if (courseQuizPassed) {
        const avgScore = e.quizHighScore || 75;
        
        // Issue certificate in DB
        issueCertificate(
          currentUser.id,
          currentUser.name,
          courseItem.id,
          courseItem.title,
          avgScore
        );
        updated = true;
      }
    });
    
    if (updated && onUpdateUser) {
      onUpdateUser({ ...currentUser });
    }
  }, [currentUser, enrollments, courses, certificates, onUpdateUser]);

  // Synchronize custom certificates list element
  React.useEffect(() => {
    if (activeTab === 'certificates') {
      if (typeof (window as any).loadDashboardCertificates === 'function') {
        setTimeout(() => {
          (window as any).loadDashboardCertificates();
        }, 50);
      }
    }
  }, [activeTab, certificates]);

  // Listen to the custom event for real-time certificate updates
  React.useEffect(() => {
    const handleCertsUpdate = () => {
      if (activeTab === 'certificates' && typeof (window as any).loadDashboardCertificates === 'function') {
        (window as any).loadDashboardCertificates();
      }
    };
    window.addEventListener('skillforge_certificates_updated', handleCertsUpdate);
    return () => {
      window.removeEventListener('skillforge_certificates_updated', handleCertsUpdate);
    };
  }, [activeTab]);

  // Compute overall statistics
  const enrolledCount = enrollments.length;
  const completedCount = enrollments.filter(e => e.quizCompleted).length;
  const certificatesCount = certificates.length;

  const averageQuizScore = enrollments.reduce((acc, curr) => acc + (curr.quizHighScore || 0), 0) /
    (enrollments.filter(e => e.quizHighScore !== undefined).length || 1);

  // Map enrollments with course details
  const myEnrolledCourses = enrollments.map(e => {
    const matched = courses.find(c => c.id === e.courseId);
    return {
      enrollment: e,
      course: matched
    };
  }).filter(item => item.course !== undefined) as { enrollment: Enrollment; course: Course }[];

  const handlePrintCertificate = () => {
    const printContent = document.getElementById('printable-certificate')?.innerHTML || '';
    
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      window.print();
      return;
    }
    printWindow.document.write(`
      <html>
        <head>
          <title>SkillForge Certificate</title>
          <style>
            body { margin: 0; padding: 20px; font-family: 'Georgia', serif; background-color: #fffdf7; display: flex; justify-content: center; align-items: center; min-height: 90vh; }
            @media print {
              body { margin: 0; padding: 0; }
              .no-print { display: none; }
            }
            .certificate {
              width: 850px;
              min-height: 600px;
              background: #fffdf7;
              border: 12px double #c9a84c;
              padding: 50px;
              font-family: 'Georgia', serif;
              position: relative;
              box-shadow: 0 10px 40px rgba(0,0,0,0.3);
              box-sizing: border-box;
            }
            .certificate-title {
              font-size: 2.2rem;
              color: #1a1a2e;
              text-align: center;
              letter-spacing: 4px;
              text-transform: uppercase;
              border-bottom: 2px solid #c9a84c;
              padding-bottom: 16px;
              font-weight: bold;
              margin-top: 10px;
            }
            .student-name {
              font-size: 2.5rem;
              color: #1a472a;
              text-align: center;
              font-style: italic;
              margin: 20px 0;
              font-weight: bold;
            }
            .course-name {
              font-size: 1.4rem;
              color: #1a1a2e;
              text-align: center;
              font-weight: bold;
              letter-spacing: 2px;
            }
            .certificate-footer {
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
              margin-top: 40px;
            }
            /* Watermark behind certificate */
            .certificate::before {
              content: 'SKILLFORGE';
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%) rotate(-30deg);
              font-size: 6rem;
              color: rgba(201, 168, 76, 0.08);
              font-weight: 900;
              letter-spacing: 10px;
              pointer-events: none;
              white-space: nowrap;
            }
          </style>
        </head>
        <body>
          <div class="certificate">${printContent}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="space-y-8 font-sans p-1">
      
      {/* Top Welcome Title Grid */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <span className="text-xs font-black text-indigo-700 uppercase tracking-widest block mb-1">
            SKILLFORGE ACADEMY STUDENT PORTAL
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter">
            Welcome back, {currentUser?.name || 'Student'}!
          </h2>
          <p className="text-slate-500 text-xs font-mono uppercase mt-1">
            Track your classes read, take final exams, and review your career certifications.
          </p>
        </div>

        <button
          onClick={onNavigateToListings}
          className="bg-indigo-600 hover:bg-slate-905 text-white border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] font-black text-xs uppercase tracking-widest px-5 py-3.5 rounded-none transition duration-250 flex items-center gap-2 self-start md:self-auto cursor-pointer hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5"
          id="browse-more-btn"
        >
          <BookOpen size={14} strokeWidth={3} />
          Browse Course Directory
          <ArrowRight size={13} strokeWidth={3} />
        </button>
      </div>

      {/* Metrics Dashboard Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-none border-2 border-slate-900 p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <span className="p-1 px-2.5 bg-indigo-50 border border-slate-900 text-indigo-700 inline-block font-black text-[10px] uppercase tracking-wider rounded-none">
            Enrollments
          </span>
          <h4 className="text-4xl font-black text-slate-900 tracking-tight">{enrolledCount}</h4>
          <p className="text-[10px] font-mono text-slate-450 uppercase">Active study Blueprints</p>
        </div>

        <div className="bg-white rounded-none border-2 border-slate-900 p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <span className="p-1 px-2.5 bg-emerald-50 border border-slate-900 text-emerald-700 inline-block font-black text-[10px] uppercase tracking-wider rounded-none">
            Certifications
          </span>
          <h4 className="text-4xl font-black text-slate-900 tracking-tight">{certificatesCount}</h4>
          <p className="text-[10px] font-mono text-slate-450 uppercase">Credentials unlocked</p>
        </div>

        <div className="bg-white rounded-none border-2 border-slate-900 p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <span className="p-1 px-2.5 bg-amber-50 border border-slate-900 text-amber-700 inline-block font-black text-[10px] uppercase tracking-wider rounded-none">
            Exams Cleared
          </span>
          <h4 className="text-4xl font-black text-slate-900 tracking-tight">{completedCount}</h4>
          <p className="text-[10px] font-mono text-slate-450 uppercase">Verified passed tests</p>
        </div>

        <div className="bg-white rounded-none border-2 border-slate-900 p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <span className="p-1 px-2.5 bg-indigo-50 border border-slate-900 text-indigo-700 inline-block font-black text-[10px] uppercase tracking-wider rounded-none">
            Avg Score
          </span>
          <h4 className="text-4xl font-black text-slate-900 tracking-tight">
            {completedCount > 0 ? `${Math.round(averageQuizScore)}%` : '0%'}
          </h4>
          <p className="text-[10px] font-mono text-slate-450 uppercase">Average final grade</p>
        </div>
      </div>

      {/* Primary Container layout with Tabs */}
      <div className="bg-white rounded-none border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] p-6 md:p-8">
        
        {/* Toggle tabs */}
        <div className="flex border-b-2 border-slate-200 mb-6 gap-6 overflow-x-auto whitespace-nowrap">
          <button
            type="button"
            onClick={() => setActiveTab('courses')}
            className={`pb-4 text-xs font-black uppercase tracking-widest transition-all border-b-4 cursor-pointer ${
              activeTab === 'courses'
                ? 'border-indigo-650 text-slate-900 font-black'
                : 'border-transparent text-slate-400 hover:text-slate-600 font-bold'
            }`}
            id="tab-my-courses"
          >
            My Enrolled Courses ({enrolledCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('certificates')}
            className={`pb-4 text-xs font-black uppercase tracking-widest transition-all border-b-4 cursor-pointer ${
              activeTab === 'certificates'
                ? 'border-indigo-650 text-slate-900 font-black'
                : 'border-transparent text-slate-400 hover:text-slate-600 font-bold'
            }`}
            id="tab-my-certs"
          >
            My Certifications ({certificatesCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`pb-4 text-xs font-black uppercase tracking-widest transition-all border-b-4 cursor-pointer ${
              activeTab === 'profile'
                ? 'border-indigo-650 text-slate-900 font-black'
                : 'border-transparent text-slate-400 hover:text-slate-600 font-bold'
            }`}
            id="tab-profile-settings"
          >
            Security & Settings
          </button>
        </div>

        {/* Tab Content 1: Active Enrolled Classes */}
        {activeTab === 'courses' && (
          <div className="space-y-4">
            {myEnrolledCourses.length === 0 ? (
              <div className="p-12 text-center text-slate-500 space-y-4 bg-slate-50 border-2 border-slate-900 rounded-none">
                <GraduationCap className="mx-auto text-slate-600 w-12 h-12" />
                <h4 className="font-black text-slate-905 uppercase tracking-wide">No active course enrollments</h4>
                <p className="text-xs max-w-sm mx-auto font-mono">
                  GET STARTED ON YOUR LEARNING TARGETS BY ENROLLING IN FREE OR PREMIUM TECH CLASSES INSIDE OUR CATALOG.
                </p>
                <div className="pt-4">
                  <button
                    onClick={onNavigateToListings}
                    className="bg-indigo-600 hover:bg-slate-900 border-2 border-slate-900 text-white font-black text-xs px-5 py-3 rounded-none tracking-widest uppercase transition cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    id="sub-browse-btn"
                  >
                    Open Catalog
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {myEnrolledCourses.map(({ enrollment, course }) => {
                  const totalLessons = (course.lessons || []).length;
                  const completedCount = enrollment.completedLessons.filter(lId => !lId.startsWith('module-quiz-')).length;
                  const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
                  const isLocked = false;

                  return (
                    <div
                      key={course.id}
                      onClick={() => onSelectCourse(course.id)}
                      className="group border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all cursor-pointer bg-white flex flex-col justify-between"
                      id={`enrolled-${course.id}`}
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className="text-[9px] uppercase tracking-widest font-black bg-indigo-50 border border-slate-900 text-indigo-700 px-2.5 py-0.5 rounded-none">
                            {course.category}
                          </span>
                          
                          {/* Payment check Status icon */}
                          {course.isPremium && enrollment.paymentStatus === 'completed' && (
                            <span className="text-[9px] font-black tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-600 px-2 py-0.5 rounded-none">
                              PAID TIER
                            </span>
                          )}
                          {course.isPremium && enrollment.paymentStatus !== 'completed' && (
                            <span className="text-[9px] font-black tracking-widest text-rose-700 bg-rose-50 border border-rose-605 px-2 py-0.5 rounded-none animate-pulse">
                              REQUIRES UNLOCK
                            </span>
                          )}
                        </div>

                        <h4 className="text-slate-900 font-black text-lg uppercase tracking-tight leading-tight group-hover:text-indigo-650 transition">
                          {course.title}
                        </h4>

                        {!isLocked && (
                          <div className="space-y-3 mt-4">
                            <div className="flex justify-between text-xs font-black uppercase tracking-wider text-slate-500">
                              <span>Course Progress</span>
                              <span className="text-slate-900">{percent}%</span>
                            </div>
                            <div className="h-3 w-full bg-slate-100 rounded-none border border-slate-900 overflow-hidden">
                              <div
                                className="h-full bg-indigo-600 transition-all duration-300"
                                style={{ width: `${percent}%` }}
                              />
                            </div>

                            {/* Detailed milestones */}
                            <div className="grid grid-cols-2 gap-2 border-t border-dashed border-slate-200 pt-2.5 mt-2.5 font-mono text-[9px] text-slate-500 uppercase">
                              <div>
                                <span className="text-slate-400 block font-bold">Total Lessons:</span>
                                <span className="text-slate-800 font-bold font-mono">{totalLessons} lessons</span>
                              </div>
                              <div>
                                <span className="text-slate-400 block font-bold">Completed:</span>
                                <span className="text-emerald-600 font-bold font-mono">{completedCount} read</span>
                              </div>
                              <div className="col-span-2 mt-1">
                                <span className="text-slate-400 block font-bold">Final Assessment:</span>
                                <span className="text-indigo-600 font-bold truncate block font-mono">
                                  {enrollment.quizCompleted ? `Passed (${enrollment.quizHighScore}%) 🎉` : 'Unlock when 100% read'}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="border-t-2 border-dashed border-slate-200 mt-5 pt-3.5 flex justify-between items-center text-xs">
                        <span className="text-slate-500 font-mono text-[10px] uppercase">
                          {completedCount} OF {totalLessons} LESSONS READ
                        </span>
                        
                        <span className="text-slate-900 font-black uppercase tracking-wider group-hover:translate-x-1.5 transition flex items-center gap-1.5">
                          {isLocked ? 'Pay access fee' : 'Open learning portal'}
                          <ChevronRight size={13} strokeWidth={3} />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Tab Content 2: Earned Certificates list */}
        {activeTab === 'certificates' && (
          <div className="space-y-4">
            <div id="certificates-list"></div>
          </div>
        )}

      </div>

      {/* Certificate Viewer Modal Popup Frame */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50 backdrop-blur-md overflow-y-auto animate-fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#FAF9F6] border-2 border-slate-900 max-w-4xl w-full p-4 md:p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] rounded-none relative text-slate-900"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedCert(null);
                  setCopiedCert(false);
                }}
                className="absolute top-4 right-4 bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-50 p-2 px-3 text-xs font-mono uppercase tracking-widest rounded-none cursor-pointer duration-200 z-10 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
              >
                Close ✕
              </button>

               {/* Printable Area with High-Fidelity Elegant White styling */}
              <div 
                className="certificate text-center rounded-none relative overflow-hidden" 
                id="printable-certificate"
              >
                {/* [SKILLFORGE LOGO] */}
                <div className="flex flex-col items-center mb-4 select-none">
                  <div className="w-12 h-12 bg-[#1a472a] flex items-center justify-center text-amber-400 shadow-md">
                    <GraduationCap size={28} />
                  </div>
                  <span className="text-[10px] font-mono font-black text-slate-500 tracking-[0.2em] uppercase mt-1">
                    SKILLFORGE ACADEMY
                  </span>
                </div>

                <div className="certificate-title">
                  Certificate of Completion
                </div>
                
                <p className="text-slate-600 italic text-sm font-serif mt-6">
                  This certifies that
                </p>

                <h2 className="student-name">
                  ── {selectedCert.userName} ──
                </h2>

                <p className="text-slate-550 text-xs leading-relaxed max-w-xl mx-auto mt-4 font-serif">
                  has successfully completed the course
                </p>

                <h3 className="course-name mt-2">
                  ── {selectedCert.courseTitle.toUpperCase()} ──
                </h3>

                <p className="text-slate-650 text-sm mt-4 font-serif">
                  Final Score: <strong>{selectedCert.score}%</strong> &nbsp;|&nbsp; Date: <strong>{new Date(selectedCert.issuedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</strong>
                </p>

                {/* Bottom signatures, Seal and Verification QR */}
                <div className="certificate-footer">
                  {/* [STAMP] */}
                  <div className="flex flex-col items-center">
                    <svg width="100" height="100" viewBox="0 0 120 120">
                      {/* Outer circle */}
                      <circle cx="60" cy="60" r="55" fill="none" stroke="#1a472a" strokeWidth="3"/>
                      {/* Inner circle */}
                      <circle cx="60" cy="60" r="45" fill="none" stroke="#1a472a" strokeWidth="1.5"/>
                      {/* Star/checkmark in center */}
                      <text x="60" y="68" textAnchor="middle" fontSize="24" fill="#1a472a" fontWeight="bold">✓</text>
                      {/* Top curved text */}
                      <path id="topArc" d="M 15,60 A 45,45 0 0,1 105,60" fill="none"/>
                      <text fontSize="8" fill="#1a472a" fontWeight="bold">
                        <textPath href="#topArc" startOffset="10%">
                          SKILLFORGE ACADEMY
                        </textPath>
                      </text>
                      {/* Bottom curved text */}
                      <path id="bottomArc" d="M 15,60 A 45,45 0 0,0 105,60" fill="none"/>
                      <text fontSize="8" fill="#1a472a" fontWeight="bold">
                        <textPath href="#bottomArc" startOffset="15%">
                          CERTIFIED • 2026
                        </textPath>
                      </text>
                    </svg>
                    <p className="text-[10px] font-mono text-[#1a472a] font-bold mt-1">SkillForge Certified ✓</p>
                  </div>

                  {/* Authorized Signature */}
                  <div className="flex flex-col items-center space-y-1 pb-4">
                    <div className="h-10 flex items-end justify-center">
                      <span className="font-serif italic text-lg text-slate-800" style={{ fontFamily: "'Dancing Script', 'Brush Script MT', cursive, sans-serif" }}>
                        Helena Vance
                      </span>
                    </div>
                    <div className="w-40 border-t border-slate-400" />
                    <span className="block text-[10px] text-slate-700 font-mono uppercase tracking-widest font-semibold">
                      Authorized Signature
                    </span>
                    <span className="block text-[9px] text-slate-500 font-mono uppercase">
                      SkillForge Academy
                    </span>
                  </div>

                  {/* [QR CODE] */}
                  <div className="flex flex-col items-center">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(`https://skillforge.com/verify/${selectedCert.certificateHash}`)}`} 
                      width="80" 
                      height="80" 
                      alt="Certificate QR Code"
                    />
                    <p className="text-[9px] font-mono text-slate-500 mt-1">
                      Verify at: <span className="font-bold text-slate-700">skillforge.com/verify</span>
                    </p>
                  </div>
                </div>

                <div className="mt-8 text-center select-all">
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">
                    Certificate ID: {selectedCert.certificateHash}
                  </span>
                </div>
              </div>

              {/* Share & Download Actions */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mt-6 pt-4 border-t border-slate-800">
                <div className="flex flex-wrap gap-2">
                  {/* Share on Twitter/X Link */}
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`I earned my professional Certificate of Merit in ${selectedCert.courseTitle} from Skillforge Academy! Code Verification: ${selectedCert.certificateHash}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-sky-600 hover:bg-sky-700 text-white border-2 border-sky-800 font-black p-2.5 px-4 text-xs uppercase tracking-widest transition flex items-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
                  >
                    <Share2 size={13} />
                    Share on X
                  </a>

                  {/* Share on LinkedIn Link */}
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-indigo-700 hover:bg-indigo-800 text-white border-2 border-indigo-900 font-black p-2.5 px-4 text-xs uppercase tracking-widest transition flex items-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
                  >
                    <Share2 size={13} />
                    LinkedIN Share
                  </a>

                  {/* Copy Credential Verification Link */}
                  <button
                    type="button"
                    onClick={() => {
                      const verUrl = `https://skillforge.academy/verify/${selectedCert.certificateHash}`;
                      navigator.clipboard.writeText(verUrl);
                      setCopiedCert(true);
                      setTimeout(() => setCopiedCert(false), 2000);
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-amber-400 border-2 border-amber-500 font-black p-2.5 px-4 text-xs uppercase tracking-widest transition flex items-center gap-2 shadow-[2px_2px_0px_0px_rgba(245,158,11,0.5)] cursor-pointer"
                  >
                    {copiedCert ? <Check size={13} className="text-emerald-450" /> : <Copy size={13} />}
                    {copiedCert ? 'Copied Verification Link!' : 'Copy Verification URL'}
                  </button>
                </div>

                {/* Printable Frame Trigger Action */}
                <button
                  onClick={handlePrintCertificate}
                  className="bg-amber-500 border-2 border-amber-600 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-slate-950 hover:bg-amber-400 font-black px-6 py-3 rounded-none text-xs uppercase tracking-widest transition duration-200 cursor-pointer flex items-center justify-center gap-2"
                  id="print-cert-btn"
                >
                  <Printer size={14} className="stroke-[3]" />
                  Print / Save PDF
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
