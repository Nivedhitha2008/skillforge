/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  BookOpen,
  Search,
  Filter,
  UserCheck,
  ChevronRight,
  Sparkles,
  Play,
  Lock,
  ArrowRight,
  Award,
  ShieldAlert,
  HelpCircle,
  Clock,
  Layers,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { Course, Enrollment, User, Module } from './types';
import {
  initLocalStorage,
  getCourses,
  saveCourses,
  getEnrollments,
  getCurrentUser,
  setCurrentUser,
  registerUser,
  loginUser,
  enrollInCourse,
  completeEnrollmentPayment,
  resetDatabaseSystem
} from './db';
import { formatDuration, getCourseDuration, isCourseLoading, isModuleLoading, isPartLoading, cleanPartTitle } from './mockData';

// Import our modular screen components
import Navbar from './components/Navbar';
import CourseView from './components/CourseView';
import QuizView from './components/QuizView';
import PaymentView from './components/PaymentView';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';
import AuthView from './components/AuthView';
import ModuleTestView from './components/ModuleTestView';

export default function App() {
  const [currentUser, setLocalUser] = useState<User | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const triggerRefresh = () => setRefreshKey(prev => prev + 1);
  
  // App views: 'listings' | 'course-details' | 'quiz' | 'student-dash' | 'admin-dash' | 'payment' | 'module-test'
  const [activeView, setActiveView] = useState<'listings' | 'course-details' | 'quiz' | 'student-dash' | 'admin-dash' | 'payment' | 'module-test'>('listings');
  const [activeTestModule, setActiveTestModule] = useState<Module | null>(null);
  
  // Selected course details state
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  // Filter and Directory search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  // Registration/Auth panel state
  const [isRegistering, setIsRegistering] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authRole, setAuthRole] = useState<'student' | 'admin'>('student');
  const [authError, setAuthError] = useState('');

  // Hydrate local records on startup and run background duration preloader once
  useEffect(() => {
    initLocalStorage();
    const stored = getCurrentUser();
    if (stored) {
      setLocalUser(stored);
      // Auto routing based on roles
      if (stored.role === 'admin') {
        setActiveView('admin-dash');
      } else {
        setActiveView('listings');
      }
    }
  }, []);

  // Sync session user
  const handleSetUser = (user: User | null) => {
    setLocalUser(user);
    setCurrentUser(user);
    if (user) {
      if (user.role === 'admin') {
        setActiveView('admin-dash');
      } else {
        setActiveView('listings');
      }
    } else {
      setActiveView('listings');
      setSelectedCourseId(null);
    }
  };

  // Auth Functions
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (isRegistering) {
      if (!authName.trim() || !authEmail.trim() || !authPassword.trim()) {
        setAuthError('Please fill out all credentials');
        return;
      }
      const user = registerUser(authName, authEmail, authRole, authPassword);
      if (user) {
        handleSetUser(user);
        resetAuthForm();
      } else {
        setAuthError('Account email is already registered.');
      }
    } else {
      if (!authEmail.trim() || !authPassword.trim()) {
        setAuthError('Please fill in both email and password');
        return;
      }
      const res = loginUser(authEmail, authPassword);
      if (res.user) {
        handleSetUser(res.user);
        resetAuthForm();
      } else {
        setAuthError('Invalid credentials. Check your email or password (default is "password").');
      }
    }
  };

  const resetAuthForm = () => {
    setAuthEmail('');
    setAuthName('');
    setAuthPassword('');
    setAuthError('');
  };

  const handleLogout = () => {
    handleSetUser(null);
  };

  // Directory enrollment check & start actions
  const handleEnrollClick = (courseId: string) => {
    if (!currentUser) {
      alert('Please register or log in first to enroll in and access classes.');
      return;
    }
    const courses = getCourses();
    const target = courses.find(c => c.id === courseId);
    if (!target) return;

    enrollInCourse(currentUser.id, courseId, target.isPremium);
    triggerRefresh();
    alert(`Successfully enrolled in ${target.title}!`);
    setActiveView('course-details');
    setSelectedCourseId(courseId);
  };

  const handleQuizFinished = (scorePercentage: number, passed: boolean) => {
    // Return to dashboard metrics list
    setActiveView('student-dash');
  };

  const handlePaymentSuccess = () => {
    if (currentUser && selectedCourseId) {
      completeEnrollmentPayment(currentUser.id, selectedCourseId);
      triggerRefresh();
      setActiveView('course-details');
    }
  };

  // Filtering Logic
  const allCoursesList = getCourses();
  const categoriesList = ['All', 'Software Engineering', 'Data Science & AI', 'Visual & UI Design', 'Information Security', 'UniAthena Short Courses'];

  const filteredCourses = allCoursesList.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        c.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        c.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = selectedCategory === 'All' || c.category === selectedCategory;
    const matchLevel = selectedLevel === 'All' || c.level === selectedLevel;
    return matchSearch && matchCategory && matchLevel;
  });

  // Current session stats
  const activeCourse = selectedCourseId ? allCoursesList.find(c => c.id === selectedCourseId) : null;
  const userEnrollments = currentUser ? getEnrollments().filter(e => e.userId === currentUser.id) : [];
  const currentEnrollment = activeCourse ? userEnrollments.find(e => e.courseId === activeCourse.id) : undefined;

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between select-none">
      
      {/* Top Navbar Component */}
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          setSelectedCourseId(null);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-grow py-8 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        
        {/* If user is NOT authenticated, display custom premium sign-in dashboard panel */}
        {!currentUser ? (
          <AuthView onSuccess={handleSetUser} />
        ) : (
          /* Logical views when Logged In */
          <AnimatePresence mode="wait">
            
            {/* View 1: Active Listings Course Catalog Directory */}
            {activeView === 'listings' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
                id="view-listings-frame"
              >
                {/* Search Bar / Filtering Grid row */}
                <div className="bg-white rounded-none border-2 border-slate-900 p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="SEARCH CURRICULUM..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border-2 border-slate-900 rounded-none focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-slate-50 text-xs font-black uppercase tracking-widest text-slate-800"
                      id="search-course-input"
                    />
                    <Search className="absolute left-3.5 top-3.5 text-slate-500" size={14} />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {/* Category selectors */}
                    <div className="flex flex-wrap items-center gap-1 border-2 border-slate-900 bg-slate-50 p-1 text-[10px] font-black uppercase tracking-wider rounded-none">
                      {['All', 'Software Engineering', 'Data Science & AI', 'Visual & UI Design', 'Information Security'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 rounded-none transition cursor-pointer ${
                            selectedCategory === cat 
                              ? 'bg-indigo-600 text-white border border-slate-900 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]' 
                              : 'text-slate-500 hover:text-slate-900'
                          }`}
                          id={`cat-${cat.replace(/\s+/g, '-')}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Level selectors */}
                    <select
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="border-2 border-slate-900 rounded-none p-2.5 text-xs font-black bg-white text-slate-800 uppercase tracking-widest"
                      id="filter-level"
                    >
                      <option value="All">All Levels</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                {/* Grid of Catalogs */}
                {filteredCourses.length === 0 ? (
                  <div className="text-center py-20 bg-white border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
                    <BookOpen size={48} className="mx-auto text-slate-400" />
                    <h4 className="font-black text-slate-900 text-lg uppercase tracking-wider">No matching blueprints found</h4>
                    <p className="text-xs text-slate-500 font-mono">REVISE YOUR FILTERS OR ENTER A DIFFERENT SEARCH KEYWORD.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((c) => {
                      const isEnrolled = userEnrollments.some(e => e.courseId === c.id);
                      return (
                        <div
                          key={c.id}
                          className="bg-white rounded-none border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] group overflow-hidden hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] transition-all duration-200 flex flex-col justify-between h-full"
                          id={`course-card-${c.id}`}
                        >
                          <div>
                            {/* Imagery */}
                            <div className="h-44 relative overflow-hidden border-b-2 border-slate-950">
                              <img
                                src={c.imageUrl}
                                alt={c.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-3.5 right-3.5 flex flex-col items-end gap-1.5">
                                <span className="text-[10px] font-black italic tracking-widest text-white bg-emerald-600 border-2 border-slate-900 px-2.5 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                  FREE CLASS
                                </span>
                              </div>
                            </div>

                            {/* Descriptions */}
                            <div className="p-5 space-y-3">
                              <span className="text-[9px] uppercase tracking-widest font-black bg-indigo-50 border border-slate-900 text-indigo-700 px-2.5 py-1 rounded-none inline-block">
                                {c.category}
                              </span>

                              <h4 className="font-black text-slate-900 text-xl tracking-tight uppercase leading-tight group-hover:text-indigo-650 transition">
                                {c.title}
                              </h4>

                              <p className="text-xs text-slate-500 line-clamp-2 italic font-medium leading-relaxed">
                                {c.subtitle}
                              </p>

                              <div className="flex items-center justify-between text-[10px] font-black text-slate-400 pt-3 border-t-2 border-dashed border-slate-200">
                                <span className="font-mono flex items-center gap-1.5">
                                  DURATION:{" "}
                                  <span className="duration-label">
                                    {formatDuration(getCourseDuration(c))}
                                  </span>
                                </span>
                                <span className="bg-slate-100 text-slate-700 font-mono px-2 py-0.5 border border-slate-200">★ {c.rating.toFixed(1)}</span>
                                <span className="text-indigo-600 underline underline-offset-1 uppercase">{c.level}</span>
                              </div>
                            </div>
                          </div>

                          {/* CTA Row */}
                          <div className="p-5 pt-0">
                            <button
                              onClick={() => {
                                setSelectedCourseId(c.id);
                                setActiveView('course-details');
                              }}
                              className="w-full text-center bg-slate-900 hover:bg-indigo-600 text-white font-black p-3.5 border-2 border-slate-900 rounded-none text-xs uppercase tracking-widest transition duration-200 cursor-pointer flex justify-center items-center gap-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5"
                              id={`detail-c-btn-${c.id}`}
                            >
                              {isEnrolled ? (
                                <>
                                  ENTER LEARNING PORTAL
                                  <ChevronRight size={14} />
                                </>
                              ) : (
                                <>
                                  ENROLL & ACCESS
                                  <ChevronRight size={14} />
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* View 2: Detailed Course Portal */}
            {activeView === 'course-details' && activeCourse && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                id="view-course-details-frame"
              >
                <CourseView
                  course={activeCourse}
                  enrollment={currentEnrollment}
                  currentUser={currentUser}
                  onBack={() => {
                    setActiveView('listings');
                    setSelectedCourseId(null);
                  }}
                  onEnroll={() => {
                    if (!currentUser) {
                      alert('Please register or log in first to enroll in and access classes.');
                      return;
                    }
                    enrollInCourse(currentUser.id, activeCourse.id, activeCourse.isPremium);
                    triggerRefresh();
                  }}
                  onStartQuiz={() => {
                    setActiveView('quiz');
                  }}
                  onTriggerPayment={() => {
                    setActiveView('payment');
                  }}
                  onEnrollmentUpdate={triggerRefresh}
                  onStartModuleTest={(module) => {
                    setActiveTestModule(module);
                    setActiveView('module-test');
                  }}
                />
              </motion.div>
            )}

            {/* View 7: Module Competency Examination Screen */}
            {activeView === 'module-test' && activeCourse && activeTestModule && currentUser && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                id="view-module-test-frame"
              >
                <ModuleTestView
                  course={activeCourse}
                  module={activeTestModule}
                  currentUser={currentUser}
                  onClose={() => {
                    setActiveView('course-details');
                    setActiveTestModule(null);
                  }}
                  onNextModule={(nextMod) => {
                    setActiveTestModule(nextMod);
                  }}
                  onEnrollmentUpdate={triggerRefresh}
                />
              </motion.div>
            )}

            {/* View 3: Active 30 minutes 20 MCQ Test Maker */}
            {activeView === 'quiz' && activeCourse && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                id="view-exam-viewframe"
              >
                <QuizView
                  course={activeCourse}
                  currentUser={currentUser}
                  onComplete={handleQuizFinished}
                  onClose={() => {
                    setActiveView('course-details');
                  }}
                />
              </motion.div>
            )}

            {/* View 4: Student Dashboard Portal */}
            {activeView === 'student-dash' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                id="view-student-dashframe"
              >
                <StudentDashboard
                  currentUser={currentUser}
                  onSelectCourse={(cId) => {
                    setSelectedCourseId(cId);
                    setActiveView('course-details');
                  }}
                  onNavigateToListings={() => {
                    setActiveView('listings');
                    setSelectedCourseId(null);
                  }}
                  onUpdateUser={handleSetUser}
                />
              </motion.div>
            )}

            {/* View 5: Admin Panel Systems Controller */}
            {activeView === 'admin-dash' && currentUser?.role === 'admin' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                id="view-admin-dashframe"
              >
                <AdminDashboard currentUser={currentUser} />
              </motion.div>
            )}

            {/* View 6: Checkout PG Simulator Payment Form */}
            {activeView === 'payment' && activeCourse && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                id="view-checkout-frame"
              >
                <PaymentView
                  course={activeCourse}
                  onPaymentSuccess={handlePaymentSuccess}
                  onCancel={() => {
                    setActiveView('course-details');
                  }}
                />
              </motion.div>
            )}

          </AnimatePresence>
        )}

      </main>

      {/* Aesthetic humbler footer */}
      <footer className="bg-slate-900 text-slate-500 py-10 mt-12 border-t border-slate-800 text-center text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-2 select-none">
            <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center text-white font-bold text-[11px]">
              S
            </div>
            <span className="font-bold text-white text-sm tracking-wide">Skillforge LMS</span>
          </div>
          <p className="text-slate-400 max-w-md mx-auto">
            A comprehensive, modular Learning Management System matching future skills with certification pipelines.
          </p>
          <div className="text-[10px] text-slate-500 border-t border-slate-850 pt-4">
            Skillforge Academy Corp • © 2026 • Designed for high-relevance tech portfolios.
          </div>
        </div>
      </footer>

    </div>
  );
}
