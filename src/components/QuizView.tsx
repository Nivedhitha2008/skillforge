/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, AlertTriangle, CheckCircle, XCircle, Award, ChevronLeft, ChevronRight, Bookmark, ArrowRight } from 'lucide-react';
import { Course, Quiz, Question, User, Certificate } from '../types';
import { issueCertificate, completeCourseQuiz } from '../db';
import { toSentenceCase } from '../utils/testGenerator';
import { saveCertificateToDashboard, generateAndDownloadCertificate } from '../utils/certificateHelper';

interface QuizViewProps {
  course: Course;
  currentUser: User | null;
  onComplete: (scorePercentage: number, passed: boolean) => void;
  onClose: () => void;
}

export default function QuizView({ course, currentUser, onComplete, onClose }: QuizViewProps) {
  const quiz = course.quiz;
  const totalQuestions = quiz.questions.length; // usually 20
  const minCorrectRequired = Math.ceil((quiz.passingPercentage / 100) * totalQuestions);
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(quiz.durationMinutes * 60); // 30 minutes in seconds
  const [submissionResult, setSubmissionResult] = useState<{
    submitted: boolean;
    correctCount: number;
    percentage: number;
    passed: boolean;
    issuedCertificate?: Certificate;
  } | null>(null);

  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Set up 30-minute countdown timer
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Time expired! Auto submit
          if (timerRef.current) clearInterval(timerRef.current);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const toggleFlag = (idx: number) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  // Run scoring and complete
  const handleAutoSubmit = () => {
    submitEvaluation();
  };

  const handleSubmitClick = () => {
    setShowSubmitConfirm(true);
  };

  const submitEvaluation = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    let correctCount = 0;
    quiz.questions.forEach((q) => {
      const selected = selectedOptions[q.id];
      if (selected !== undefined && selected === q.correctOptionIndex) {
        correctCount++;
      }
    });

    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const passed = percentage >= quiz.passingPercentage; // 75%

    // Record quiz enrollment progress in DB
    if (currentUser) {
      completeCourseQuiz(currentUser.id, course.id, percentage);
    }

    let cert: Certificate | undefined;
    if (passed && currentUser) {
      // Check if all modules are completed/passed
      let allModulesPassed = true;
      if (course.modules && course.modules.length > 0) {
        allModulesPassed = course.modules.every(m => {
          const mKey = m.id || m.title;
          const rKey = `skillforge_module_test_v1_${currentUser.id}_${course.id}_${mKey.replace(/\s+/g, '-').toLowerCase()}`;
          const rData = localStorage.getItem(rKey);
          if (!rData) return false;
          try {
            return JSON.parse(rData).passed;
          } catch (err) {
            return false;
          }
        });
      }

      if (allModulesPassed) {
        // Issue certificate in DB
        cert = issueCertificate(
          currentUser.id,
          currentUser.name,
          course.id,
          course.title,
          percentage
        );

        // Save to localStorage for custom generator helpers
        localStorage.setItem('studentName', currentUser.name);
        localStorage.setItem('userName', currentUser.name);
        localStorage.setItem('currentCourseName', course.title);
        localStorage.setItem('activeCourseId', course.id);
        localStorage.setItem(`final_score_${course.id}`, percentage.toString());

        if (cert) {
          localStorage.setItem(`certId_${course.id}`, cert.certificateHash);
          const dateStr = new Date(cert.issuedAt).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          });
          saveCertificateToDashboard(
            cert.certificateHash,
            currentUser.name,
            course.title,
            course.id,
            dateStr,
            percentage.toString()
          );
        }
      } else {
        console.warn("Certificate not issued because not all module tests have been completed and passed yet.");
      }
    }

    setSubmissionResult({
      submitted: true,
      correctCount,
      percentage,
      passed,
      issuedCertificate: cert
    });
  };

  const handleDone = () => {
    if (submissionResult) {
      onComplete(submissionResult.percentage, submissionResult.passed);
    }
  };

  const currentQuestion = quiz.questions[currentIdx];
  const isLastQuestion = currentIdx === totalQuestions - 1;

  return (
    <div className="max-w-6xl mx-auto p-4 font-sans select-none">
      {/* Quiz Active Interface */}
      {!submissionResult ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Question Panel */}
          <div className="lg:col-span-8 flex flex-col bg-white rounded-none border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
            {/* Header Banner */}
            <div className="bg-slate-900 text-white p-5 md:p-6 flex justify-between items-center border-b-2 border-slate-950">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-[#FFF] bg-indigo-600 border-2 border-slate-900 px-3 py-1 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  Active Assessment
                </span>
                <h2 className="text-sm md:text-base font-black uppercase tracking-tight mt-3 text-slate-100">
                  {course.title}
                </h2>
              </div>

              {/* Responsive Timer Widget */}
              <div className={`flex items-center gap-2.5 px-4 py-2 rounded-none border-2 ${
                timeLeft < 180 
                  ? 'bg-rose-950 border-rose-500 text-rose-300 animate-pulse' 
                  : 'bg-slate-950 border-slate-700 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
              }`}>
                <Timer size={16} strokeWidth={3} />
                <span className="font-mono text-sm font-black tracking-wider">
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>

            {/* Warn user if time low */}
            {timeLeft < 180 && (
              <div className="bg-rose-55 border-b-2 border-slate-900 text-rose-900 text-xs px-6 py-2.5 flex items-center gap-2 font-mono uppercase font-black">
                <AlertTriangle size={15} className="text-rose-600 animate-bounce" />
                <span>Less than 3 minutes remaining! Unsubmitted responses will be auto-calculated.</span>
              </div>
            )}

            {/* Interactive Area */}
            <div className="p-6 md:p-8 flex-1 min-h-[300px]">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  Question {currentIdx + 1} of {totalQuestions}
                </span>

                <button
                  type="button"
                  onClick={() => toggleFlag(currentIdx)}
                  className={`flex items-center gap-1.5 text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-none border-2 border-slate-900 transition cursor-pointer ${
                    flaggedQuestions[currentIdx]
                      ? 'bg-amber-300 text-slate-900'
                      : 'bg-white hover:bg-slate-100 text-slate-500'
                  }`}
                  id={`flag-btn-${currentIdx}`}
                >
                  <Bookmark size={14} fill={flaggedQuestions[currentIdx] ? "currentColor" : "none"} strokeWidth={2.5} />
                  Flag for review
                </button>
              </div>

              {/* Question Text */}
              <h3 className="text-slate-900 font-extrabold text-lg md:text-xl mb-6 leading-relaxed tracking-tight">
                {toSentenceCase(currentQuestion.text)}
              </h3>

              {/* MCQ Options */}
              <div className="space-y-3.5 mb-8">
                {currentQuestion.options.map((opt, oIdx) => {
                  const isSelected = selectedOptions[currentQuestion.id] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleSelectOption(currentQuestion.id, oIdx)}
                      className={`w-full text-left p-4.5 rounded-none border-2 border-slate-900 text-sm font-black tracking-wide transition flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-slate-950 text-[#FFF] shadow-[4px_4px_0px_0px_rgba(99,102,241,1)]'
                          : 'bg-white hover:bg-slate-50 text-slate-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      }`}
                      id={`opt-${currentIdx}-${oIdx}`}
                    >
                      <div className="flex gap-4 items-center">
                        <span className={`w-7 h-7 rounded-none flex items-center justify-center border-2 border-slate-905 text-xs font-black ${
                          isSelected 
                            ? 'bg-indigo-600 border-indigo-600 text-white' 
                            : 'bg-white border-slate-900 text-slate-900'
                        }`}>
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span>{toSentenceCase(opt)}</span>
                      </div>
                      
                      {isSelected && (
                        <span className="w-5 h-5 rounded-none bg-indigo-650 border border-slate-900 flex items-center justify-center text-white font-serif text-[10px]">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation Bottom Row */}
            <div className="border-t-2 border-slate-900 p-5 bg-slate-50/50 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                disabled={currentIdx === 0}
                className="flex items-center gap-1 text-xs font-black uppercase tracking-widest border-2 border-slate-900 px-4 py-2.5 rounded-none hover:bg-white text-slate-800 disabled:opacity-40 disabled:hover:bg-transparent transition cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                id="quiz-prev-btn"
              >
                <ChevronLeft size={14} strokeWidth={3} />
                Previous
              </button>

              {isLastQuestion ? (
                <button
                  type="button"
                  onClick={handleSubmitClick}
                  className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest bg-indigo-600 border-2 border-slate-900 hover:bg-slate-950 text-white px-5 py-2.5 rounded-none transition shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                  id="quiz-submit-btn"
                >
                  Submit & End Test
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((prev) => Math.min(totalQuestions - 1, prev + 1))}
                  className="flex items-center gap-1 text-xs font-black uppercase tracking-widest bg-slate-900 border-2 border-slate-900 hover:bg-[#000] text-white px-5 py-2.5 rounded-none transition cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  id="quiz-next-btn"
                >
                  Next Question
                  <ChevronRight size={14} strokeWidth={3} />
                </button>
              )}
            </div>
          </div>

          {/* Quick Jumper Sidebar Grid */}
          <div className="lg:col-span-4 bg-white rounded-none border-2 border-slate-900 p-5 md:p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            <h4 className="text-sm font-black text-slate-900 mb-1.5 uppercase tracking-widest">
              Assessment Outline
            </h4>
            <p className="text-xs text-slate-500 mb-6 font-mono uppercase">
              Track your answered questions and markers below. All 20 multiple choice questions are mandatory.
            </p>

            {/* Question Quick Jump Map */}
            <div className="grid grid-cols-5 gap-2.5 mb-6">
              {quiz.questions.map((q, qIdx) => {
                const isSelected = qIdx === currentIdx;
                const isAnswered = selectedOptions[q.id] !== undefined;
                const isFlagged = flaggedQuestions[qIdx];

                return (
                  <button
                    key={qIdx}
                    type="button"
                    onClick={() => setCurrentIdx(qIdx)}
                    className={`h-11 rounded-none text-xs font-black flex items-center justify-center transition border-2 border-slate-900 relative cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                        : isFlagged
                        ? 'bg-amber-300 text-slate-900'
                        : isAnswered
                        ? 'bg-emerald-150 text-slate-900'
                        : 'bg-white text-slate-600 hover:bg-slate-100'
                    }`}
                    id={`jump-btn-${qIdx}`}
                  >
                    {qIdx + 1}

                    {/* Flag Corner Indicator */}
                    {isFlagged && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 border border-slate-900" />
                    )}
                    {/* Small Completed dot if not active */}
                    {!isSelected && isAnswered && !isFlagged && (
                      <span className="absolute bottom-1 w-1.5 h-1.5 bg-emerald-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Color Legend */}
            <div className="space-y-2 border-t-2 border-dashed border-slate-200 pt-4 text-[10px] font-black text-slate-600 uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 bg-indigo-600 border-2 border-slate-900" />
                <span>Currently Active</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 bg-emerald-150 border-2 border-slate-900" />
                <span>Answered Questions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 bg-amber-300 border-2 border-slate-900" />
                <span>Flagged for Review</span>
              </div>
            </div>

            <div className="border-t-2 border-slate-900 pt-6 mt-6">
              <button
                type="button"
                onClick={() => {
                  setShowCancelConfirm(true);
                }}
                className="w-full text-center text-xs font-black text-rose-600 hover:text-rose-800 transition tracking-widest uppercase cursor-pointer underline"
                id="cancel-assessment-btn"
              >
                Quit Assessment ✕
              </button>
            </div>
          </div>

        </div>
      ) : (
        /* Quiz Finished & Scoring Result */
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-xl mx-auto bg-white rounded-none border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 md:p-12 text-center"
        >
          {submissionResult.passed ? (
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ rotate: -15, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="text-[#FFF] bg-indigo-650 p-5 rounded-none border-4 border-slate-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] mb-6"
              >
                <Award size={64} strokeWidth={2.5} />
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tight italic">Congratulations!</h2>
              <p className="text-emerald-700 text-sm font-black uppercase tracking-wider mt-1">
                You passed with a score of {submissionResult.percentage}%!
              </p>
              
              <div className="my-6 p-5 bg-slate-50 border-2 border-slate-900 rounded-none w-full text-left space-y-2">
                <div className="flex justify-between text-xs font-mono uppercase tracking-wider">
                  <span className="text-slate-500">Correct Answers:</span>
                  <span className="font-black text-slate-900">{submissionResult.correctCount} / {totalQuestions}</span>
                </div>
                <div className="flex justify-between text-xs font-mono uppercase tracking-wider">
                  <span className="text-slate-500">Passing Threshold:</span>
                  <span className="font-black text-slate-900">{minCorrectRequired} correct ({quiz.passingPercentage}%)</span>
                </div>
                <div className="flex justify-between text-xs font-mono uppercase tracking-wider pt-2 border-t-2 border-dashed border-slate-250">
                  <span className="text-slate-500">Certification Status:</span>
                  <span className="font-black text-white bg-emerald-600 border border-slate-900 px-2.5 py-0.5 rounded-none text-[9px]">ISSUED</span>
                </div>
              </div>

              <p className="text-slate-650 text-xs mb-8 leading-relaxed font-semibold italic max-w-sm">
                Your Certificate of Achievement has been issued and stored securely under your account profile. You can now access and view it on your Student Dashboard at any time!
              </p>

              <button
                type="button"
                onClick={() => {
                  if (typeof (window as any).generateAndDownloadCertificate === 'function') {
                    (window as any).generateAndDownloadCertificate(course.id);
                  }
                }}
                className="w-full bg-[#22c55e] border-2 border-slate-900 hover:bg-[#16a34a] text-white p-4 mb-3 rounded-none font-black text-sm transition shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex justify-center items-center gap-2 uppercase tracking-widest"
                id="download-certificate-btn"
              >
                ⬇️ Download Certificate PDF
              </button>

              <button
                type="button"
                onClick={() => {
                  if (typeof (window as any).generateAndDownloadCertificate === 'function') {
                    (window as any).generateAndDownloadCertificate(course.id);
                  }
                }}
                className="w-full bg-[#c9a84c] border-2 border-slate-900 hover:bg-[#b0923e] text-slate-950 p-4 mb-3 rounded-none font-black text-sm transition shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex justify-center items-center gap-2 uppercase tracking-widest"
                id="view-certificate-btn"
              >
                📋 View Certificate
              </button>

              <button
                type="button"
                onClick={handleDone}
                className="w-full bg-slate-900 border-2 border-slate-905 hover:bg-indigo-650 text-white p-4 rounded-none font-black text-sm transition shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex justify-center items-center gap-2 uppercase tracking-widest"
                id="view-dashboard-btn"
              >
                Go to Dashboard
                <ArrowRight size={14} strokeWidth={3} />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="text-[#FFF] bg-rose-500 p-5 rounded-none border-4 border-slate-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] mb-6">
                <XCircle size={64} strokeWidth={2.5} />
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tight italic">Attempt Unsuccessful</h2>
              <p className="text-rose-700 text-sm font-black uppercase tracking-wider mt-1">
                Score achieved: {submissionResult.percentage}% (Need {quiz.passingPercentage}%)
              </p>

              <div className="my-6 p-5 bg-slate-50 border-2 border-slate-900 rounded-none w-full text-left space-y-2">
                <div className="flex justify-between text-xs font-mono uppercase tracking-wider">
                  <span className="text-slate-500">Correct Answers:</span>
                  <span className="font-bold text-slate-900">{submissionResult.correctCount} / {totalQuestions}</span>
                </div>
                <div className="flex justify-between text-xs font-mono uppercase tracking-wider">
                  <span className="text-slate-550">Missing correct answers:</span>
                  <span className="font-extrabold text-rose-700">{Math.max(1, minCorrectRequired - submissionResult.correctCount)} more needed</span>
                </div>
              </div>

              <p className="text-slate-650 text-xs mb-8 leading-relaxed font-semibold italic max-w-sm">
                Don’t worry! Learning is a process of retry and growth. Review the course materials, and try your assessment again when you feel ready to forge your skillset.
              </p>

              <div className="grid grid-cols-2 gap-4 w-full">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-50 p-3.5 rounded-none font-black text-xs uppercase tracking-widest cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                  id="quiz-review-close"
                >
                  Close & Study
                </button>
                <button
                  type="button"
                  onClick={handleDone}
                  className="bg-slate-900 border-2 border-slate-900 hover:bg-indigo-650 text-white p-3.5 rounded-none font-black text-xs uppercase tracking-widest cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                  id="quiz-review-done"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Custom Confirmation Modals */}
      <AnimatePresence>
        {showSubmitConfirm && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white border-4 border-slate-900 p-6 md:p-8 max-w-md w-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-slate-900 text-center"
            >
              <div className="mx-auto w-12 h-12 bg-indigo-100 border-2 border-slate-900 rounded-none flex items-center justify-center text-indigo-600 font-extrabold text-xl mb-4">
                ?
              </div>
              <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-slate-900 mb-3">
                Submit Assessment?
              </h3>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Are you sure you want to end and submit your assessment? This will finalize your results for the {course.title} exam.
              </p>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="flex-1 bg-white hover:bg-slate-50 text-slate-800 text-xs font-black uppercase tracking-widest px-4 py-3.5 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none cursor-pointer transition-all active:translate-x-0.5 active:translate-y-0.5"
                >
                  No, Keep Testing
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowSubmitConfirm(false);
                    submitEvaluation();
                  }}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-widest px-4 py-3.5 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none cursor-pointer transition-all active:translate-x-0.5 active:translate-y-0.5"
                >
                  Yes, Submit
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showCancelConfirm && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white border-4 border-slate-900 p-6 md:p-8 max-w-md w-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-slate-900 text-center"
            >
              <div className="mx-auto w-12 h-12 bg-rose-100 border-2 border-slate-900 rounded-none flex items-center justify-center text-rose-600 font-extrabold text-xl mb-4">
                !
              </div>
              <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-slate-900 mb-3">
                Cancel Assessment?
              </h3>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Do you want to cancel the assessment? Your local state and any answered questions will not be saved.
              </p>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowCancelConfirm(false)}
                  className="flex-1 bg-white hover:bg-slate-50 text-slate-800 text-xs font-black uppercase tracking-widest px-4 py-3.5 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none cursor-pointer transition-all active:translate-x-0.5 active:translate-y-0.5"
                >
                  No, Keep Testing
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCancelConfirm(false);
                    onClose();
                  }}
                  className="flex-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-black uppercase tracking-widest px-4 py-3.5 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none cursor-pointer transition-all active:translate-x-0.5 active:translate-y-0.5"
                >
                  Yes, Quit ✕
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
