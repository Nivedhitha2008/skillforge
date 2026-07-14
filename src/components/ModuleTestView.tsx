/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, RefreshCw, Award } from 'lucide-react';
import { Course, Module, User } from '../types';
import { getModuleQuestions } from '../utils/testGenerator';

interface ModuleTestViewProps {
  course: Course;
  module: Module;
  currentUser: User;
  onClose: () => void;
  onNextModule?: (module: Module) => void;
  onEnrollmentUpdate?: () => void;
}

export default function ModuleTestView({
  course,
  module,
  currentUser,
  onClose,
  onNextModule,
  onEnrollmentUpdate
}: ModuleTestViewProps) {
  const [testResult, setTestResult] = useState<any>(null);
  const [keyOffset, setKeyOffset] = useState<number>(0);

  const moduleIdStr = module.id || module.title;

  // Initialize and pre-populate fresh questions into localStorage for the standalone file
  useEffect(() => {
    const freshQuestions = getModuleQuestions(course.id, course.title, moduleIdStr, module.title);
    localStorage.setItem('active_questions', JSON.stringify(freshQuestions));
    localStorage.setItem('currentCourseName', course.title);
    localStorage.setItem('studentName', currentUser?.name || 'Student');
    localStorage.setItem('userName', currentUser?.name || 'Student');

    // Trigger initial progress check
    checkTestResult();

    // Check localStorage periodically to sync results instantly
    const interval = setInterval(() => {
      checkTestResult();
    }, 1500);

    return () => clearInterval(interval);
  }, [course, module, currentUser, keyOffset]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data) {
        if (event.data.action === 'exit-exam') {
          handleExit();
        } else if (event.data.action === 'next-module') {
          const currentIdx = (course.modules || []).findIndex(
            (m) => (m.id || m.title) === (module.id || module.title)
          );
          if (currentIdx !== -1 && currentIdx < (course.modules || []).length - 1) {
            const nextMod = (course.modules ?? [])[currentIdx + 1];
            if (onNextModule) {
              onNextModule(nextMod);
            }
          }
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [course, module, onNextModule]);

  const checkTestResult = () => {
    try {
      const storedKey = `result_${course.id}_${moduleIdStr}`;
      const data = localStorage.getItem(storedKey);
      if (data) {
        const parsed = JSON.parse(data);
        setTestResult(parsed);
      } else {
        setTestResult(null);
      }
    } catch (e) {
      console.error("Error checking test results", e);
    }
  };

  const handleRetake = () => {
    try {
      // Clear previous result to reset the test state
      const storedKey = `result_${course.id}_${moduleIdStr}`;
      localStorage.removeItem(storedKey);
      
      const recordKey = `skillforge_module_test_v1_${currentUser.id}_${course.id}_${moduleIdStr.replace(/\s+/g, '-').toLowerCase()}`;
      localStorage.removeItem(recordKey);

      setTestResult(null);
      // Increment keyOffset to force fresh questions generation
      setKeyOffset(prev => prev + 1);
    } catch (e) {
      console.error("Error resetting test", e);
    }
  };

  // Sync progress upward and close
  const handleExit = () => {
    if (onEnrollmentUpdate) {
      onEnrollmentUpdate();
    }
    onClose();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col">
      {/* Header Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shrink-0 shadow-lg">
        <div className="flex items-center gap-4">
          <button
            onClick={handleExit}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
            title="Return to Course"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest block mb-0.5">
              {course.title}
            </span>
            <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
              <span className="text-slate-400 font-normal">Exam:</span> {module.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {testResult && (
            <div className={`px-3 py-1.5 rounded-lg border text-xs font-black uppercase flex items-center gap-2 ${
              testResult.passed 
                ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-400' 
                : 'bg-rose-950/50 border-rose-500/30 text-rose-400'
            }`}>
              <Award size={14} />
              <span>
                Result: {testResult.passed ? 'Passed ✓' : 'Failed'} ({testResult.pct}%)
              </span>
            </div>
          )}

          <button
            onClick={handleRetake}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-2 cursor-pointer border border-slate-700"
          >
            <RefreshCw size={13} />
            <span>Restart / Retake</span>
          </button>

          <button
            onClick={handleExit}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-wider rounded-lg transition-all shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] hover:shadow-none cursor-pointer"
          >
            Exit Exam
          </button>
        </div>
      </header>

      {/* Main Sandbox Frame Container */}
      <div className="flex-1 w-full bg-slate-900 relative">
        <iframe
          key={`${moduleIdStr}_${keyOffset}`}
          src={`/module-test.html?course=${course.id}&module=${moduleIdStr}`}
          className="absolute inset-0 w-full h-full border-none"
          title="Module Exam Frame"
          sandbox="allow-scripts allow-same-origin allow-modals allow-downloads allow-forms allow-popups"
        />
      </div>
    </div>
  );
}
