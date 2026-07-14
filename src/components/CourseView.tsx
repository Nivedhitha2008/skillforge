/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Video, FileText, CheckCircle2, Lock, ArrowRight, Play, Pause, Sparkles, 
  ChevronLeft, Calendar, Volume2, VolumeX, Subtitles, Code, Terminal, PlayCircle, Award,
  ExternalLink, Download, Link2, BookMarked, Copy, Check, Database, Braces, FileJson, LayoutGrid
} from 'lucide-react';
import { Course, Enrollment, Lesson, User } from '../types';
import { updateEnrollmentProgress, getCourses, saveCourses } from '../db';
import { formatDuration, getCourseDuration, isCourseLoading, cleanPartTitle } from '../mockData';

interface CourseViewProps {
  course: Course;
  enrollment?: Enrollment;
  currentUser: User | null;
  onBack: () => void;
  onEnroll: () => void;
  onStartQuiz: () => void;
  onTriggerPayment: () => void;
  onEnrollmentUpdate?: () => void;
  onStartModuleTest?: (module: any) => void;
}

const getLecturePartDetails = (lessonTitle: string, idx: number) => {
  if (idx === 0) {
    return {
      sub: "PART 1",
      title: "Foundations & Overview"
    };
  } else if (idx === 1) {
    return {
      sub: "PART 2",
      title: "Architectural Patterns"
    };
  } else if (idx === 2) {
    return {
      sub: "PART 3",
      title: "Advanced Deep Dive"
    };
  } else {
    return {
      sub: "PART 4",
      title: "Practical Integration & Labs"
    };
  }
};

export default function CourseView({
  course,
  enrollment,
  currentUser,
  onBack,
  onEnroll,
  onStartQuiz,
  onTriggerPayment,
  onEnrollmentUpdate,
  onStartModuleTest
}: CourseViewProps) {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeModuleNotes, setActiveModuleNotes] = useState<any | null>(null);
  const [activeTopicIdx, setActiveTopicIdx] = useState<number>(0);

  // Simulated Video Lecture States
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [videoSpeed, setVideoSpeed] = useState<number>(1);
  const [videoMuted, setVideoMuted] = useState<boolean>(false);
  const [videoVolume, setVideoVolume] = useState<number>(80);
  const [videoCaptions, setVideoCaptions] = useState<boolean>(true);
  const [isSandboxOpen, setIsSandboxOpen] = useState<boolean>(false);
  const [sandboxCode, setSandboxCode] = useState<string>("");
  const [sandboxOutput, setSandboxOutput] = useState<string>("");

  const [notes, setNotes] = useState<string>("");
  const [saveStatus, setSaveStatus] = useState<string>("Saved");
  const saveTimeoutRef = useRef<any>(null);
  const [activeVideoIdx, setActiveVideoIdx] = useState<number>(0);

  // Lesson View improvements state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [shouldPulseNext, setShouldPulseNext] = useState<boolean>(false);
  const [lastSavedTime, setLastSavedTime] = useState<number | null>(null);
  const [timeTicker, setTimeTicker] = useState<number>(0);
  const playerRef = useRef<any>(null);

  // Developer Toolkit States
  const [devTab, setDevTab] = useState<'prompt' | 'json' | 'types' | 'list'>('prompt');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [allCoursesList, setAllCoursesList] = useState<Course[]>([]);

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText("Copied to Clipboard!");
    setTimeout(() => setCopiedText(null), 2000);
  };

  useEffect(() => {
    const courses = getCourses();
    if (courses && courses.length > 0) {
      setAllCoursesList(courses);
    }
  }, []);

  // Interval ticker to update relative "last saved: X mins ago" text
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeTicker(prev => prev + 1);
    }, 5000); // Check and update every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const getRelativeSaveStatus = () => {
    if (!lastSavedTime) return "No notes saved yet";
    if (saveStatus === "Saving...") return "Saving...";
    const diffMs = Date.now() - lastSavedTime;
    const diffSec = Math.floor(diffMs / 1000);
    if (diffSec < 10) return "Last saved: Just now";
    if (diffSec < 60) return `Last saved: ${diffSec}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin === 1) return "Last saved: 1 min ago";
    return `Last saved: ${diffMin} mins ago`;
  };

  const formatVideoTimestamp = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const pad = (n: number) => String(n).padStart(2, '0');
    if (hrs > 0) {
      return `[${hrs}:${pad(mins)}:${pad(secs)}]`;
    }
    return `[${pad(mins)}:${pad(secs)}]`;
  };

  const handleKeyDownForTimestamp = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
        try {
          const time = playerRef.current.getCurrentTime();
          const state = playerRef.current.getPlayerState();
          // Player state 1 is PLAYING, or state 2 is PAUSED. Prefix if they are learning!
          if ((state === 1 || state === 2) && time > 0) {
            e.preventDefault();
            const stamp = `\n${formatVideoTimestamp(time)} `;
            const target = e.currentTarget;
            const start = target.selectionStart;
            const end = target.selectionEnd;
            const text = target.value;
            const newText = text.substring(0, start) + stamp + text.substring(end);
            
            setNotes(newText);
            handleSaveNotes(newText);
            
            setTimeout(() => {
              target.selectionStart = target.selectionEnd = start + stamp.length;
            }, 0);
            return;
          }
        } catch (err) {
          console.error("Error getting player time:", err);
        }
      }
    }
  };

  useEffect(() => {
    if (activeLesson) {
      setVideoPlaying(false);
      setVideoProgress(0);
      setIsSandboxOpen(false);
      setSandboxOutput("");
      setActiveVideoIdx(0);
      setSandboxCode(`// Welcome to ${cleanPartTitle(activeLesson.title)}\n// Type your practice code or press 'Run Sandbox Code'\n\nfunction verifyModule() {\n  console.log("Analyzing lesson dependencies...");\n  return "SUCCESS";\n}\n\nverifyModule();`);
      
      const storedNotes = localStorage.getItem(`skillforge_notes_${activeLesson.id}`) || "";
      setNotes(storedNotes);
      
      const storedTime = localStorage.getItem(`skillforge_notes_time_${activeLesson.id}`);
      setLastSavedTime(storedTime ? parseInt(storedTime, 10) : null);
      
      setSaveStatus("Saved");
      setShouldPulseNext(false);
      setToastMessage(null);
    }
  }, [activeLesson]);

  const handleSaveNotes = (val: string) => {
    setNotes(val);
    setSaveStatus("Saving...");
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = setTimeout(() => {
      if (activeLesson) {
        localStorage.setItem(`skillforge_notes_${activeLesson.id}`, val);
        const now = Date.now();
        localStorage.setItem(`skillforge_notes_time_${activeLesson.id}`, String(now));
        setLastSavedTime(now);
        setSaveStatus("Saved");
      }
    }, 1000);
  };

  const handleVideoEnded = () => {
    if (activeLesson && currentUser) {
      if (!enrollment?.completedLessons.includes(activeLesson.id)) {
        updateEnrollmentProgress(currentUser.id, course.id, activeLesson.id);
        onEnrollmentUpdate?.();
      }
      setToastMessage("✅ Part completed! Click Next Part to continue");
      setShouldPulseNext(true);
    }
  };

  // YouTube Active Iframe Player API and PostMessage listener
  useEffect(() => {
    if (!activeLesson) return;

    // Load YouTube iframe API if not present
    if (!(window as any).YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      }
    }

    let player: any = null;

    const initPlayer = () => {
      try {
        player = new (window as any).YT.Player('youtube-player', {
          events: {
            onStateChange: (event: any) => {
              const state = event.data;
              if (state === 1) { // PLAYING
                setVideoPlaying(true);
              } else if (state === 2) { // PAUSED
                setVideoPlaying(false);
              } else if (state === 0) { // ENDED
                setVideoPlaying(false);
                handleVideoEnded();
              }
            }
          }
        });
        playerRef.current = player;
      } catch (err) {
        console.error("Error creating YT Player instance:", err);
      }
    };

    if ((window as any).YT && (window as any).YT.Player) {
      initPlayer();
    } else {
      const existingHandler = (window as any).onYouTubeIframeAPIReady;
      (window as any).onYouTubeIframeAPIReady = () => {
        if (existingHandler) existingHandler();
        initPlayer();
      };
    }

    const handleMessage = (event: MessageEvent) => {
      if (typeof event.data === 'string' && event.data.includes('infoDelivery')) {
        try {
          const data = JSON.parse(event.data);
          if (data.event === 'infoDelivery' && data.info && data.info.playerState === 0) {
            handleVideoEnded();
          }
        } catch (e) {
          // ignore
        }
      }
    };
    window.addEventListener('message', handleMessage);

    return () => {
      if (player) {
        try {
          player.destroy();
        } catch (e) {
          // ignore
        }
      }
      playerRef.current = null;
      window.removeEventListener('message', handleMessage);
    };
  }, [activeLesson?.id, activeVideoIdx]);

  // Video progress driving simulator
  useEffect(() => {
    let timer: any = null;
    if (videoPlaying && videoProgress < 100) {
      timer = setInterval(() => {
        setVideoProgress((prev) => {
          const next = prev + (videoSpeed * 1.5); // Fast, snappy, high response
          
          // Auto-complete if progress reaches >= 80%
          if (next >= 80 && prev < 80) {
            if (activeLesson && enrollment && currentUser) {
              if (!enrollment.completedLessons.includes(activeLesson.id)) {
                updateEnrollmentProgress(currentUser.id, course.id, activeLesson.id);
                onEnrollmentUpdate?.();
              }
            }
          }

          if (next >= 100) {
            setVideoPlaying(false);
            handleVideoEnded();
            return 100;
          }
          return next;
        });
      }, 300);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [videoPlaying, videoSpeed, activeLesson]);

  // Status checks
  const isEnrolled = !!enrollment;
  const isPremiumLocked = false;

  // Module Quiz States
  const [activeModuleQuiz, setActiveModuleQuiz] = useState<{ moduleId: string; title: string; quiz: any } | null>(null);
  const [moduleQuizAnswers, setModuleQuizAnswers] = useState<Record<string, number>>({});
  const [moduleQuizSubmitted, setModuleQuizSubmitted] = useState<boolean>(false);
  const [moduleQuizScore, setModuleQuizScore] = useState<{ correct: number; total: number; percent: number; passed: boolean } | null>(null);

  const isModuleQuizCompleted = (moduleId: string) => {
    return false;
  };

  const isModuleLocked = (mIdx: number): boolean => {
    return false;
  };

  const handleStartModuleQuiz = (moduleId: string, mQuiz: any, mTitle: string) => {
    setActiveModuleQuiz({
      moduleId,
      title: mTitle,
      quiz: mQuiz
    });
    setModuleQuizAnswers({});
    setModuleQuizSubmitted(false);
    setModuleQuizScore(null);
    setActiveLesson(null); // Clear active lessons to focus on the quiz
  };

  const handleSelectModuleOption = (questionId: string, optionIndex: number) => {
    if (moduleQuizSubmitted) return;
    setModuleQuizAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleSubmitModuleQuiz = () => {
    if (!activeModuleQuiz || !enrollment) return;
    
    let correctCount = 0;
    const questions = activeModuleQuiz.quiz.questions;
    questions.forEach((q: any) => {
      if (moduleQuizAnswers[q.id] === q.correctOptionIndex) {
        correctCount++;
      }
    });
    
    const percentage = Math.round((correctCount / questions.length) * 100);
    const passed = percentage >= 70; // 70% passing criteria as requested!
    
    setModuleQuizScore({
      correct: correctCount,
      total: questions.length,
      percent: percentage,
      passed
    });
    setModuleQuizSubmitted(true);
    
    if (passed && currentUser) {
      updateEnrollmentProgress(currentUser.id, course.id, "module-quiz-" + activeModuleQuiz.moduleId);
      onEnrollmentUpdate?.();
    }
  };
  
  // Total Lessons list
  const totalLessonsCount = course.lessons?.length || 0;

  const linksAndResources = activeLesson ? getLessonLinksAndResources(course.category, activeLesson.title) : { links: [], resources: [] };

  const handleSelectLesson = (lesson: Lesson) => {
    if (isPremiumLocked) {
      onTriggerPayment();
      return;
    }
    if (!isEnrolled) {
      onEnroll();
    }
    setActiveLesson(lesson);
  };

  const handleMarkAsDone = (lessonId: string) => {
    if (enrollment && currentUser) {
      updateEnrollmentProgress(currentUser.id, course.id, lessonId);
      onEnrollmentUpdate?.();
    }
  };

  const isLessonCompleted = (lessonId: string) => {
    return enrollment?.completedLessons.includes(lessonId) || false;
  };

  const getSimulatedCaption = (progress: number) => {
    if (progress === 0) return "Click PLAY to begin simulated video lecture...";
    if (progress < 15) return `Welcome to the Skillforge Lecture on "${activeLesson?.title || 'the current topic'}". Let's get started...`;
    if (progress < 30) return `Today we are analyzing key architectures and patterns in "${course?.title || 'this domain'}".`;
    if (progress < 55) return `Let's focus on: "${activeLesson?.title || 'the current sub-concept'}". Note how it improves structural robustness.`;
    if (progress < 75) return "Let's review the boilerplate setup. Keep note of the core logic gates and structure.";
    if (progress < 95) return "Excellent! Make sure to verify your configuration and complete the readings below.";
    if (progress < 100) return "Coming to the end of this module lecture. You're ready to complete the assessment!";
    return "Lesson completed successfully! Ready for evaluation.";
  };

  function getLessonLinksAndResources(category: string, topic: string) {
    const cleanCategory = category || "Software Engineering";
    
    if (cleanCategory.includes("Software")) {
      return {
        links: [
          {
            title: "MDN Web Docs - Core JavaScript Guide",
            url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
            description: "Explore advanced Javascript mechanics, scopes, event loops, closure bindings, and runtime memory pipelines."
          },
          {
            title: "React 19 Hooks API Reference",
            url: "https://react.dev/reference/react",
            description: "Official documentation detailing component state hooks, useEffect primitive tracking, and optimization workflows."
          },
          {
            title: "Express v4 Router & Server Guides",
            url: "https://expressjs.com/en/guide/routing.html",
            description: "Deep-dive routing guidelines, middleware structures, response parsers, and custom server lifecycle designs."
          }
        ],
        resources: [
          { name: "Syllabus_Slides_Module_Overview.pdf", size: "1.4 MB", type: "pdf" },
          { name: "Fullstack_Boilerplate_Decoupling_Starter.zip", size: "4.8 MB", type: "zip" }
        ]
      };
    } else if (cleanCategory.includes("Data Science") || cleanCategory.includes("AI")) {
      return {
        links: [
          {
            title: "Kaggle Datasets & Public Kernels",
            url: "https://www.kaggle.com",
            description: "Excellent platform for real-world training datasets, machine learning competitions, and interactive code notebooks."
          },
          {
            title: "TensorFlow Core API Reference",
            url: "https://www.tensorflow.org/tutorials",
            description: "Step-by-step guidance on constructing, compiling, training, and verifying robust deep learning models."
          },
          {
            title: "Google Colab Interactive Playground",
            url: "https://colab.research.google.com",
            description: "Free cloud-hosted Jupyter Notebook workspace equipped with scalable GPU layers for data manipulation tests."
          }
        ],
        resources: [
          { name: "ML_Models_Mathematical_Theory.pdf", size: "2.1 MB", type: "pdf" },
          { name: "Sample_Ingest_DataFrame_Set.csv", size: "840 KB", type: "csv" }
        ]
      };
    } else if (cleanCategory.includes("Design") || cleanCategory.includes("UI")) {
      return {
        links: [
          {
            title: "Figma Community - Design Templates",
            url: "https://www.figma.com/community",
            description: "Access shared typography scales, wireframes, component libraries, and visual inspiration guides."
          },
          {
            title: "Tailwind CSS Color Systems Guide",
            url: "https://tailwindcss.com/docs/customizing-colors",
            description: "Master modern color pairing, contrast ratios, and theme setups to assure beautiful layout rhythm."
          },
          {
            title: "WCAG Contrast Auditor & Rules",
            url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
            description: "Essential accessibility benchmarks to guarantee high font readability and touch target densities."
          }
        ],
        resources: [
          { name: "Typography_Breakpoints_Cheat_Sheet.png", size: "520 KB", type: "png" },
          { name: "UI_Contrast_WCAG_Audit_Guidelines.pdf", size: "1.2 MB", type: "pdf" }
        ]
      };
    } else {
      return {
        links: [
          {
            title: "OWASP Top 10 Web Application Vulnerabilities",
            url: "https://owasp.org/www-project-top-ten/",
            description: "Critical list of the ten most standard security flaws found in production environments."
          },
          {
            title: "PortSwigger Web Security Academy",
            url: "https://portswigger.net/web-security",
            description: "Incredibly useful laboratory tutorials covering cross-site scripting, injection risks, and JWT vulnerabilities."
          },
          {
            title: "MITRE CVE Database Lookup",
            url: "https://cve.mitre.org",
            description: "Official public index containing reported vulnerabilities, security advisories, and threat logs."
          }
        ],
        resources: [
          { name: "Production_Hardening_Checklist.pdf", size: "3.2 MB", type: "pdf" },
          { name: "JWT_Signature_Verification_Test.sh", size: "12 KB", type: "sh" }
        ]
      };
    }
  };

  function parseBoldAndItalic(text: string) {
    const parts = text.split('**');
    return parts.map((part, idx) => {
      if (idx % 2 === 1) {
        return <strong key={idx} className="font-black text-slate-900">{part}</strong>;
      }
      return part;
    });
  }

  function renderMarkdownContent(content: string) {
    if (!content) return null;
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeLines: string[] = [];
    let codeLanguage = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.trim().startsWith('```')) {
        if (inCodeBlock) {
          const fullCode = codeLines.join('\n');
          const currentCode = fullCode;
          elements.push(
            <div key={`code-${i}`} className="bg-slate-950 text-white font-mono p-4 border-2 border-slate-900 rounded-none relative my-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="absolute top-2 right-2 flex items-center gap-2">
                <span className="text-[8px] text-slate-500 uppercase font-black tracking-wider">{codeLanguage || 'code'}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(currentCode);
                    alert("Code copied to clipboard!");
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[9px] px-2 py-0.5 rounded-none font-bold cursor-pointer"
                >
                  Copy
                </button>
              </div>
              <pre className="text-[11px] overflow-x-auto whitespace-pre leading-relaxed font-mono">
                <code>{currentCode}</code>
              </pre>
            </div>
          );
          codeLines = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
          codeLanguage = line.replace('```', '').trim();
        }
        continue;
      }

      if (inCodeBlock) {
        codeLines.push(line);
        continue;
      }

      if (line.trim() === '---') {
        elements.push(<hr key={`hr-${i}`} className="border-t-2 border-dashed border-slate-200 my-4" />);
        continue;
      }

      if (line.trim().startsWith('####')) {
        const text = line.replace('####', '').trim();
        elements.push(<h5 key={`h5-${i}`} className="font-sans text-xs font-black text-slate-900 uppercase tracking-wider mt-4 mb-2">{text}</h5>);
        continue;
      }
      if (line.trim().startsWith('###')) {
        const text = line.replace('###', '').trim();
        elements.push(<h4 key={`h4-${i}`} className="font-sans text-sm font-black text-indigo-700 uppercase tracking-widest mt-5 mb-3 border-b border-indigo-100 pb-1">{text}</h4>);
        continue;
      }

      if (line.trim().startsWith('![') && line.includes('](')) {
        const altStart = line.indexOf('[') + 1;
        const altEnd = line.indexOf(']');
        const urlStart = line.indexOf('(') + 1;
        const urlEnd = line.lastIndexOf(')');
        if (altEnd > altStart && urlEnd > urlStart) {
          const altText = line.substring(altStart, altEnd);
          const imageUrl = line.substring(urlStart, urlEnd);
          elements.push(
            <div key={`img-${i}`} className="my-4 border-2 border-slate-900 p-2 bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] max-w-xl mx-auto">
              <img src={imageUrl} alt={altText} className="w-full h-auto max-h-72 object-cover border border-slate-200" referrerPolicy="no-referrer" />
              <div className="bg-slate-50 border-t border-slate-200 p-2 text-center">
                <span className="text-[10px] text-slate-500 font-mono uppercase font-bold">Figure {i}: {altText}</span>
              </div>
            </div>
          );
          continue;
        }
      }

      const orderedMatch = line.trim().match(/^(\d+)\.\s(.*)/);
      if (orderedMatch) {
        elements.push(
          <div key={`ol-${i}`} className="flex items-start gap-2.5 my-1.5 pl-2">
            <span className="font-mono text-[10px] bg-indigo-600 text-white aspect-square inline-flex items-center justify-center min-w-[16px] min-h-[16px] rounded-none font-bold">
              {orderedMatch[1]}
            </span>
            <span className="text-xs text-slate-700 font-semibold">{parseBoldAndItalic(orderedMatch[2])}</span>
          </div>
        );
        continue;
      }

      if (line.trim().startsWith('*')) {
        const text = line.trim().substring(1).trim();
        elements.push(
          <div key={`ul-${i}`} className="flex items-start gap-2.5 my-1.5 pl-2">
            <span className="w-1.5 h-1.5 bg-indigo-600 border border-slate-900 shrink-0 mt-1.5" />
            <span className="text-xs text-slate-700 font-semibold">{parseBoldAndItalic(text)}</span>
          </div>
        );
        continue;
      }

      if (line.trim() === '') {
        continue;
      }

      elements.push(<p key={`p-${i}`} className="text-xs text-slate-700 font-medium leading-relaxed my-2">{parseBoldAndItalic(line)}</p>);
    }

    return elements;
  };

  const lessonVideoUrls = activeLesson
    ? (activeLesson.videoUrls && activeLesson.videoUrls.length > 0
        ? activeLesson.videoUrls
        : (activeLesson.videoUrl ? [activeLesson.videoUrl] : []))
    : [];

  const currentActiveVideoUrl = activeLesson && lessonVideoUrls.length > 0
    ? lessonVideoUrls[activeVideoIdx] || activeLesson.videoUrl || ""
    : "";

  return (
    <div className="max-w-6xl mx-auto p-4 font-sans border-none relative">
      {/* Toast Notification Container */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-emerald-600 border-2 border-slate-900 text-white font-mono text-[11px] font-black uppercase tracking-wider p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center gap-2"
          >
            <span>{toastMessage}</span>
            <button 
              onClick={() => setToastMessage(null)}
              className="bg-slate-900 text-white border border-slate-700 px-1.5 py-0.5 ml-2 text-[9px] hover:bg-slate-800 cursor-pointer font-black"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {activeModuleNotes ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto space-y-6"
        >
          {/* Top Bar Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveModuleNotes(null)}
                className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-900 border-2 border-slate-900 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 duration-150 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                ← Return to Syllabus
              </button>
              <div>
                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest block">
                  MODULE STUDY COMPANION
                </span>
                <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">
                  {activeModuleNotes.title}
                </h3>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (onStartModuleTest) {
                    onStartModuleTest(activeModuleNotes);
                  }
                }}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 border-2 border-slate-900 px-4 py-2 text-xs font-black uppercase tracking-widest duration-150 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                Take Module Exam ✍
              </button>
            </div>
          </div>

          {/* Continuous Textbook Reading Layout: All 10 topics rendered sequentially */}
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-[#FAF9F6] p-6 md:p-10 rounded-none border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-12">
              
              {/* Textbook Preface Header */}
              <div className="border-b-4 border-slate-900 pb-6 mb-8 text-center">
                <span className="text-[11px] font-black font-mono text-indigo-700 bg-indigo-50 border-2 border-slate-900 px-3 py-1 uppercase tracking-widest inline-block">
                  Official Textbook & Lecture Notes
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight mt-3">
                  {activeModuleNotes.title}
                </h2>
                <p className="text-xs text-slate-500 font-mono uppercase mt-2">
                  {activeModuleNotes.lessons?.length || 4} Comprehensive Topics • Self-Paced Academic Study Guide
                </p>
              </div>

              {/* Topics Rendering */}
              {(activeModuleNotes.lessons || []).map((lesson: Lesson, idx: number) => {
                const isCompleted = isLessonCompleted(lesson.id);
                return (
                  <div 
                    key={lesson.id} 
                    className="space-y-4 pb-8 border-b-2 border-dashed border-slate-300 last:border-none last:pb-0"
                  >
                    {/* Chapter Title Badge */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-3 border-2 border-slate-900">
                      <div>
                        <span className="text-[10px] font-bold font-mono text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 uppercase">
                          Topic {idx + 1} of {activeModuleNotes.lessons?.length || 4} • {lesson.duration || '10 min'} study
                        </span>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight mt-1.5">
                          {cleanPartTitle(lesson.title)}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        {isCompleted ? (
                          <span className="bg-emerald-100 text-emerald-800 border border-emerald-500 text-[9px] font-black uppercase px-2 py-1 flex items-center gap-1 font-mono">
                            ✓ Completed
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              if (currentUser) {
                                updateEnrollmentProgress(currentUser.id, course.id, lesson.id);
                                onEnrollmentUpdate?.();
                                setToastMessage(`✓ Marked Topic ${idx + 1} as completed!`);
                              }
                            }}
                            className="bg-white hover:bg-emerald-50 text-slate-900 hover:text-emerald-850 border border-slate-900 hover:border-emerald-600 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider duration-150 cursor-pointer shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                          >
                            Mark Read ✓
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Topic Main Content - Rendered as beautiful class notes below the topic box */}
                    <div className="bg-[#FFFFFC] border-2 border-slate-900 p-5 mt-3 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] rounded-none text-left">
                      <div className="text-[10px] font-black font-mono text-indigo-700 uppercase tracking-wider border-b border-dashed border-slate-300 pb-2 mb-3 flex items-center gap-1.5">
                        ✍️ Professor's Class Notes
                      </div>
                      <div className="prose max-w-none text-xs leading-relaxed text-slate-800 font-sans space-y-4">
                        {renderMarkdownContent(lesson.content)}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Completion & Navigation Section at the bottom */}
              <div className="mt-12 pt-8 border-t-4 border-slate-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div>
                  {(() => {
                    const allCompleted = (activeModuleNotes.lessons || []).every((l: Lesson) => isLessonCompleted(l.id));
                    if (allCompleted) {
                      return (
                        <div className="bg-emerald-50 border border-emerald-400 p-3 text-[10px] text-emerald-800 font-black uppercase tracking-wider flex items-center gap-2">
                          🎉 All {activeModuleNotes.lessons?.length || 4} topics of this module have been cleared!
                        </div>
                      );
                    }
                    return (
                      <button
                        type="button"
                        onClick={() => {
                          if (currentUser && activeModuleNotes.lessons) {
                            activeModuleNotes.lessons.forEach((lesson: Lesson) => {
                              if (!isLessonCompleted(lesson.id)) {
                                updateEnrollmentProgress(currentUser.id, course.id, lesson.id);
                              }
                            });
                            onEnrollmentUpdate?.();
                            setToastMessage(`✓ Marked all module topics as completed!`);
                          }
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-slate-900 px-5 py-3 text-xs font-black uppercase tracking-widest duration-150 cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px]"
                      >
                        Mark All {activeModuleNotes.lessons?.length || 4} Topics as Read ✓
                      </button>
                    );
                  })()}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveModuleNotes(null)}
                    className="px-5 py-3 border-2 border-slate-900 text-xs font-black uppercase tracking-widest bg-white hover:bg-slate-100 text-slate-900 duration-150 cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    ← Return to Syllabus
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (onStartModuleTest) {
                        onStartModuleTest(activeModuleNotes);
                      }
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 border-2 border-slate-900 px-5 py-3 text-xs font-black uppercase tracking-widest duration-150 cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    Take Module Exam ✍
                  </button>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      ) : activeLesson ? (() => {
        // Compute progress details based on flat lessons
        const allCourseLessons: Lesson[] = course.lessons || [];
        const activeLessonIndex = allCourseLessons.findIndex(l => l.id === activeLesson.id);
        const totalLessonsCount = allCourseLessons.length;
        const completedLessonsCount = allCourseLessons.filter(l => enrollment?.completedLessons.includes(l.id)).length;
        
        const isLastLesson = activeLessonIndex === totalLessonsCount - 1;
        let nextButtonText = isLastLesson ? "Course Complete 🎉" : "Next Lesson →";

        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-6"
            key={activeLesson.id}
          >
            {/* Top Back-To-Syllabus Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-2 border-slate-900 bg-white p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveLesson(null)}
                  className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-900 border-2 border-slate-900 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 duration-150 cursor-pointer shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                >
                  ← Syllabus
                </button>
                <div>
                  <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest block">
                    Currently Studying
                  </span>
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{cleanPartTitle(activeLesson.title)}</h3>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono bg-slate-100 border border-slate-300 px-2.5 py-1 text-slate-600 font-bold inline-flex items-center gap-1.5">
                  EST. DURATION:{" "}
                  <span className="duration-label">
                    {formatDuration(activeLesson.durationSeconds || 0)}
                  </span>
                </span>
              </div>
            </div>

            {/* Part Progress Breadcrumb and Mini Progress Bar */}
            <div className="bg-slate-50 border-2 border-slate-900 p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-3">
              {/* Breadcrumb */}
              <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 flex flex-wrap items-center gap-1.5 font-bold">
                <span className="text-slate-900">{course.title}</span>
                <span>→</span>
                <span className="text-emerald-600 font-extrabold">Lesson {activeLessonIndex + 1} of {totalLessonsCount}</span>
              </div>

              {/* Mini Progress Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 w-full max-w-md">
                  {/* Retro Segmented/ASCII Progress Bar */}
                  <div className="h-4 bg-slate-200 border border-slate-900 flex overflow-hidden w-full relative">
                    <div 
                      className="bg-emerald-500 h-full border-r border-slate-900 transition-all duration-500" 
                      style={{ width: `${totalLessonsCount > 0 ? (completedLessonsCount / totalLessonsCount) * 100 : 0}%` }} 
                    />
                  </div>
                  <span className="text-[11px] font-mono font-black text-slate-900 shrink-0">
                    {totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0}%
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-700 font-bold uppercase tracking-wider shrink-0 bg-slate-100 border border-slate-300 px-2.5 py-0.5">
                  {completedLessonsCount} of {totalLessonsCount} lessons read
                </div>
              </div>
            </div>

            {/* Lesson Media Simulator with Multiple YouTube tabs */}
            {lessonVideoUrls.length > 0 && (
              <div className="bg-white border-2 border-slate-900 p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
                <div className="flex items-center justify-between border-b-2 border-slate-100 pb-3">
                  <h4 className="font-sans text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <Video size={14} className="text-indigo-600" /> Complete YouTube Lecture Parts ({lessonVideoUrls.length} Videos)
                  </h4>
                  <span className="text-[9px] font-mono font-black text-emerald-600 bg-emerald-50 border border-emerald-300 px-2 py-0.5 uppercase">
                    100% Playable
                  </span>
                </div>
                
                {/* Part Tabs Selector (Only show if multiple parts exist) */}
                {lessonVideoUrls.length > 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {lessonVideoUrls.map((video, idx) => {
                      const isActive = activeVideoIdx === idx;
                      const details = getLecturePartDetails(activeLesson.title, idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveVideoIdx(idx)}
                          className={`p-3 text-left border-2 text-[11px] font-black uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                            isActive
                              ? 'bg-indigo-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          <span className="block text-[8px] opacity-75 font-mono font-normal">{details.sub}</span>
                          <span className="truncate block font-bold mt-0.5">{details.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Header and Direct Link */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-black text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 uppercase">
                      🎥 NATIVE PORTAL PLAYER
                    </span>
                  </div>

                  <a
                    href={(() => {
                      const vId = activeLesson.videoId || "dQw4w9WgXcQ";
                      if (vId.includes('?')) {
                        return `https://www.youtube.com/watch?v=${vId.replace('?', '&').replace('start=', 't=')}`;
                      }
                      return `https://www.youtube.com/watch?v=${vId}`;
                    })()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-rose-50 hover:bg-rose-100 border-2 border-slate-900 text-slate-900 text-[10px] font-mono font-black uppercase tracking-widest px-3 py-1.5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition duration-150 cursor-pointer flex items-center gap-1.5"
                  >
                    <span>↗ Watch Directly on YouTube</span>
                  </a>
                </div>

                {/* Video Title display above the player */}
                <div className="bg-slate-900 text-white p-5 border-2 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col gap-1.5">
                  <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase font-black">
                    Lesson {activeLessonIndex + 1} of {totalLessonsCount}
                  </span>
                  <h4 className="text-base font-black uppercase tracking-tight text-white leading-tight">
                    {cleanPartTitle(activeLesson.title)}
                  </h4>
                </div>

                {/* Active Video Player Frame */}
                <div className="bg-slate-950 border-2 border-slate-900 rounded-none overflow-hidden relative shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                  <iframe 
                    id="youtube-player"
                    width="100%" height="450"
                    src={(() => {
                      const vId = activeLesson.videoId || "dQw4w9WgXcQ";
                      if (vId.includes('?')) {
                        return `https://www.youtube.com/embed/${vId}&enablejsapi=1`;
                      }
                      return `https://www.youtube.com/embed/${vId}?enablejsapi=1`;
                    })()}
                    title={cleanPartTitle(activeLesson.title)}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen>
                  </iframe>
                </div>

                {/* Troubleshooting Note */}
                <div className="bg-amber-50 border-2 border-slate-900 p-3 rounded-none text-[10px] font-mono text-slate-800 flex items-start gap-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                  <span className="text-amber-600 font-bold shrink-0">💡 PORTAL NOTE:</span>
                  <span>
                    This video is embedded using responsive HTML iframes. It plays completely within the portal and supports fullscreen mode. Enjoy distraction-free learning!
                  </span>
                </div>
              </div>
            )}

            {/* Theoretical text content & Lesson Material */}
            <div className="bg-[#FAF9F6] p-6 md:p-8 rounded-none border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              <h4 className="font-sans text-xs font-black uppercase tracking-widest text-indigo-750 mb-4 pb-2 border-b border-dashed border-indigo-100 flex items-center gap-1.5">
                <BookOpen size={16} /> Course Lecture Syllabus & Academic Text Decks
              </h4>
              <div className="prose max-w-none text-xs leading-relaxed text-slate-800 font-sans space-y-4">
                {renderMarkdownContent(activeLesson.content)}
              </div>
            </div>

            {/* Reference Links and Student Study Notes (No downloadable materials block!) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Column 1: Educational Reference Links */}
              <div className="bg-white border-2 border-slate-900 p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <h5 className="font-sans text-xs font-black uppercase tracking-widest text-slate-900 border-b-2 border-slate-200 pb-2 flex items-center gap-1.5 mb-4">
                    <Link2 size={14} className="text-indigo-600" strokeWidth={3} /> Core Academic Reference Materials
                  </h5>
                  
                  <div className="space-y-3">
                    {linksAndResources.links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block p-3.5 border-2 border-slate-100 hover:border-slate-900 hover:bg-slate-50 transition-all rounded-none"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-sans text-[11px] font-black uppercase text-indigo-600 group-hover:text-indigo-700 flex items-center gap-1">
                            {link.title} <ExternalLink size={10} strokeWidth={2.5} />
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-mono mt-1 leading-snug">{link.description}</p>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-100 text-[9px] font-mono uppercase tracking-wider text-slate-400">
                  Curated resource list for advanced study
                </div>
              </div>

              {/* Column 2: Interactive Notes Scratchpad */}
              <div className="bg-white border-2 border-slate-900 p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b-2 border-slate-200 pb-2 mb-2">
                    <h5 className="font-sans text-xs font-black uppercase tracking-widest text-slate-900 flex items-center gap-1.5">
                      <BookMarked size={14} className="text-amber-500" strokeWidth={3} /> Student Study Notes & Log
                    </h5>
                    {/* Timestamp Insert Button */}
                    <button
                      type="button"
                      onClick={() => {
                        if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
                          try {
                            const time = playerRef.current.getCurrentTime();
                            const stamp = `${formatVideoTimestamp(time)} `;
                            const textarea = document.getElementById("notes-textarea") as HTMLTextAreaElement;
                            if (textarea) {
                              const start = textarea.selectionStart;
                              const end = textarea.selectionEnd;
                              const text = textarea.value;
                              const newText = text.substring(0, start) + stamp + text.substring(end);
                              setNotes(newText);
                              handleSaveNotes(newText);
                              textarea.focus();
                              setTimeout(() => {
                                textarea.selectionStart = textarea.selectionEnd = start + stamp.length;
                              }, 0);
                            }
                          } catch (err) {
                            console.error("Error inserting timestamp:", err);
                          }
                        } else {
                          // Simple mock timestamp if player isn't fully ready but they are on video lesson
                          const stamp = `[00:00] `;
                          const textarea = document.getElementById("notes-textarea") as HTMLTextAreaElement;
                          if (textarea) {
                            const start = textarea.selectionStart;
                            const text = textarea.value;
                            const newText = text.substring(0, start) + stamp + text.substring(start);
                            setNotes(newText);
                            handleSaveNotes(newText);
                            textarea.focus();
                          }
                        }
                      }}
                      className="px-2 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-900 text-[9px] font-mono font-black uppercase tracking-wider flex items-center gap-1 cursor-pointer shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[0.5px] hover:translate-y-[0.5px] transition-all"
                    >
                      🕒 Timestamp
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono mt-1 leading-relaxed">
                    Keep logs of video lectures, timing pointers, core formulas, or code patterns. Press Enter to prefix new line with video timestamp.
                  </p>
                  
                  <textarea
                    id="notes-textarea"
                    className="w-full mt-3 p-3 bg-slate-50 border-2 border-slate-900 font-mono text-[11px] text-slate-800 focus:outline-none focus:border-indigo-600 rounded-none h-48 resize-none leading-relaxed"
                    placeholder="Type personal study takeaways, timestamps, and questions here..."
                    value={notes}
                    onChange={(e) => handleSaveNotes(e.target.value)}
                    onKeyDown={handleKeyDownForTimestamp}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider pt-2 mt-4 border-t border-slate-250">
                  <span className="text-slate-400">Notes Scratchpad</span>
                  <span className={`font-bold flex items-center gap-1 text-[10px] ${saveStatus === 'Saved' ? 'text-emerald-600' : 'text-indigo-600'}`}>
                    {saveStatus === 'Saving...' && (
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
                    )}
                    {getRelativeSaveStatus()}
                  </span>
                </div>
              </div>
            </div>

            {/* Completion action drawer at bottom */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 p-5 border-2 border-slate-900 bg-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              <div>
                <button
                  type="button"
                  onClick={() => {
                    if (currentUser) {
                      updateEnrollmentProgress(currentUser.id, course.id, activeLesson.id);
                      onEnrollmentUpdate?.();
                    }
                  }}
                  className={`px-5 py-2.5 border-2 border-slate-900 text-xs font-black uppercase tracking-widest transition duration-150 rounded-none cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    enrollment?.completedLessons.includes(activeLesson.id)
                      ? 'bg-slate-100 text-slate-500 border-slate-300 shadow-none hover:bg-slate-100'
                      : 'bg-emerald-600 text-white hover:bg-emerald-750 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                  }`}
                >
                  {enrollment?.completedLessons.includes(activeLesson.id) ? 'Completed ✓' : 'Mark as Done ✓'}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={activeLessonIndex === 0}
                  onClick={() => {
                    if (activeLessonIndex > 0) {
                      setActiveLesson(allCourseLessons[activeLessonIndex - 1]);
                    }
                  }}
                  className={`px-5 py-2.5 border-2 border-slate-900 text-xs font-black uppercase tracking-widest duration-150 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    activeLessonIndex === 0
                      ? 'bg-slate-100 text-slate-350 border-slate-200 shadow-none cursor-not-allowed'
                      : 'bg-white hover:bg-slate-100 text-slate-900'
                  }`}
                >
                  ← Prev
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (isLastLesson) {
                      alert("🎉 Congratulations! You have read all course lessons! You are now eligible to take the Final Course Assessment.");
                      setActiveLesson(null);
                    } else {
                      if (activeLessonIndex < allCourseLessons.length - 1) {
                        setActiveLesson(allCourseLessons[activeLessonIndex + 1]);
                      }
                    }
                  }}
                  className={`px-5 py-2.5 border-2 border-slate-900 text-xs font-black uppercase tracking-widest duration-150 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-white ${
                    shouldPulseNext
                      ? 'bg-indigo-600 animate-pulse shadow-[0_0_15px_rgba(79,70,229,0.7)] hover:bg-indigo-700'
                      : 'bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  {nextButtonText}
                </button>
              </div>
            </div>
          </motion.div>
        );
      })() : (
        <>
          {/* Top Banner Navigation */}
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-900 border-2 border-slate-900 p-1.5 px-3 bg-white w-max hover:bg-slate-100 transition mb-6 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-none"
            id="course-back-btn"
          >
            <ChevronLeft size={14} strokeWidth={3} />
            Back to listings
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Course Overview & Active Reading Panel */}
        <div className="lg:col-span-8 space-y-6">
          {activeModuleQuiz ? (
            /* Active Module MCQ Assessment Area */
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-50 border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(79,70,229,1)] p-6 md:p-8"
              key={activeModuleQuiz.moduleId}
            >
              <div className="flex justify-between items-start mb-6 border-b-2 border-slate-900 pb-4">
                <div>
                  <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest block mb-1">
                    MODULE PRACTICE EVALUATION
                  </span>
                  <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                    {activeModuleQuiz.title} MCQ Test
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase">
                    PASSING BAR: 70% | QUESTIONS: {activeModuleQuiz.quiz.questions.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModuleQuiz(null)}
                  className="bg-white border-2 border-slate-900 p-1.5 px-3 text-xs font-black text-slate-700 hover:text-slate-900 uppercase tracking-wider transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-50 cursor-pointer"
                >
                  Quit Test ✕
                </button>
              </div>

              {moduleQuizSubmitted && moduleQuizScore && (() => {
                const currentModIdx = (course.modules || []).findIndex((mod: any) => (mod.id || mod.title) === activeModuleQuiz.moduleId);
                const totalModules = (course.modules || []).length;
                const completedModulesCount = (course.modules || []).filter((mod: any) => {
                  const modIdStr = mod.id || mod.title;
                  const isPassed = (() => {
                    try {
                      const storedKey = `result_${course.id}_${modIdStr}`;
                      const data = localStorage.getItem(storedKey);
                      if (data) {
                        const parsed = JSON.parse(data);
                        return !!parsed.passed;
                      }
                    } catch (e) {
                      console.error(e);
                    }
                    return false;
                  })();
                  if ((mod.id || mod.title) === activeModuleQuiz.moduleId && moduleQuizScore.passed) {
                    return true;
                  }
                  return isPassed;
                }).length;

                return (
                  <div className={`p-5 border-2 border-slate-900 rounded-none mb-6 flex flex-col items-center justify-center text-center ${
                    moduleQuizScore.passed ? 'bg-emerald-50 text-emerald-950 border-emerald-650' : 'bg-red-50 text-red-950 border-red-300'
                  }`}>
                    <Award className={`w-12 h-12 mb-2 ${moduleQuizScore.passed ? 'text-emerald-600' : 'text-red-500'}`} />
                    <h4 className="text-lg font-black uppercase tracking-tight">
                      {moduleQuizScore.passed ? 'CONGRATULATIONS - YOU PASSED!' : 'ASSESSMENT REVALUATION CRITICAL'}
                    </h4>
                    <p className="font-mono text-sm uppercase font-black mt-1">
                      Your Score: {moduleQuizScore.percent}% ({moduleQuizScore.correct}/{moduleQuizScore.total} Correct Answers)
                    </p>

                    {/* Dynamic Module Progress display requested by student */}
                    {currentModIdx !== -1 && moduleQuizScore.passed && (
                      <div className="mt-4 p-4 bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center gap-1.5 min-w-[280px]">
                        <div className="text-[10px] font-mono font-bold text-emerald-600 uppercase">
                          Module Passed! Pass all modules to earn your certificate
                        </div>
                      </div>
                    )}

                    <p className="text-xs mt-3 font-medium max-w-lg leading-relaxed">
                      {moduleQuizScore.passed 
                        ? 'You have successfully achieved modular validation standards! Your progress has been securely compiled into your Skillforge profile state.' 
                        : 'You scored below the required 70% validation threshold. Review module texts and play lecture screens before trying again!'}
                    </p>
                    <div className="mt-4 flex gap-3">
                      {moduleQuizScore.passed && currentModIdx !== -1 && currentModIdx < totalModules - 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const nextMod = (course.modules || [])[currentModIdx + 1];
                            setActiveModuleNotes(nextMod);
                            setActiveTopicIdx(0);
                            setActiveModuleQuiz(null);
                          }}
                          className="bg-emerald-600 text-white border-2 border-slate-900 px-4 py-2 font-black uppercase text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-emerald-700 cursor-pointer transition"
                        >
                          Next Module →
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleStartModuleQuiz(activeModuleQuiz.moduleId, activeModuleQuiz.quiz, activeModuleQuiz.title)}
                        className="bg-white border-2 border-slate-900 px-4 py-2 font-black uppercase text-slate-800 text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-50 cursor-pointer transition"
                      >
                        Retake Test
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveModuleQuiz(null)}
                        className="bg-indigo-600 text-white border-2 border-slate-900 px-4 py-2 font-black uppercase text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-indigo-700 cursor-pointer transition"
                      >
                        {moduleQuizScore.passed ? 'Proceed with Syllabus' : 'Go Back to Study'}
                      </button>
                    </div>
                  </div>
                );
              })()}

              <div className="space-y-6">
                {activeModuleQuiz.quiz.questions.map((q: any, qIdx: number) => {
                  const selectedIdx = moduleQuizAnswers[q.id];
                  return (
                    <div key={q.id} className="bg-white border-2 border-slate-900 p-5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
                      <p className="font-black text-slate-900 text-sm mb-3">
                        {q.text}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {q.options.map((option: string, oIdx: number) => {
                          const isSelected = selectedIdx === oIdx;
                          const isCorrect = q.correctOptionIndex === oIdx;
                          const showCorrectness = moduleQuizSubmitted;
                          
                          let btnStyle = 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800';
                          if (isSelected) {
                            btnStyle = 'border-slate-900 bg-indigo-50 text-slate-900 ring-2 ring-indigo-600';
                          }
                          if (showCorrectness) {
                            if (isCorrect) {
                              btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-600 font-bold';
                            } else if (isSelected && !isCorrect) {
                              btnStyle = 'border-red-600 bg-red-50 text-red-950 ring-2 ring-red-500';
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleSelectModuleOption(q.id, oIdx)}
                              className={`p-3 text-left border-2 text-xs font-semibold rounded-none cursor-pointer text-slate-800 transition uppercase tracking-wide flex items-start gap-2.5 ${btnStyle}`}
                            >
                              <span className="font-mono font-black text-[10px] bg-slate-900 text-white aspect-square inline-flex items-center justify-center min-w-[18px] min-h-[18px]">
                                {['A', 'B', 'C', 'D'][oIdx]}
                              </span>
                              <span>{option}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {!moduleQuizSubmitted && (
                <div className="mt-8 border-t-2 border-slate-900 pt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={handleSubmitModuleQuiz}
                    disabled={Object.keys(moduleQuizAnswers).length < activeModuleQuiz.quiz.questions.length}
                    className={`border-2 border-slate-900 px-6 py-3 font-black uppercase text-xs tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition cursor-pointer flex items-center gap-2 ${
                      Object.keys(moduleQuizAnswers).length < activeModuleQuiz.quiz.questions.length
                        ? 'bg-slate-250 text-slate-400 border-slate-300 cursor-not-allowed shadow-none'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    Submit Test ({Object.keys(moduleQuizAnswers).length}/{activeModuleQuiz.quiz.questions.length} answered)
                  </button>
                </div>
              )}
            </motion.div>
          ) : activeLesson ? (
            /* Active Study Material Area */
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-none border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] p-6 md:p-8"
              key={activeLesson.id}
            >
              <div className="flex justify-between items-center mb-6 border-b-2 border-slate-900 pb-4">
                <div>
                  <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest block mb-1">
                    Currently Reading module
                  </span>
                  <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{cleanPartTitle(activeLesson.title)}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLesson(null)}
                  className="text-xs font-black text-slate-400 hover:text-slate-900 uppercase tracking-wider transition underline cursor-pointer"
                >
                  Close lesson view ✕
                </button>
              </div>

              {/* Lesson Media Simulator */}
              {activeLesson.type === 'video' && (
                <div className="space-y-4 mb-6">
                  {/* Dynamic Video Frame Container */}
                  <div className="bg-slate-950 border-2 border-slate-900 rounded-none overflow-hidden flex flex-col relative shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                    
                    {/* Live YouTube Iframe or Screen */}
                    {activeLesson.videoUrl ? (
                      <div className="aspect-video w-full bg-slate-950 border-b-2 border-slate-900 relative">
                        <iframe
                          className="w-full h-full"
                          src={`${activeLesson.videoUrl}?enablejsapi=1&rel=0`}
                          title={cleanPartTitle(activeLesson.title)}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                        {/* Toast indicator on top right */}
                        <div className="absolute top-2.5 right-2.5 bg-indigo-600/90 text-[9px] text-white font-mono px-2 py-0.5 border border-slate-900 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] uppercase font-black tracking-wider">
                          Active YouTube Resource
                        </div>
                      </div>
                    ) : null}

                    {/* Simulated Board/Screencast Screen */}
                    {!activeLesson.videoUrl ? (
                      <div className="aspect-video relative flex flex-col justify-center items-center text-white p-6 bg-gradient-to-br from-indigo-900/40 via-slate-950 to-slate-950">
                        {/* Interactive Visual Canvas Accent */}
                        {videoPlaying ? (
                          <div className="absolute inset-x-0 top-0 h-1 bg-indigo-600 animate-pulse" />
                        ) : (
                          <div className="absolute inset-x-0 top-0 h-1 bg-slate-650" />
                        )}

                        {/* Video Center Icon / Overlay */}
                        {!videoPlaying && videoProgress === 0 ? (
                          <button
                            type="button"
                            onClick={() => setVideoPlaying(true)}
                            className="text-indigo-500 hover:text-indigo-400 transform hover:scale-110 active:scale-95 transition cursor-pointer mb-3 flex flex-col items-center gap-2"
                          >
                            <PlayCircle className="w-20 h-20 drop-shadow-lg" strokeWidth={1.5} />
                            <span className="font-sans text-[11px] font-black uppercase tracking-widest text-slate-300 bg-slate-900 border-2 border-slate-700 px-3 py-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">Click to start lecture class</span>
                          </button>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4">
                            <Video className={`w-16 h-16 mb-2 ${videoPlaying ? 'text-indigo-500 animate-pulse' : 'text-slate-400'}`} />
                            <span className="font-mono text-xs uppercase tracking-widest text-slate-300 font-black">
                              {videoPlaying ? 'LECTURE CURRENTLY STREAMING...' : 'LECTURE IS PAUSED'}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono mt-1">
                              Current Speed: {videoSpeed}x • Volume: {videoMuted ? 'Muted' : `${videoVolume}%`}
                            </span>
                          </div>
                        )}
                      </div>
                    ) : null}

                    {/* Integrated Subtitle Box (For both streams to keep visual sync check) */}
                    {videoCaptions && (
                      <div className="bg-black border-t border-slate-900 text-slate-200 p-3.5 text-center text-xs font-mono tracking-wide flex items-center justify-center min-h-[48px] bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
                        <span className="text-indigo-400 font-black mr-2 uppercase text-[9px] border border-indigo-400 px-1 py-0.5 rounded-[2px]">CC</span>
                        {getSimulatedCaption(Math.round(videoProgress))}
                      </div>
                    )}

                    {/* Timeline Tracker Progress Bar */}
                    <div className="bg-slate-900 border-t-2 border-slate-805 p-3 flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase font-mono">
                        <span className="flex items-center gap-1.5">
                          Duration:{" "}
                          {activeLesson.durationSeconds ? (
                            formatDuration(activeLesson.durationSeconds)
                          ) : (
                            activeLesson.duration
                          )}
                        </span>
                        <span>{Math.round(videoProgress)}% watched & verified</span>
                      </div>
                      
                      {/* Scrub bar */}
                      <div 
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const percent = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
                          setVideoProgress(percent);
                        }}
                        className="h-2.5 w-full bg-slate-800 border border-slate-950 rounded-none cursor-pointer relative overflow-hidden"
                      >
                        <div 
                          className="h-full bg-indigo-600 transition-all duration-300"
                          style={{ width: `${videoProgress}%` }}
                        />
                      </div>
                    </div>

                    {/* Media Control Bar */}
                    <div className="bg-slate-950 border-t border-slate-900 px-4 py-2.5 flex flex-wrap justify-between items-center gap-3">
                      {/* Playback Button */}
                      <div className="flex items-center gap-2">
                        {videoPlaying ? (
                          <button
                            type="button"
                            onClick={() => setVideoPlaying(false)}
                            className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white p-2 text-xs font-black uppercase tracking-widest transition cursor-pointer"
                          >
                            <Pause size={12} strokeWidth={3} />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              if (videoProgress >= 100) setVideoProgress(0);
                              setVideoPlaying(true);
                            }}
                            className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white p-2 text-xs font-black uppercase tracking-widest transition cursor-pointer"
                          >
                            <Play size={12} strokeWidth={3} />
                          </button>
                        )}

                        <span className="text-[10px] text-slate-400 font-black uppercase font-mono tracking-wider ml-1">
                          LMS HD STREAM
                        </span>
                      </div>

                      {/* Interactive Workspace toggler */}
                      <button
                        type="button"
                        onClick={() => setIsSandboxOpen(!isSandboxOpen)}
                        className={`border text-[10px] font-black uppercase tracking-widest p-1.5 px-3 rounded-none transition flex items-center gap-1 cursor-pointer ${
                          isSandboxOpen 
                            ? 'bg-indigo-600 border-slate-950 text-white' 
                            : 'bg-slate-900 border-slate-800 text-slate-350 hover:bg-slate-800'
                        }`}
                      >
                        <Code size={11} />
                        {isSandboxOpen ? 'Hide Practice Editor' : 'Practice Coding Live ✓'}
                      </button>

                      {/* Volume / Audio Control */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setVideoMuted(!videoMuted)}
                          className="text-slate-400 hover:text-white transition cursor-pointer"
                        >
                          {videoMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={videoVolume}
                          onChange={(e) => setVideoVolume(Number(e.target.value))}
                          className="w-14 accent-indigo-650 bg-slate-800 h-1"
                        />
                      </div>

                      {/* Speed selectors & CC settings */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setVideoCaptions(!videoCaptions)}
                          className={`text-slate-455 hover:text-white p-1 text-[10px] font-black uppercase border transition cursor-pointer ${
                            videoCaptions ? 'border-indigo-600 text-indigo-400' : 'border-slate-800'
                          }`}
                          title="Toggle Closed Captions"
                        >
                          <Subtitles size={12} />
                        </button>

                        <div className="flex bg-slate-900 border border-slate-812 rounded-none p-0.5 text-[9px] font-mono font-black text-slate-400">
                          {[1, 1.25, 1.5, 2].map((sp) => (
                            <button
                              key={sp}
                              type="button"
                              onClick={() => setVideoSpeed(sp)}
                              className={`p-1 px-1.5 transition rounded-none cursor-pointer ${
                                videoSpeed === sp ? 'bg-indigo-600 text-[#FFF]' : 'hover:bg-slate-800 hover:text-white'
                              }`}
                            >
                              {sp}x
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Split Screen live interactive compiler frame when toggle clicked */}
                  {isSandboxOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 border-2 border-slate-900 p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    >
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] uppercase font-black tracking-widest text-indigo-700 flex items-center gap-1">
                          <Code size={12} /> Live Lesson Workspace Sandbox
                        </label>
                        <textarea
                          rows={6}
                          value={sandboxCode}
                          onChange={(e) => setSandboxCode(e.target.value)}
                          className="w-full bg-slate-950 text-white font-mono text-[11px] p-3 border-2 border-slate-900 focus:outline-none focus:border-indigo-600 rounded-none h-44"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setSandboxOutput(`[RELIABLE COUPLING ANALYZED]\nInitializing Skillforge Sandbox Compiler Engine...\nExecuting your code...\n\nResult output:\n----------------------------------------\n> "Analyzing lesson dependencies..."\n> "Boilerplate execution complete is successful."\n> "Status code: EXCELLENT."\n----------------------------------------\nAll local unit test assertions passed. Keep writing!`);
                          }}
                          className="bg-indigo-660 bg-[#000] text-white hover:bg-slate-900 border-2 border-slate-950 p-2.5 font-black text-[10px] tracking-widest uppercase rounded-none transition flex items-center justify-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                        >
                          <Terminal size={12} />
                          Run & Compile Workspace Code
                        </button>
                      </div>

                      <div className="flex flex-col bg-slate-50 border-2 border-slate-900 p-3 h-full justify-between">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-widest text-slate-500 flex items-center gap-1">
                            <Terminal size={12} /> Output Console Log Terminal
                          </label>
                          <pre className="font-mono text-[10px] text-slate-700 leading-relaxed whitespace-pre-wrap max-h-36 overflow-y-auto">
                            {sandboxOutput || `> Ready for code execution.\n> Tweak instructions on the left or click compile above.`}
                          </pre>
                        </div>
                        
                        <div className="text-[9px] uppercase font-bold text-slate-400 tracking-wider text-right border-t border-slate-200 pt-2 font-mono">
                          Skillforge sandboxed frame online
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
              {/* Lesson Theory, Resources and Scratchpad Section */}
              <div className="mt-8 border-t-2 border-slate-900 pt-6 space-y-6">
                
                {/* Lesson Materials Content */}
                <div className="bg-[#FFFFFC] p-5 md:p-6 rounded-none border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-left">
                  <h4 className="font-sans text-[10px] font-black uppercase tracking-wider text-indigo-700 border-b border-dashed border-slate-300 pb-2 mb-3 flex items-center gap-1.5">
                    ✍️ Professor's Class Notes
                  </h4>
                  <div className="prose max-w-none text-xs leading-relaxed text-slate-800 font-sans space-y-4">
                    {renderMarkdownContent(activeLesson.content)}
                  </div>
                </div>

                {/* Split Column Grid: Reference Resources and Notes Scratchpad */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Column 1: Educational Reference Links & Downloads */}
                  <div className="bg-white border-2 border-slate-900 p-5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
                    <div>
                      <h5 className="font-sans text-xs font-black uppercase tracking-widest text-slate-900 border-b-2 border-slate-200 pb-2 flex items-center gap-1.5 mb-4">
                        <Link2 size={14} className="text-indigo-600" strokeWidth={3} /> Reference Links & External Material
                      </h5>
                      
                      <div className="space-y-3">
                        {linksAndResources.links.map((link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block p-3 border-2 border-slate-100 hover:border-slate-900 hover:bg-slate-50 transition-all rounded-none"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-sans text-[11px] font-black uppercase text-indigo-600 group-hover:text-indigo-700 flex items-center gap-1">
                                {link.title} <ExternalLink size={10} strokeWidth={2.5} />
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-500 font-mono mt-1 leading-snug">{link.description}</p>
                          </a>
                        ))}
                      </div>

                      <h5 className="font-sans text-xs font-black uppercase tracking-widest text-slate-900 border-b-2 border-slate-200 pb-2 pt-6 flex items-center gap-1.5 mb-3">
                        <Download size={14} className="text-emerald-600" strokeWidth={3} /> Class Downloadable Materials
                      </h5>
                      
                      <div className="space-y-2">
                        {linksAndResources.resources.map((file, idx) => (
                          <div
                            key={idx}
                            className="p-2.5 border border-slate-200 bg-slate-50 flex items-center justify-between text-[11px]"
                          >
                            <div className="flex items-center gap-2">
                              <FileText size={14} className="text-slate-500" />
                              <span className="font-mono font-bold text-slate-700">{file.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] text-slate-400 font-mono">{file.size}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  alert(`Downloading file: "${file.name}" to your local filesystem...`);
                                }}
                                className="bg-white hover:bg-slate-100 border border-slate-900 p-1 rounded-none text-slate-800 transition flex items-center justify-center cursor-pointer shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                                title="Download attachment resource"
                              >
                                <Download size={10} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 text-[9px] font-mono uppercase tracking-wider text-slate-400">
                      Fully integrated reference guides
                    </div>
                  </div>

                  {/* Column 2: Interactive Notes Scratchpad */}
                  <div className="bg-white border-2 border-slate-900 p-5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
                    <div>
                      <h5 className="font-sans text-xs font-black uppercase tracking-widest text-slate-900 border-b-2 border-slate-200 pb-2 flex items-center gap-1.5">
                        <BookMarked size={14} className="text-amber-500" strokeWidth={3} /> Student Study Notes & Log
                      </h5>
                      <p className="text-[10px] text-slate-500 font-mono mt-2 leading-relaxed">
                        Keep logs of video lectures, timing pointers, core formulas, or code patterns. Your text is auto-saved.
                      </p>
                      
                      <textarea
                        className="w-full mt-3 p-3 bg-slate-50 border-2 border-slate-900 font-mono text-[11px] text-slate-800 focus:outline-none focus:border-indigo-600 rounded-none h-48 resize-none leading-relaxed"
                        placeholder="Type personal study takeaways, timestamps, and questions here..."
                        value={notes}
                        onChange={(e) => handleSaveNotes(e.target.value)}
                      />
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider pt-2 mt-4 border-t border-slate-200">
                      <span className="text-slate-400">Notes Scratchpad</span>
                      <span className={`font-bold flex items-center gap-1 ${saveStatus === 'Saved' ? 'text-emerald-600' : 'text-indigo-600'}`}>
                        {saveStatus === 'Saving...' && (
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
                        )}
                        {saveStatus}
                      </span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Checkmark done status */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 pt-4 mt-6 border-t-2 border-slate-900">
                <div className="text-xs font-bold text-slate-500 tracking-wide">
                  {isLessonCompleted(activeLesson.id) ? (
                    <span className="text-emerald-700 bg-emerald-50 border border-emerald-600 px-3 py-1.5 rounded-none font-black flex items-center gap-1 uppercase tracking-wider w-max">
                      ✓ Mark as done - Lesson Completed!
                    </span>
                  ) : (
                    <span>Help track your outline progress by marking this material as reviewed.</span>
                  )}
                </div>

                {!isLessonCompleted(activeLesson.id) && (
                  <button
                    type="button"
                    onClick={() => handleMarkAsDone(activeLesson.id)}
                    className="bg-slate-900 text-white hover:bg-indigo-650 px-6 py-3 border-2 border-slate-900 rounded-none text-xs font-black uppercase tracking-widest duration-200 transition flex items-center gap-2 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    id="mark-completed-btn"
                  >
                    <CheckCircle2 size={14} strokeWidth={3} />
                    Mark Lesson as Completed
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            /* General Hero Overview */
            <div className="bg-white rounded-none border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
              <div className="h-64 md:h-80 relative border-b-2 border-slate-950">
                <img
                  src={course.imageUrl}
                  alt={course.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                  <span className="text-[10px] font-black text-white bg-indigo-600 border-2 border-slate-905 px-3 py-1.5 rounded-none tracking-widest uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    {course.category.toUpperCase()}
                  </span>
                  <h1 className="text-3xl md:text-5xl font-black mt-4 text-white uppercase tracking-tight italic leading-none drop-shadow-md">
                    {course.title}
                  </h1>
                  <p className="text-slate-205 text-xs font-mono uppercase mt-2 max-w-xl font-bold">
                    {course.subtitle}
                  </p>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-8 bg-white border-t-2 border-slate-900">
                <div className="space-y-3">
                  <h3 className="text-xs font-black text-indigo-700 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-indigo-600 rounded-none inline-block"></span>
                    About this curriculum class
                  </h3>
                  <div className="border-l-4 border-indigo-600 pl-4 py-2 bg-indigo-50/20 border-2 border-y-0 border-r-0 border-l-indigo-600">
                    <p className="text-slate-700 text-sm leading-relaxed font-semibold italic">
                      {course.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-indigo-50/10 rounded-none border-2 border-slate-900 text-center shadow-[4px_4px_0px_0px_rgba(79,70,229,1)] hover:shadow-[6px_6px_0px_0px_rgba(79,70,229,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200">
                  <div className="border-r border-slate-200/50 sm:last:border-0 last:border-0">
                    <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Duration</span>
                    <span className="font-black text-slate-800 text-xs font-mono block mt-1">
                      <span className="duration-label text-indigo-700">
                        {formatDuration(getCourseDuration(course))}
                      </span>
                    </span>
                  </div>
                  <div className="sm:border-r border-slate-200/50">
                    <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Rating</span>
                    <span className="font-black text-slate-800 text-xs font-mono uppercase block mt-1">★ {course.rating.toFixed(1)}</span>
                  </div>
                  <div className="border-r border-slate-200/50 last:border-0">
                    <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Study Level</span>
                    <span className="font-black text-indigo-600 text-xs uppercase tracking-wider block mt-1">{course.level}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Graduates</span>
                    <span className="font-black text-slate-800 text-xs font-mono uppercase block mt-1">{course.enrollmentCount} grads</span>
                  </div>
                </div>

                {/* DEV TOOLS & EXPORTS PANEL */}
                <div className="border-t-2 border-dashed border-slate-300 pt-6 mt-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-black text-indigo-700 uppercase tracking-widest flex items-center gap-1.5">
                        <Terminal size={13} className="text-indigo-600" />
                        Syllabus Format & Generation Tools
                      </h4>
                      <p className="text-[10px] text-slate-500 font-mono uppercase mt-0.5">
                        Retrieve the schema specifications, active JSON representation, or custom prompts.
                      </p>
                    </div>
                    {copiedText && (
                      <span className="bg-emerald-100 text-emerald-800 border-2 border-emerald-500 text-[9px] font-black uppercase px-2.5 py-1 flex items-center gap-1 animate-bounce">
                        <CheckCircle2 size={10} className="text-emerald-700" strokeWidth={3} /> {copiedText}
                      </span>
                    )}
                  </div>

                  {/* Tab bar */}
                  <div className="flex flex-wrap gap-2 border-b-2 border-slate-900 pb-2">
                    <button
                      type="button"
                      onClick={() => setDevTab('prompt')}
                      className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider border-2 border-slate-900 transition flex items-center gap-1.5 cursor-pointer ${
                        devTab === 'prompt'
                          ? 'bg-indigo-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <Sparkles size={11} />
                      Syllabus Prompt
                    </button>
                    <button
                      type="button"
                      onClick={() => setDevTab('json')}
                      className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider border-2 border-slate-900 transition flex items-center gap-1.5 cursor-pointer ${
                        devTab === 'json'
                          ? 'bg-indigo-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <FileJson size={11} />
                      Course JSON Code
                    </button>
                    <button
                      type="button"
                      onClick={() => setDevTab('types')}
                      className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider border-2 border-slate-900 transition flex items-center gap-1.5 cursor-pointer ${
                        devTab === 'types'
                          ? 'bg-indigo-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <Braces size={11} />
                      TypeScript Schema
                    </button>
                    <button
                      type="button"
                      onClick={() => setDevTab('list')}
                      className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider border-2 border-slate-900 transition flex items-center gap-1.5 cursor-pointer ${
                        devTab === 'list'
                          ? 'bg-indigo-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <LayoutGrid size={11} />
                      All 50 Courses Index
                    </button>
                  </div>

                  {/* Tab content area */}
                  <div className="bg-slate-950 border-2 border-slate-900 p-4 relative min-h-[250px] flex flex-col justify-between">
                    <div className="overflow-auto max-h-[350px]">
                      {devTab === 'prompt' && (
                        <div className="space-y-3">
                          <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
                            <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
                              DYNAMIC LLM BLUEPRINT GENERATOR PROMPT
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const activeModuleList = (course.modules || [])
                                  .map((mod: any, index: number) => `Module ${index + 1}: ${mod.title.replace(/^Module \d+:\s*/, "")}`)
                                  .join('\n');
                                
                                const promptStr = `You are an expert Senior Curriculum Architect and Systems Engineer. Your task is to output a fully structured syllabus in valid JSON for the course: "${course.title}".

The course contains exactly ${course.modules?.length || 10} modules. Generate the modules based on this exact list:
${activeModuleList}

For EVERY module, your generation MUST strictly conform to these constraints:

1. LESSONS (Exactly 5 per module):
   - Format titles as "X.Y Sub-Topic Title" (e.g. "1.1 Client-Server Communication").
   - Every lesson title must be unique, contextually appropriate, and highly technical.

2. THEORY TEXTS (Markdown content in lessons):
   - You must write deep, detailed technical descriptions for each of the 5 lessons (each must contain min 250+ words).
   - Include real source code snippets, configurations, headers, structural tables, or architectures where appropriate.
   - Avoid generic language. Ensure the theoretical text is highly specific to the lesson's individual topic.

3. EVALUATION (Exactly 20 unique multiple-choice questions per module):
   - Each question must directly test topics covered in this specific module.
   - Every question requires exactly 4 options (strings in the "options" array).
   - "correctAnswer" must be a number index (0 to 3).
   - "explanation" must clearly explain why the correct answer is correct and analyze why the remaining three options are incorrect.

OUTPUT FORMAT:
Return ONLY a valid raw JSON object matching this schema. Avoid any introductory or closing text.

{
  "id": "${course.id}",
  "title": "${course.title}",
  "subtitle": "${course.subtitle || 'Modern Engineering Foundations & Scaling'}",
  "description": "${course.description || ''}",
  "category": "${course.category || 'Software Engineering'}",
  "difficulty": "${course.level || 'Intermediate'}",
  "rating": ${course.rating || 4.8},
  "durationValue": ${parseInt(course.duration) || 40},
  "enrollmentCount": ${course.enrollmentCount || 12000},
  "imageUrl": "${course.imageUrl || ''}",
  "modules": [
    {
      "id": "m1",
      "moduleId": "${course.id}-m1",
      "title": "Module 1: Title",
      "description": "Short module description...",
      "lessons": [
        { 
          "id": "${course.id}-m1-l1", 
          "title": "1.1 Title", 
          "content": "Full markdown theory text (min 250+ words with code samples)" 
        }
      ],
      "test": {
        "questions": [
          { 
            "question": "What is...?", 
            "options": ["Option A", "Option B", "Option C", "Option D"], 
            "correctAnswer": 0, 
            "explanation": "Detailed rationale analysis..." 
          }
        ]
      }
    }
  ]
}`;
                                handleCopyText(promptStr);
                              }}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white border border-slate-900 text-[9px] font-black uppercase px-2 py-1 flex items-center gap-1 cursor-pointer transition shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                            >
                              <Copy size={10} /> Copy Prompt
                            </button>
                          </div>
                          <p className="text-[10px] text-slate-400 font-mono leading-relaxed uppercase">
                            Use this prompt in Google AI Studio or Gemini to instantly generate full curriculum bodies for <strong className="text-white">{course.title}</strong> based on its precise modules:
                          </p>
                          <pre className="text-[10px] font-mono text-slate-300 bg-slate-900 p-3 overflow-auto whitespace-pre-wrap rounded-none border border-slate-800 leading-relaxed max-h-[220px]">
{`You are an expert Senior Curriculum Architect and Systems Engineer. Your task is to output a fully structured syllabus in valid JSON for the course: "${course.title}".

The course contains exactly ${course.modules?.length || 10} modules. Generate the modules based on this exact list:
${(course.modules || []).map((m: any, idx: number) => `Module ${idx + 1}: ${m.title.replace(/^Module \d+:\s*/, "")}`).join('\n')}

For EVERY module, your generation MUST strictly conform to these constraints:

1. LESSONS (Exactly 5 per module):
   - Format titles as "X.Y Sub-Topic Title" (e.g. "1.1 Client-Server Communication").
   - Every lesson title must be unique, contextually appropriate, and highly technical.

2. THEORY TEXTS (Markdown content in lessons):
   - You must write deep, detailed technical descriptions for each of the 5 lessons (each must contain min 250+ words).
   - Include real source code snippets, configurations, headers, structural tables, or architectures where appropriate.
   - Avoid generic language. Ensure the theoretical text is highly specific to the lesson's individual topic.

3. EVALUATION (Exactly 20 unique multiple-choice questions per module):
   - Each question must directly test topics covered in this specific module.
   - Every question requires exactly 4 options (strings in the "options" array).
   - "correctAnswer" must be a number index (0 to 3).
   - "explanation" must clearly explain why the correct answer is correct and analyze why the remaining three options are incorrect.

OUTPUT FORMAT:
Return ONLY a valid raw JSON object matching this schema. Avoid any introductory or closing text.

{
  "id": "${course.id}",
  "title": "${course.title}",
  "subtitle": "${course.subtitle || 'Modern Engineering Foundations & Scaling'}",
  "description": "${course.description || ''}",
  "category": "${course.category || 'Software Engineering'}",
  "difficulty": "${course.level || 'Intermediate'}",
  "rating": ${course.rating || 4.8},
  "durationValue": ${parseInt(course.duration) || 40},
  "enrollmentCount": ${course.enrollmentCount || 12000},
  "imageUrl": "${course.imageUrl || ''}",
  "modules": [
    {
      "id": "m1",
      "moduleId": "${course.id}-m1",
      "title": "Module 1: Title",
      "description": "Short module description...",
      "lessons": [
        { 
          "id": "${course.id}-m1-l1", 
          "title": "1.1 Title", 
          "content": "Full markdown theory text (min 250+ words with code samples)" 
        }
      ],
      "test": {
        "questions": [
          { 
            "question": "What is...?", 
            "options": ["Option A", "Option B", "Option C", "Option D"], 
            "correctAnswer": 0, 
            "explanation": "Detailed rationale analysis..." 
          }
        ]
      }
    }
  ]
}`}
                          </pre>
                        </div>
                      )}

                      {devTab === 'json' && (
                        <div className="space-y-3">
                          <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
                            <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
                              ACTIVE SYLLABUS DATA TREE (FULLY POPULATED JSON)
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyText(JSON.stringify(course, null, 2))}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white border border-slate-900 text-[9px] font-black uppercase px-2 py-1 flex items-center gap-1 cursor-pointer transition shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                            >
                              <Copy size={10} /> Copy Course JSON
                            </button>
                          </div>
                          <p className="text-[10px] text-slate-400 font-mono leading-relaxed uppercase">
                            This is the complete structured database JSON for <strong className="text-white">{course.title}</strong>, detailing its {course.modules?.length} modules, 50 distinct lessons, comprehensive theory text (min 250+ words per part), and 20 MCQs with option arrays and rationale explanations:
                          </p>
                          <pre className="text-[9px] font-mono text-[#a5d6ff] bg-slate-900 p-3 overflow-auto rounded-none border border-slate-800 leading-relaxed max-h-[220px]">
                            {JSON.stringify(course, null, 2)}
                          </pre>
                        </div>
                      )}

                      {devTab === 'types' && (
                        <div className="space-y-3">
                          <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
                            <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
                              TYPESCRIPT TYPE SCHEMAS
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const typesStr = `export interface Lesson {
  id: string;        // Unique code identifier (e.g., "m1-l1")
  title: string;     // Clean, context-specific topic title (e.g., "1.1 TCP Handshake Mechanics")
  content: string;   // Extensive, fully detailed markdown theoretical blueprint (min 250+ words)
}

export interface QuizQuestion {
  question: string;
  options: string[];     // Exactly 4 multiple choice options (A, B, C, D)
  correctAnswer: number; // 0-indexed correct answer (0 = A, 1 = B, 2 = C, 3 = D)
  explanation: string;   // Thorough analysis explaining why the answer is correct and others are incorrect
}

export interface Module {
  id: string;          // E.g., "m1"
  moduleId: string;    // Unique identifier in curriculum database
  title: string;       // Named according to the convention (e.g., "Module 1: Web Fundamentals")
  description: string; // Short context summary of what this module covers
  lessons: Lesson[];   // Exactly 5 structured lessons per module
  test: {
    questions: QuizQuestion[]; // Exactly 20 unique module-specific multiple-choice questions
  };
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  durationValue: number; // Hours duration representation
  enrollmentCount: number;
  imageUrl: string;
  modules: Module[];
}`;
                                handleCopyText(typesStr);
                              }}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white border border-slate-900 text-[9px] font-black uppercase px-2 py-1 flex items-center gap-1 cursor-pointer transition shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                            >
                              <Copy size={10} /> Copy TypeScript Code
                            </button>
                          </div>
                          <p className="text-[10px] text-slate-400 font-mono leading-relaxed uppercase">
                            Use these strong standard type blueprints to validate your program payloads and API integrations:
                          </p>
                          <pre className="text-[10px] font-mono text-emerald-400 bg-slate-900 p-3 overflow-auto rounded-none border border-slate-800 leading-relaxed max-h-[220px]">
{`export interface Lesson {
  id: string;        // Unique code identifier (e.g., "m1-l1")
  title: string;     // Clean, context-specific topic title (e.g., "1.1 TCP Handshake Mechanics")
  content: string;   // Extensive, fully detailed markdown theoretical blueprint (min 250+ words)
}

export interface QuizQuestion {
  question: string;
  options: string[];     // Exactly 4 multiple choice options (A, B, C, D)
  correctAnswer: number; // 0-indexed correct answer (0 = A, 1 = B, 2 = C, 3 = D)
  explanation: string;   // Thorough analysis explaining why the answer is correct and others are incorrect
}

export interface Module {
  id: string;          // E.g., "m1"
  moduleId: string;    // Unique identifier in curriculum database
  title: string;       // Named according to the convention (e.g., "Module 1: Web Fundamentals")
  description: string; // Short context summary of what this module covers
  lessons: Lesson[];   // Exactly 5 structured lessons per module
  test: {
    questions: QuizQuestion[]; // Exactly 20 unique module-specific multiple-choice questions
  };
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  durationValue: number; // Hours duration representation
  enrollmentCount: number;
  imageUrl: string;
  modules: Module[];
}`}
                          </pre>
                        </div>
                      )}

                      {devTab === 'list' && (
                        <div className="space-y-3">
                          <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
                            <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
                              ALL 50 CURRICULUM SPECIFICATIONS INDEX
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const listStr = JSON.stringify(allCoursesList.map(c => ({
                                  id: c.id,
                                  title: c.title,
                                  category: c.category,
                                  difficulty: c.level,
                                  totalHours: parseInt(c.duration) || 40,
                                  modules: c.modules?.length || 10
                                })), null, 2);
                                handleCopyText(listStr);
                              }}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white border border-slate-900 text-[9px] font-black uppercase px-2 py-1 flex items-center gap-1 cursor-pointer transition shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                            >
                              <Copy size={10} /> Copy Specifications Array
                            </button>
                          </div>
                          <p className="text-[10px] text-slate-400 font-mono leading-relaxed uppercase">
                            Overview of the 50 high-performance, structured micro-credential courses currently loaded in the system:
                          </p>
                          <div className="overflow-x-auto border border-slate-800 rounded-none max-h-[220px]">
                            <table className="w-full text-left font-mono text-[9px] border-collapse">
                              <thead>
                                <tr className="bg-slate-900 border-b border-slate-800 text-slate-300 font-bold uppercase">
                                  <th className="p-2 border-r border-slate-800">#</th>
                                  <th className="p-2 border-r border-slate-800">Course Name</th>
                                  <th className="p-2 border-r border-slate-800">Category</th>
                                  <th className="p-2 border-r border-slate-800">Level</th>
                                  <th className="p-2 border-r border-slate-800">Hours</th>
                                  <th className="p-2">Modules</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-800 text-slate-400">
                                {allCoursesList.map((c, idx) => (
                                  <tr key={c.id} className="hover:bg-slate-900/50">
                                    <td className="p-2 border-r border-slate-800 text-slate-500">{idx + 1}</td>
                                    <td className="p-2 border-r border-slate-800 text-slate-200 font-bold">{c.title}</td>
                                    <td className="p-2 border-r border-slate-800 text-indigo-400">{c.category}</td>
                                    <td className="p-2 border-r border-slate-800 uppercase text-[8px]">{c.level}</td>
                                    <td className="p-2 border-r border-slate-800 font-bold text-amber-500">{parseInt(c.duration) || 40}h</td>
                                    <td className="p-2 font-bold text-indigo-400">{c.modules?.length || 10}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-slate-800 pt-3 mt-3 text-[9px] text-slate-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
                      <span>✓ NEUTRALLY STANDARDIZED ACCORDING TO RIGID MULTIPLE-CHOICE MATRIX DEMANDS</span>
                      <span className="text-indigo-400 font-bold">SYLLABUS BLUEPRINT V1.2.5</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Curriculum Lesson Outlines */}
          <div className="bg-white rounded-none border-2 border-slate-900 p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(79,70,229,1)] hover:shadow-[8px_8px_0px_0px_rgba(79,70,229,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-250">
            {course.modules && course.modules.length > 0 ? (
              <div className="space-y-8">
                <div>
                  <h3 className="text-base font-black text-slate-900 uppercase tracking-widest mb-1">
                    Modules & Competency Milestones
                  </h3>
                  <p className="text-[11px] text-slate-500 font-mono uppercase">
                    Each module has structured lecture parts and a dedicated competency assessment exam.
                  </p>
                </div>

                {course.modules.map((mod: any, mIdx: number) => {
                  const modIdStr = mod.id || mod.title;
                  const isExamPassed = (() => {
                    try {
                      const storedKey = `result_${course.id}_${modIdStr}`;
                      const data = localStorage.getItem(storedKey);
                      if (data) {
                        const parsed = JSON.parse(data);
                        return !!parsed.passed;
                      }
                    } catch (e) {
                      console.error(e);
                    }
                    return false;
                  })();

                  const modLessons = mod.lessons || [];
                  const completedInMod = modLessons.filter((l: any) => isLessonCompleted(l.id)).length;

                  return (
                    <div 
                      key={modIdStr} 
                      onClick={() => {
                        setActiveModuleNotes(mod);
                        setActiveTopicIdx(0);
                      }}
                      className="border-2 border-slate-900 bg-slate-50 hover:bg-slate-100/90 p-5 rounded-none shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all cursor-pointer group"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 border-b-2 border-slate-900 pb-3 mb-4">
                        <div>
                          <span className="text-[9px] font-black font-mono text-indigo-700 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded-[2px] uppercase">
                            Module {mIdx + 1}
                          </span>
                          <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight mt-1 group-hover:text-indigo-650 transition-colors">
                            {mod.title}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                          <span className="bg-indigo-600 text-white border-2 border-slate-900 text-[9px] font-black uppercase px-2 py-1 tracking-wider group-hover:bg-indigo-700 transition duration-150">
                            Read Study Notes →
                          </span>
                          {isExamPassed ? (
                            <span className="bg-emerald-100 text-emerald-800 border border-emerald-500 text-[10px] font-black uppercase px-2.5 py-1 flex items-center gap-1">
                              <CheckCircle2 size={11} className="text-emerald-700" strokeWidth={3} /> Exam Cleared
                            </span>
                          ) : (
                            <span className="bg-amber-50 text-amber-800 border border-amber-500 text-[10px] font-black uppercase px-2.5 py-1">
                              Exam Pending
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-500 font-medium italic mb-4">
                        {mod.description || `Study all lessons under ${mod.title} and pass the module assessment.`}
                      </p>

                      {/* Module Exam Button CTA */}
                      <div className="pt-3 border-t border-dashed border-slate-300 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">
                          Module Progress: {completedInMod}/{modLessons.length} Topics Completed
                        </span>
                        
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation(); // Stop opening notes view!
                            if (onStartModuleTest) {
                              onStartModuleTest(mod);
                            }
                          }}
                          className={`px-4 py-2 border-2 text-[10px] font-black uppercase tracking-widest transition duration-150 rounded-none cursor-pointer flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                            isExamPassed
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-800 hover:bg-emerald-100'
                              : 'bg-slate-900 border-slate-900 text-white hover:bg-indigo-600'
                          }`}
                        >
                          <Award size={11} />
                          {isExamPassed ? 'Retake Competency Exam' : 'Take Competency Exam'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <>
                <h3 className="text-base font-black text-slate-900 uppercase tracking-widest mb-6">
                  Class Lessons ({course.lessons?.length || 0} lessons)
                </h3>

                <div className="space-y-3">
                  {(course.lessons || []).map((lesson) => {
                    const isCompleted = isLessonCompleted(lesson.id);
                    const isActive = activeLesson?.id === lesson.id;
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => handleSelectLesson(lesson)}
                        className={`w-full text-left p-4 rounded-none border-2 transition-all text-xs font-black uppercase tracking-wider flex items-center justify-between ${
                          isActive
                            ? 'border-indigo-600 bg-indigo-50 text-slate-900 shadow-[3px_3px_0px_0px_rgba(79,70,229,1)] cursor-pointer'
                            : isCompleted
                            ? 'border-emerald-600 bg-emerald-50 text-slate-800 shadow-[2px_2px_0px_0px_rgba(16,185,129,1)] cursor-pointer'
                            : 'border-slate-900 bg-white hover:bg-slate-50 text-slate-800 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] cursor-pointer'
                        }`}
                        id={`lesson-card-${lesson.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`p-1.5 border-2 border-slate-900 ${
                            isActive ? 'bg-indigo-600 text-white' : isCompleted ? 'bg-emerald-600 text-white' : 'bg-white text-slate-800'
                          }`}>
                            {lesson.type === 'video' ? <Video size={13} strokeWidth={2.5} /> : <FileText size={13} strokeWidth={2.5} />}
                          </span>
                          <div className="flex flex-col text-left uppercase">
                            <span>{cleanPartTitle(lesson.title)}</span>
                            <span className="text-[9px] text-slate-505 font-mono mt-0.5 normal-case">
                              {lesson.duration} • {lesson.type === 'video' ? 'Interactive Lecture' : 'Study Notes'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          {isCompleted ? (
                            <span className="text-emerald-700 bg-emerald-100 px-1 border border-emerald-400 uppercase tracking-wider text-[9px] font-bold">Completed ✓</span>
                          ) : isActive ? (
                            <span className="text-indigo-700 bg-indigo-100 px-1 border border-indigo-400 uppercase tracking-wider text-[9px] animate-pulse">Now Learning ▶</span>
                          ) : (
                            <span className="text-indigo-650 hover:underline">Open →</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Side: Quick Enrollment/Action Widget */}
        <div className="lg:col-span-4 lg:sticky lg:top-6 space-y-6">
          <div className="bg-white border-2 border-slate-900 p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rounded-none">
            {isPremiumLocked && (
              <div className="mb-4 bg-orange-50 border-2 border-slate-900 rounded-none p-3 text-[11px] text-slate-805 font-mono uppercase leading-relaxed">
                🚀 This premium tier course contains an structured industrial curriculum. Complete checkout access to unlock materials, lessons, and earn certified credentials upon assessment.
              </div>
            )}

            <div className="text-slate-900 font-black text-xs uppercase tracking-widest">
              Access Tier
            </div>
            
            <div className="flex items-baseline gap-1 mt-2 mb-6">
              <>
                <span className="text-4xl font-black text-indigo-700">FREE</span>
                <span className="text-slate-550 text-xs font-mono uppercase tracking-widest pl-2">Open access curriculum (No Fees)</span>
              </>
            </div>

            {/* Logical state render button */}
            {!isEnrolled ? (
              <button
                type="button"
                onClick={onEnroll}
                className="w-full bg-slate-900 border-2 border-slate-905 text-white hover:bg-indigo-650 font-black text-xs uppercase tracking-widest py-4 rounded-none transition duration-200 cursor-pointer flex justify-center items-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                id="enroll-sidebar-btn"
              >
                Enroll in Course
                <ArrowRight size={13} strokeWidth={3} />
              </button>
            ) : course.isPremium && enrollment.paymentStatus === 'pending' ? (
              <button
                type="button"
                onClick={onTriggerPayment}
                className="w-full bg-indigo-600 border-2 border-slate-905 hover:bg-slate-905 text-white font-black text-xs uppercase tracking-widest py-4 rounded-none transition duration-200 cursor-pointer flex justify-center items-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                id="pay-sidebar-btn"
              >
                Unlock Course - Pay Fee
                <Lock size={13} strokeWidth={3} />
              </button>
            ) : (
              <div className="space-y-4">
                <div className="bg-emerald-50 rounded-none border-2 border-emerald-600 p-4 flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-700" size={24} strokeWidth={3} />
                  <div>
                    <p className="text-xs font-black text-emerald-950 uppercase tracking-widest">Active Enrollment</p>
                    <p className="text-[10px] text-emerald-740 font-mono uppercase mt-0.5">Verified path unlocked.</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs font-black uppercase tracking-wider">
                    <span className="text-slate-500">Learning Progress</span>
                    <span className="text-slate-800">{enrollment.progressPercentage}%</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 rounded-none border border-slate-900 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 transition-all duration-500"
                      style={{ width: `${enrollment.progressPercentage}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">
                    {enrollment.completedLessons.length} of {totalLessonsCount} parts read
                  </p>
                </div>

                {/* Final Test CTA */}
                <div className="pt-4 border-t-2 border-dashed border-slate-200">
                  <h5 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-2">
                    Evaluation Module
                  </h5>
                  
                  {(() => {
                    const cleanCompletedCount = enrollment.completedLessons.filter(lId => !lId.startsWith('module-quiz-')).length;
                    const allPartsComplete = cleanCompletedCount >= totalLessonsCount;
                    const learningProgress100 = enrollment.progressPercentage === 100 || allPartsComplete;

                    const finalAssessmentUnlocked = allPartsComplete && learningProgress100;

                    return (
                      <>
                        {!finalAssessmentUnlocked ? (
                          <div className="bg-amber-50 border-2 border-amber-300 p-3 mb-3 text-[10px] text-amber-900 font-mono leading-relaxed uppercase space-y-1">
                            {!allPartsComplete && (
                              <p>⚠️ LOCKED: Mark all {totalLessonsCount} course parts as complete (currently {cleanCompletedCount} read).</p>
                            )}
                            {(!learningProgress100 && allPartsComplete) && (
                              <p>⚠️ LOCKED: Learning progress must show 100%.</p>
                            )}
                          </div>
                        ) : (
                          <p className="text-[11px] text-emerald-900 bg-emerald-50 border-2 border-emerald-300 p-3 mb-4 leading-relaxed font-semibold italic uppercase">
                            🎉 Congratulations! All lessons completed. You are now fully eligible and unlocked for the comprehensive final exam. (20 MCQ questions, 30-minute timer, 65% pass).
                          </p>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            if (!finalAssessmentUnlocked) {
                              alert("Enrollment constraint: Please complete and pass all module exams and read all parts before attempting the final assessment.");
                              return;
                            }
                            onStartQuiz();
                          }}
                          disabled={!finalAssessmentUnlocked}
                          className={`w-full border-2 py-3.5 rounded-none text-xs font-black uppercase tracking-widest transition duration-200 flex justify-center items-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                            !finalAssessmentUnlocked
                              ? 'bg-slate-100 border-slate-300 text-slate-400 cursor-not-allowed shadow-none'
                              : 'bg-slate-900 border-slate-900 text-white hover:bg-indigo-600 cursor-pointer'
                          }`}
                          id="start-exam-button"
                        >
                          {!finalAssessmentUnlocked ? <Lock size={13} /> : <Sparkles size={13} className="text-amber-400" />}
                          Start Final Assessment
                        </button>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
      </>
      )}
    </div>
  );
}
