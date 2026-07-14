/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PlusCircle, Edit, Trash2, Users, FileText, Settings, Sparkles, CheckCircle2, ChevronRight, GraduationCap, Save, X } from 'lucide-react';
import { Course, Lesson, Module, Question, Quiz as QuizType, User } from '../types';
import { getCourses, saveCourses, getUsers, getCertificates } from '../db';
import { formatDuration, getCourseDuration } from '../mockData';

interface AdminDashboardProps {
  currentUser: User | null;
}

export default function AdminDashboard({ currentUser }: AdminDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'courses' | 'users'>('courses');
  
  // Loading dynamic datasets
  const [courses, setCourses] = useState<Course[]>(() => getCourses());
  const [users] = useState<User[]>(() => getUsers());
  const [certificates] = useState(() => getCertificates());

  // Editing state structures
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [activeModuleEditIdx, setActiveModuleEditIdx] = useState<number | null>(null);
  const [editingQuizzingCourseId, setEditingQuizzingCourseId] = useState<string | null>(null);

  // Form Fields for new/edit course
  const [courseTitle, setCourseTitle] = useState('');
  const [courseSubtitle, setCourseSubtitle] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [courseCategory, setCourseCategory] = useState('');
  const [courseLevel, setCourseLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [courseDuration, setCourseDuration] = useState('10 hr');
  const [coursePremium, setCoursePremium] = useState(false);
  const [coursePrice, setCoursePrice] = useState(0);
  const [courseImg, setCourseImg] = useState('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80');

  // Launch course creation mode
  const handleOpenCreate = () => {
    setIsCreatingNew(true);
    setEditingCourse(null);
    setCourseTitle('');
    setCourseSubtitle('');
    setCourseDescription('');
    setCourseCategory('Software Engineering');
    setCourseLevel('Beginner');
    setCourseDuration('12 hr');
    setCoursePremium(false);
    setCoursePrice(0);
    setCourseImg('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80');
  };

  // Launch course edit mode
  const handleOpenEdit = (c: Course) => {
    setEditingCourse(c);
    setIsCreatingNew(false);
    setCourseTitle(c.title);
    setCourseSubtitle(c.subtitle);
    setCourseDescription(c.description);
    setCourseCategory(c.category);
    setCourseLevel(c.level);
    setCourseDuration(c.duration);
    setCoursePremium(c.isPremium);
    setCoursePrice(c.price);
    setCourseImg(c.imageUrl);
  };

  const handleDeleteCourse = (courseId: string) => {
    if (window.confirm("Are you sure you want to permanently delete this course? This action cannot be reversed.")) {
      const updated = courses.filter(c => c.id !== courseId);
      setCourses(updated);
      saveCourses(updated);
    }
  };

  // Save Meta Changes
  const handleSaveCourseMeta = (e: React.FormEvent) => {
    e.preventDefault();

    if (isCreatingNew) {
      // Create course with a default module & 20 simulated quiz questions to guarantee 20 MCQ validation
      const freshQuestions: Question[] = Array.from({ length: 20 }, (_, i) => ({
        id: `q-fresh-${Date.now()}-${i}`,
        text: `Test Question #${i + 1}: What is the core definition of optimized system architecture?`,
        options: [
          'Minimizing operational latency and modular decoupling',
          'Declaring variables values globally inside body loops',
          'Duplicating static configuration files across repositories',
          'Re-rendering whole page divisions on every scroll'
        ],
        correctOptionIndex: 0
      }));

      const initialLessons: Lesson[] = [
        {
          id: `less-${Date.now()}`,
          title: 'Lesson 1.1: Core Overview Lecture',
          type: 'article',
          duration: '10 min',
          durationSeconds: 600,
          content: 'Welcome to this initial study outline! Revisit this reading panel to align with module assessments.'
        }
      ];

      const newCourse: Course = {
        id: `course-${Date.now()}`,
        title: courseTitle,
        subtitle: courseSubtitle,
        description: courseDescription,
        category: courseCategory,
        level: courseLevel,
        duration: '10 min',
        rating: 4.5,
        enrollmentCount: 0,
        imageUrl: courseImg,
        isPremium: coursePremium,
        price: coursePremium ? coursePrice : 0,
        lessons: initialLessons,
        quiz: {
          id: `quiz-${Date.now()}`,
          title: `${courseTitle} Comprehensive Assessment`,
          durationMinutes: 30,
          passingPercentage: 65,
          questions: freshQuestions
        }
      };

      const finalDurationSeconds = getCourseDuration(newCourse);
      newCourse.totalDuration = finalDurationSeconds;
      newCourse.duration = formatDuration(finalDurationSeconds);

      const updated = [...courses, newCourse];
      setCourses(updated);
      saveCourses(updated);
      setIsCreatingNew(false);
    } else if (editingCourse) {
      const updated = courses.map(c => {
        if (c.id === editingCourse.id) {
          const updatedCourse = {
            ...c,
            title: courseTitle,
            subtitle: courseSubtitle,
            description: courseDescription,
            category: courseCategory,
            level: courseLevel,
            imageUrl: courseImg,
            isPremium: coursePremium,
            price: coursePremium ? coursePrice : 0
          };
          const finalDurationSeconds = getCourseDuration(updatedCourse);
          updatedCourse.totalDuration = finalDurationSeconds;
          updatedCourse.duration = formatDuration(finalDurationSeconds);
          return updatedCourse;
        }
        return c;
      });

      setCourses(updated);
      saveCourses(updated);
      setEditingCourse(null);
    }
  };

  // Quizzing Questions Manager
  const currentQuizCourse = courses.find(c => c.id === editingQuizzingCourseId);
  const [focusedQuestionIdx, setFocusedQuestionIdx] = useState(0);
  const [quizText, setQuizText] = useState('');
  const [opt0, setOpt0] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [correctIdxOpt, setCorrectIdxOpt] = useState(0);

  const handleOpenQuestionsManager = (courseId: string) => {
    const target = courses.find(c => c.id === courseId);
    if (target) {
      setEditingQuizzingCourseId(courseId);
      setFocusedQuestionIdx(0);
      loadQuestionIntoFields(target.quiz.questions[0]);
    }
  };

  const loadQuestionIntoFields = (q: Question) => {
    if (q) {
      setQuizText(q.text);
      setOpt0(q.options[0] || '');
      setOpt1(q.options[1] || '');
      setOpt2(q.options[2] || '');
      setOpt3(q.options[3] || '');
      setCorrectIdxOpt(q.correctOptionIndex);
    }
  };

  const handleSaveActiveQuestion = () => {
    if (!editingQuizzingCourseId || !currentQuizCourse) return;

    const questionsCopy = [...currentQuizCourse.quiz.questions];
    questionsCopy[focusedQuestionIdx] = {
      ...questionsCopy[focusedQuestionIdx],
      text: quizText,
      options: [opt0, opt1, opt2, opt3],
      correctOptionIndex: correctIdxOpt
    };

    const updatedCourses = courses.map(c => {
      if (c.id === editingQuizzingCourseId) {
        return {
          ...c,
          quiz: {
            ...c.quiz,
            questions: questionsCopy
          }
        };
      }
      return c;
    });

    setCourses(updatedCourses);
    saveCourses(updatedCourses);
    alert(`Successfully saved updates to MCQ Question #${focusedQuestionIdx + 1}!`);
  };

  return (
    <div className="space-y-8 font-sans p-1">
      
      {/* Admin Title Block */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <span className="text-[10px] uppercase font-black tracking-widest text-[#FFF] bg-indigo-600 border border-slate-900 px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-none inline-block mb-3">
            Skillforge Administrative Console
          </span>
          <h2 className="text-3xl font-extrabold uppercase text-slate-950 tracking-tight">
            Skillforge Control Center
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Define learning modules, manage student listing accounts, and verify final test MCQ questions on-the-fly.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setActiveSubTab('courses')}
            className={`px-4.5 py-2.5 rounded-none text-xs font-black uppercase tracking-widest transition duration-200 cursor-pointer border-2 border-slate-900 ${
              activeSubTab === 'courses' ? 'bg-indigo-600 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-white hover:bg-slate-55 text-slate-800 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
            }`}
          >
            Manage Courses
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('users')}
            className={`px-4.5 py-2.5 rounded-none text-xs font-black uppercase tracking-widest transition duration-200 cursor-pointer border-2 border-slate-900 ${
              activeSubTab === 'users' ? 'bg-indigo-600 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-white hover:bg-slate-55 text-slate-800 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
            }`}
          >
            Student Database
          </button>
        </div>
      </div>

      {activeSubTab === 'courses' ? (
        <div className="space-y-6">
          
          <div className="bg-white rounded-none border-4 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
                System curriculum directory
              </h3>
              
              <button
                type="button"
                onClick={handleOpenCreate}
                className="bg-slate-900 hover:bg-[#000] border-2 border-slate-900 text-white text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-none transition flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                id="create-new-course-btn"
              >
                <PlusCircle size={14} strokeWidth={3} />
                Create New Course
              </button>
            </div>

            {/* Courses Management Table Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map(c => (
                <div
                  key={c.id}
                  className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] transition-all flex flex-col justify-between"
                  id={`course-row-${c.id}`}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] uppercase tracking-widest font-black bg-slate-150 border border-slate-300 text-slate-600 px-2 py-0.5 rounded-none">
                        {c.category}
                      </span>
                      {c.isPremium ? (
                        <span className="text-[9px] font-black uppercase tracking-wider text-rose-600 bg-rose-50 border border-rose-300 px-2 py-0.5 rounded-none">
                          Premium: ${c.price}
                        </span>
                      ) : (
                        <span className="text-[9px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-300 px-2 py-0.5 rounded-none">
                          Free Course
                        </span>
                      )}
                    </div>
                    <h4 className="font-extrabold text-slate-950 text-base uppercase tracking-tight leading-snug">{c.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2">{c.subtitle}</p>
                  </div>

                  <div className="border-t-2 border-dashed border-slate-200 mt-5 pt-4 flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => handleOpenQuestionsManager(c.id)}
                      className="border-2 border-slate-900 bg-white hover:bg-slate-50 text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-none text-indigo-700 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition duration-200 cursor-pointer flex items-center gap-1"
                      id={`manage-q-btn-${c.id}`}
                    >
                      Quiz MCQs
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(c)}
                      className="border-2 border-slate-900 bg-white hover:bg-slate-50 text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-none text-slate-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition duration-200 cursor-pointer flex items-center gap-1"
                      id={`edit-c-btn-${c.id}`}
                    >
                      <Edit size={11} strokeWidth={2.5} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCourse(c.id)}
                      className="border-2 border-slate-900 bg-rose-50 hover:bg-rose-100 text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-none text-rose-600 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition duration-200 cursor-pointer flex items-center gap-1"
                      id={`del-c-btn-${c.id}`}
                    >
                      <Trash2 size={11} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Users List Tab */
        <div className="bg-white rounded-none border-4 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] p-6 md:p-8">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 border-b-2 border-slate-900 pb-3">
            Registered Active Skillforge Accounts
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border-2 border-slate-905">
              <thead>
                <tr className="border-b-2 border-slate-900 text-[10px] font-black text-slate-900 uppercase tracking-widest bg-slate-100">
                  <th className="p-4 border-r border-slate-300">Student Profile</th>
                  <th className="p-4 border-r border-slate-300">Email Address</th>
                  <th className="p-4 border-r border-slate-300">User Authority</th>
                  <th className="p-4 border-r border-slate-300">Enrolled modules</th>
                  <th className="p-4 text-right">Date Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y border-t border-slate-300 text-sm">
                {users.map((item) => {
                  const studentCerts = certificates.filter(ce => ce.userId === item.id).length;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50 transition">
                      <td className="p-4 font-black text-slate-900 flex items-center gap-2.5 border-r border-slate-200">
                        <div className="w-8 h-8 rounded-none border-2 border-slate-900 bg-slate-900 text-white flex items-center justify-center font-black text-xs">
                          {item.name ? item.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div>
                          <span>{item.name}</span>
                          {studentCerts > 0 && (
                            <span className="block text-[10px] text-amber-700 font-extrabold uppercase">
                              ★ {studentCerts} Cert(s) Issued
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 font-mono text-xs text-slate-800 border-r border-slate-200">{item.email}</td>
                      <td className="p-4 border-r border-slate-200">
                        <span className={`px-2.5 py-1 rounded-none border border-slate-900 text-[9px] font-black uppercase ${
                          item.role === 'admin' 
                            ? 'bg-rose-100 text-rose-800' 
                            : 'bg-slate-100 text-slate-800'
                        }`}>
                          {item.role}
                        </span>
                      </td>
                      <td className="p-4 text-xs font-black text-slate-700 uppercase border-r border-slate-200">
                        {item.role === 'student' ? 'Active paths' : 'Administrator'}
                      </td>
                      <td className="p-4 text-right font-black text-xs text-slate-500 font-mono">
                        {new Date(item.joinedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Course Creator/Editor Modal */}
      <AnimatePresence>
        {(isCreatingNew || editingCourse) && (
          <div className="fixed inset-0 bg-slate-950/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-none border-4 border-slate-900 max-w-2xl w-full p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative"
            >
              <button
                type="button"
                onClick={() => {
                  setIsCreatingNew(false);
                  setEditingCourse(null);
                }}
                className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 border border-slate-900 px-3 py-1 text-slate-800 transition font-black text-xs uppercase"
              >
                ✕ Close
              </button>

              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic mb-6 border-b border-slate-400 pb-3">
                {isCreatingNew ? 'Create New Course Curriculum' : 'Edit Course Information'}
              </h3>

              <form onSubmit={handleSaveCourseMeta} className="space-y-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                    Course Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Master React Native and Redux"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    className="w-full border-2 border-slate-900 rounded-none p-3 text-sm focus:outline-none focus:bg-indigo-50/20 transition-all font-medium"
                    id="edit-title"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                    Class Catchphrase / Tagline
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Create cross-platform systems with high reactivity"
                    value={courseSubtitle}
                    onChange={(e) => setCourseSubtitle(e.target.value)}
                    className="w-full border-2 border-slate-900 rounded-none p-3 text-sm focus:outline-none focus:bg-indigo-50/20 transition-all font-medium"
                    id="edit-subtitle"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                    Course Description
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Explain the student outcomes and modules..."
                    value={courseDescription}
                    onChange={(e) => setCourseDescription(e.target.value)}
                    className="w-full border-2 border-slate-900 rounded-none p-3 text-sm focus:outline-none focus:bg-indigo-50/20 transition-all font-medium outline-none resize-none"
                    id="edit-desc"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                      Subject Directory
                    </label>
                    <select
                      value={courseCategory}
                      onChange={(e) => setCourseCategory(e.target.value)}
                      className="w-full border-2 border-slate-900 rounded-none p-3 text-sm font-bold bg-white focus:outline-none focus:bg-indigo-50/20"
                      id="edit-category"
                    >
                      <option value="Software Engineering">Software Engineering</option>
                      <option value="Data Science & AI">Data Science & AI</option>
                      <option value="Visual & UI Design">Visual & UI Design</option>
                      <option value="Information Security">Information Security</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                      Study Level
                    </label>
                    <select
                      value={courseLevel}
                      onChange={(e) => setCourseLevel(e.target.value as any)}
                      className="w-full border-2 border-slate-900 rounded-none p-3 text-sm font-bold bg-white focus:outline-none focus:bg-indigo-50/20"
                      id="edit-level"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t-2 border-dashed border-slate-200 pt-4">
                  <div className="flex items-center gap-2 pt-4">
                    <input
                      type="checkbox"
                      id="edit-ispremium"
                      checked={coursePremium}
                      onChange={(e) => setCoursePremium(e.target.checked)}
                      className="w-5 h-5 accent-indigo-600 border-2 border-slate-900 cursor-pointer"
                    />
                    <label htmlFor="edit-ispremium" className="text-xs font-black uppercase tracking-wider text-slate-900 cursor-pointer select-none">
                      Requires Paid Checkout Fee
                    </label>
                  </div>

                  {coursePremium && (
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                        Access Price ($)
                      </label>
                      <input
                        type="number"
                        min={1}
                        required
                        value={coursePrice}
                        onChange={(e) => setCoursePrice(Number(e.target.value))}
                        className="w-full border-2 border-slate-900 rounded-none p-3 text-sm font-black text-rose-600 focus:outline-none focus:bg-indigo-50/20"
                        id="edit-price"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t-2 border-slate-900 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCreatingNew(false);
                      setEditingCourse(null);
                    }}
                    className="border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-800 text-xs font-black uppercase tracking-widest px-5 py-3 rounded-none transition duration-150 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 border-2 border-slate-900 hover:bg-slate-905 text-white text-xs font-black uppercase tracking-widest px-6 py-3 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex items-center gap-1.5 transition-all"
                    id="save-c-submit-btn"
                  >
                    <Save size={13} strokeWidth={2.5} />
                    Commit Course
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quiz Questions Manager (20 MCQ Comprehensive editor) */}
      <AnimatePresence>
        {editingQuizzingCourseId && currentQuizCourse && (
          <div className="fixed inset-0 bg-slate-950/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-none border-4 border-slate-900 max-w-4xl w-full p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative flex flex-col max-h-[90vh]"
            >
              <button
                type="button"
                onClick={() => setEditingQuizzingCourseId(null)}
                className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 px-3.5 py-1.5 rounded-none font-black cursor-pointer text-xs uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition duration-150"
              >
                Close ✕
              </button>

              <div className="mb-4 border-b-2 border-slate-200 pb-3">
                <span className="text-[10px] font-black text-[#FFF] bg-indigo-600 border border-slate-900 px-2 py-0.5 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] rounded-none uppercase tracking-widest inline-block">
                  Skillforge Quiz Assessment Editor
                </span>
                <h3 className="text-lg font-black text-slate-950 mt-2 uppercase tracking-tight">
                  Editing: {currentQuizCourse.title}
                </h3>
                <p className="text-xs text-slate-550 mt-0.5">
                  Update questions to fit course evaluation. Skillforge requires exactly 20 multiple choice questions to successfully preserve standard grading algorithms.
                </p>
              </div>

              {/* Grid layout of editor */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden flex-1 py-2">
                
                {/* Left question maps jumper */}
                <div className="lg:col-span-3 border-r-2 border-slate-900 pr-4 overflow-y-auto space-y-2 max-h-[450px]">
                  <span className="block text-[9px] uppercase font-black text-slate-600 tracking-wider mb-2">
                    Question map ({currentQuizCourse.quiz.questions.length})
                  </span>
                  
                  {currentQuizCourse.quiz.questions.map((q, idx) => (
                    <button
                      key={q.id}
                      onClick={() => {
                        setFocusedQuestionIdx(idx);
                        loadQuestionIntoFields(currentQuizCourse.quiz.questions[idx]);
                      }}
                      className={`w-full text-left p-2 rounded-none transition duration-150 cursor-pointer flex items-center gap-2 border ${
                        focusedQuestionIdx === idx 
                          ? 'bg-indigo-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-black uppercase tracking-wide' 
                          : 'hover:bg-slate-50 text-slate-800 border-slate-300 font-bold'
                      }`}
                      id={`adm-q-btn-${idx}`}
                    >
                      <span className={`w-5 h-5 rounded-none text-[10px] flex items-center justify-center font-black ${
                        focusedQuestionIdx === idx ? 'bg-slate-900 text-white border border-white' : 'bg-slate-200 text-slate-800 border border-slate-900'
                      }`}>
                        {idx + 1}
                      </span>
                      <span className="truncate flex-1">{q.text}</span>
                    </button>
                  ))}
                </div>

                {/* Right focused question attributes modifier */}
                <div className="lg:col-span-9 space-y-4 overflow-y-auto px-1 max-h-[450px]">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-800 mb-1.5">
                      Question #{focusedQuestionIdx + 1} Prompt Text
                    </label>
                    <textarea
                      rows={2}
                      value={quizText}
                      onChange={(e) => setQuizText(e.target.value)}
                      className="w-full border-2 border-slate-900 rounded-none p-3 text-xs md:text-sm focus:outline-none focus:bg-indigo-50/20 transition outline-none resize-none font-bold placeholder-slate-400"
                      id="adm-q-text"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-black uppercase tracking-widest text-slate-800 mb-1.5">
                      Multiple Choice Options
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">Option A</span>
                        <input
                          type="text"
                          required
                          value={opt0}
                          onChange={(e) => setOpt0(e.target.value)}
                          className="w-full border-2 border-slate-900 rounded-none p-2.5 text-xs font-bold focus:outline-none focus:bg-indigo-50/20"
                          id="adm-opt-0"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">Option B</span>
                        <input
                          type="text"
                          required
                          value={opt1}
                          onChange={(e) => setOpt1(e.target.value)}
                          className="w-full border-2 border-slate-900 rounded-none p-2.5 text-xs font-bold focus:outline-none focus:bg-indigo-50/20"
                          id="adm-opt-1"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">Option C</span>
                        <input
                          type="text"
                          required
                          value={opt2}
                          onChange={(e) => setOpt2(e.target.value)}
                          className="w-full border-2 border-slate-900 rounded-none p-2.5 text-xs font-bold focus:outline-none focus:bg-indigo-50/20"
                          id="adm-opt-2"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">Option D</span>
                        <input
                          type="text"
                          required
                          value={opt3}
                          onChange={(e) => setOpt3(e.target.value)}
                          className="w-full border-2 border-slate-900 rounded-none p-2.5 text-xs font-bold focus:outline-none focus:bg-indigo-50/20"
                          id="adm-opt-3"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-800 mb-1.5">
                      Correct Choice Index Selector
                    </label>
                    <select
                      value={correctIdxOpt}
                      onChange={(e) => setCorrectIdxOpt(Number(e.target.value))}
                      className="border-2 border-slate-900 rounded-none p-2.5 text-xs font-black bg-white focus:outline-none"
                      id="adm-q-correct"
                    >
                      <option value={0}>Option A</option>
                      <option value={1}>Option B</option>
                      <option value={2}>Option C</option>
                      <option value={3}>Option D</option>
                    </select>
                  </div>

                  <div className="pt-3.5 border-t-2 border-slate-200 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveActiveQuestion}
                      className="bg-indigo-600 hover:bg-[#000] border-2 border-slate-900 text-white text-xs font-black uppercase tracking-widest px-6 py-3 rounded-none transition duration-150 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex items-center gap-1.5"
                      id="save-q-btn"
                    >
                      ✓ Save Question #{focusedQuestionIdx + 1}
                    </button>
                  </div>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
