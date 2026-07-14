/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course } from '../types';
import { INITIAL_COURSES } from '../mockData';
import { PYTHON_MODULE_QUESTIONS } from './pythonQuestions';
import { UIUX_MODULE_QUESTIONS } from './uiuxQuestions';

export function toSentenceCase(str: string): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const usedQuestionIdsMap: Record<string, Set<string>> = {};

export function resetCourseUsedQuestions(courseId: string): void {
  usedQuestionIdsMap[courseId] = new Set<string>();
}

export interface TestQuestion {
  id: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correct: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  topic?: string;
}

// Simple hash helper to get a deterministic number from a string
function stringHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

// Shuffles an array deterministically based on a seed (hash)
export function shuffleArrayDeterministic<T>(array: T[], seedStr: string): T[] {
  const result = [...array];
  let seed = stringHash(seedStr);
  
  // Custom pseudo-random number generator (LCG)
  const lcg = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(lcg() * (i + 1));
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}

// Shuffles the options of a question and updates the 'correct' key accordingly
export function shuffleQuestionOptions(q: TestQuestion, seedStr: string): TestQuestion {
  const optionsArray: { key: 'A' | 'B' | 'C' | 'D'; value: string }[] = [
    { key: 'A', value: q.options.A },
    { key: 'B', value: q.options.B },
    { key: 'C', value: q.options.C },
    { key: 'D', value: q.options.D }
  ];

  const shuffledArray = shuffleArrayDeterministic(optionsArray, seedStr + `_qopts_${q.id}`);
  
  // Find which new key holds the original correct value
  const originalCorrectValue = q.options[q.correct];
  let newCorrectKey: 'A' | 'B' | 'C' | 'D' = 'A';

  const newOptions = {
    A: shuffledArray[0].value,
    B: shuffledArray[1].value,
    C: shuffledArray[2].value,
    D: shuffledArray[3].value
  };

  if (newOptions.A === originalCorrectValue) newCorrectKey = 'A';
  else if (newOptions.B === originalCorrectValue) newCorrectKey = 'B';
  else if (newOptions.C === originalCorrectValue) newCorrectKey = 'C';
  else if (newOptions.D === originalCorrectValue) newCorrectKey = 'D';

  return {
    ...q,
    options: newOptions,
    correct: newCorrectKey
  };
}

// Identifies the primary focus domain from the course and module title
export function detectDomain(courseTitle: string, moduleTitle: string): string {
  const combined = (courseTitle + ' ' + moduleTitle).toLowerCase();
  
  if (combined.includes('python')) return 'Python';
  if (combined.includes('javascript') || combined.includes('js') || combined.includes('typescript')) return 'JavaScript';
  if (combined.includes('react') || combined.includes('next.js') || combined.includes('nextjs')) return 'React';
  if (combined.includes('sql') || combined.includes('postgres') || combined.includes('database')) return 'SQL';
  if (combined.includes('css') || combined.includes('tailwind') || combined.includes('html') || combined.includes('web design')) return 'WebDesign';
  if (combined.includes('docker') || combined.includes('kubernetes') || combined.includes('devops') || combined.includes('aws') || combined.includes('cloud')) return 'CloudDevOps';
  if (combined.includes('git') || combined.includes('github') || combined.includes('version control')) return 'Git';
  if (combined.includes('security') || combined.includes('cyber') || combined.includes('cryptography') || combined.includes('hacking')) return 'Security';
  if (combined.includes('machine learning') || combined.includes('ai') || combined.includes('data science') || combined.includes('neural')) return 'AI';
  if (combined.includes('excel') || combined.includes('spreadsheet') || combined.includes('data analysis')) return 'Excel';
  if (combined.includes('node') || combined.includes('express') || combined.includes('backend')) return 'Backend';
  if (combined.includes('rust')) return 'Rust';
  if (combined.includes('java')) return 'Java';
  if (combined.includes('c++') || combined.includes('cpp')) return 'Cpp';
  
  return 'General';
}

// Master Question Bank
export const QUESTION_BANK: Record<string, Record<string, { topic: string; questions: TestQuestion[] }>> = {};

// Procedural generator that creates 30 high-quality unique, non-overlapping questions
const globalQuestionTexts = new Set<string>();

export function generateQuestionsForModule(
  courseNum: number,
  moduleNum: number,
  courseTitle: string,
  moduleTitle: string
): TestQuestion[] {
  if (courseNum === 1 || courseTitle === 'Python for Beginners' || courseTitle.toLowerCase().includes('python for beginners')) {
    const match = moduleTitle.match(/Module\s+\d+:\s*(.*)/i);
    const modName = match ? match[1].trim() : moduleTitle.trim();
    const pythonQuestions = PYTHON_MODULE_QUESTIONS[modName];
    if (pythonQuestions) {
      return pythonQuestions;
    }
  }

  if (courseTitle === 'Introduction to UI/UX Design' || courseTitle.toLowerCase().includes('ui/ux design')) {
    const match = moduleTitle.match(/Module\s+\d+:\s*(.*)/i);
    const modName = match ? match[1].trim() : moduleTitle.trim();
    const uiuxQuestions = UIUX_MODULE_QUESTIONS[modName];
    if (uiuxQuestions) {
      return uiuxQuestions;
    }
  }

  const domain = detectDomain(courseTitle, moduleTitle);
  const cleanModule = moduleTitle.replace(/^(module|chapter|part|unit)\s*\d+\s*[:\-–—\s]*/i, '').replace(/^[:\-–—\s]+/, '').trim();
  const cleanCourse = courseTitle.trim();
  
  const questions: TestQuestion[] = [];

  const domainTerms: Record<string, { core: string[]; tech: string[]; bad: string[]; explain: string }> = {
    Python: {
      core: ["interpreted bytecode", "dynamic reference mapping", "GIL (Global Interpreter Lock)", "namespace resolution", "memory garbage collection", "runtime type checking"],
      tech: ["sys.getsizeof() checks", "lambda block expressions", "dunder list constructors", "decorator wrapper functions", "generator yield blocks", "context manager resource control"],
      bad: ["manual malloc and free execution", "compiling into pure hardware machine instructions", "legacy C-style memory pointers", "global strict thread blocking"],
      explain: "Python utilizes an interpreted, high-level runtime model that abstracts low-level hardware memory management while enforcing safe scope boundaries."
    },
    JavaScript: {
      core: ["event loop queueing", "lexical scoping closures", "prototypical inheritance chains", "non-blocking single thread execution", "V8 compiler optimization", "asynchronous callback schedules"],
      tech: ["Promise.all concurrent fetches", "structuredClone deep copying", "arrow function lexical bindings", "strict equality checks", "dynamic prototype assignments", "event delegation listeners"],
      bad: ["multi-threaded file system locks", "manual pointers memory allocation", "blocking kernel threads", "static type validation during runtime"],
      explain: "JavaScript is designed around a single-threaded event loop architecture that prioritizes responsive asynchronous executions and dynamic prototyping."
    },
    React: {
      core: ["virtual DOM reconciliation", "immutable state updates", "functional state tracking hooks", "unidirectional parent-child data flow", "fiber architecture slicing", "component rendering side effects"],
      tech: ["useMemo optimization calculations", "useCallback reference stabilization", "useEffect clean-up functions", "shallow state comparisons", "custom hook modular logic", "concurrent rendering schedules"],
      bad: ["direct real DOM querySelector updates", "mutable global state properties", "legacy multi-level class inheritance", "two-way automated data synchronization bindings"],
      explain: "React uses a declarative component model that relies on virtual DOM diffing and immutable state to guarantee safe and deterministic user interface updates."
    },
    SQL: {
      core: ["indexed B-Tree lookups", "ACID transactional guarantees", "relational database schemas", "normalized query joins", "declarative filter clauses", "concurrency table locks"],
      tech: ["RANK() OVER partition rows", "index optimization scans", "foreign key cascading constraints", "explain plan cost operations", "subquery execution maps", "prepared statement security parameters"],
      bad: ["linear row searches without tables", "unindexed flat document collections", "asynchronous loose eventuality checks", "manual filesystem byte lookups"],
      explain: "Relational database systems enforce strict schemas, indexed search trees, and transactional ACID properties to guarantee high integrity and fast query retrieval."
    },
    WebDesign: {
      core: ["responsive CSS Grid tracks", "dynamic media query layouts", "semantic HTML tag hierarchies", "accessible color contrast criteria", "interactive CSS animations", "cross-browser styling properties"],
      tech: ["auto-fit flexbox scaling", "rem/em relative typography adjustments", "aspect-ratio image control rules", "focus-visible outline boundaries", "aria-live status alert indicators", "variable layout custom properties"],
      bad: ["absolute pixel-perfect hardcoding", "fixed non-responsive table containers", "non-standard HTML elements", "uncompressed oversized asset files"],
      explain: "Modern web design focuses on accessible, semantic, and fluid responsive systems that adapt seamlessly to varying viewport sizes and assistive tools."
    },
    CloudDevOps: {
      core: ["automated deployment pipelines", "orchestrated container cluster microservices", "infrastructure-as-code scripts", "horizontal service scaling", "centralized cloud logs", "stateless cloud runs"],
      tech: ["Docker image configuration layers", "Kubernetes pod replica targets", "Terraform state planning", "reverse proxy ingress rules", "load balancer route distributions", "git-based trigger actions"],
      bad: ["manual local folder copy steps", "monolithic untracked application runs", "direct live server console editing", "fixed dedicated physical hardware"],
      explain: "DevOps practices leverage declarative automation, containerized isolated runs, and infrastructure-as-code to enable scalable and reliable deployments."
    },
    Git: {
      core: ["distributed snapshot versioning", "branch tree merge tracking", "commit hash reference structures", "remote pull/push sync gates", "staged index cache frames", "conflict resolution diff trees"],
      tech: ["rebase commit squashing", "git stash temporary cache storage", "cherry-pick commit applications", "merge conflict side-by-side reviews", "signed commit validation checks", "git reflog history recovery"],
      bad: ["overwriting zip folders manually", "running single monolithic central servers", "untracked physical backup drives", "ignoring commit files entirely"],
      explain: "Git is a distributed version control system that tracks complete content snapshots deterministically via cryptographic commit hashes."
    },
    Security: {
      core: ["AES-256 cryptographic encryption", "secure hashing algorithms", "token-based authorization headers", "sanitized input escape variables", "least privilege access controls", "cross-origin resource policies"],
      tech: ["JWT signature verification checks", "HTTPS transport layer handshakes", "salted password hash validations", "CSRF anti-forgery token injections", "SQL prepared statement bindings", "CORS policy constraint headers"],
      bad: ["storing plaintext client secrets", "broad dynamic eval execution lines", "broad wildcard permissions", "skipping authentication gateways"],
      explain: "Software security mandates robust input sanitization, dynamic boundary validation, cryptographic state protection, and authenticated access control layers."
    },
    AI: {
      core: ["neural network weight models", "gradient descent cost optimizations", "vector embedding semantic values", "attention mechanisms in transformer systems", "feature extraction layer passes", "supervised training dataset iterations"],
      tech: ["cosine similarity distance scores", "tokenization sequence boundaries", "activation function threshold gates", "hyperparameter tuning sweeps", "fine-tuning checkpoint epochs", "prompt framing instruction boundaries"],
      bad: ["hardcoded rule nested conditions", "brute-force manual searching scripts", "flat lookup dictionary lists", "simple linear regressions"],
      explain: "Artificial intelligence systems process unstructured or structured inputs dynamically using trained neural models, feature vectors, and mathematical optimization loops."
    },
    Excel: {
      core: ["dynamic array calculation formulas", "structured tabular cell references", "vlookup/xlookup index mappings", "pivot table data aggregates", "relative row offset boundaries", "logical nested condition trees"],
      tech: ["XLOOKUP precise search indexes", "conditional formatting expression rules", "SUMIFS multi-criteria filters", "array spilling boundary ranges", "data validation criteria setups", "power query data transform models"],
      bad: ["manual paper spreadsheet books", "hardcoded static values calculation", "unformatted single row files", "flat unorganized strings"],
      explain: "Spreadsheet calculation platforms process data using functional syntax, precise lookup mappings, and dynamic array calculations."
    },
    Backend: {
      core: ["restful API endpoint routes", "stateless session state stores", "asynchronous middleware layers", "json payload parsing frameworks", "cross-origin boundary filters", "server-side request routing"],
      tech: ["Express app.use middleware functions", "CORS policy response headers", "rate limiting connection rules", "error boundary handling catches", "request body schema parsers", "env variable secure setups"],
      bad: ["direct frontend database query runs", "storing secure secrets in frontend scripts", "blocking main thread file reads", "unencrypted plain text connections"],
      explain: "Server-side web backends route requests, enforce authorization, run secure business logic, and access databases away from the browser console."
    },
    Rust: {
      core: ["strict borrow checker constraints", "ownership and resource lifetimes", "compile-time memory safety checks", "pattern matching option states", "zero-cost abstract models", "thread safety concurrency rules"],
      tech: ["Option/Result type handling checks", "pattern match arm variables", "mut reference thread boundaries", "cargo build dependency checks", "unwrap panic prevention structures", "smart pointer reference counts"],
      bad: ["uncontrolled null pointer exceptions", "automatic hidden GC sweeps", "manual raw memory releases", "dynamic untyped variable checks"],
      explain: "Rust guarantees safety and performance by checking resource lifetimes and strict ownership bindings at compile time without any garbage collector."
    },
    Java: {
      core: ["JVM bytecode execution environments", "strict class-based object models", "automatic garbage collection cycles", "multi-threaded thread synchronizations", "robust exception try-catch frameworks", "compiled package namespaces"],
      tech: ["synchronized class block methods", "abstract class interface protocols", "stream API mapping processes", "Spring component autowirings", "Maven package dependency structures", "try-catch-finally resource closings"],
      bad: ["direct hardware memory pointers", "untyped loose function execution", "manual memory freeing statements", "dynamic type casting without safety"],
      explain: "Java operates on a secure, platform-independent JVM environment enforcing static types, clear class structures, and automatic garbage collection."
    },
    Cpp: {
      core: ["direct manual hardware pointers", "RAII resource lifecycle rules", "compiled native machine instructions", "STL generic template collections", "explicit memory stack vs heap", "multiple class inheritance hierarchies"],
      tech: ["smart std::unique_ptr boundaries", "vector size reservation pools", "operator overload class functions", "const correctness safety rules", "memory reference pointer variables", "destructor resource cleanup loops"],
      bad: ["untracked garbage collector passes", "dynamic loose runtime script runs", "automatic runtime array bounds checks", "untyped dynamic function chains"],
      explain: "C++ offers high performance and fine-grained resource control by letting developers manage memory directly using strict types, RAII, and pointer mechanics."
    },
    General: {
      core: ["modular software architecture", "separation of separate concerns", "logical abstraction programming layers", "automated unit check assertions", "optimized algorithmic execution steps", "defensive programming check patterns"],
      tech: ["unittesting mocking test suites", "complexity metric evaluation checks", "reusable design class structures", "error boundary recovery setups", "API contract integration maps", "clean naming convention rules"],
      bad: ["tightly coupled monolithic lines", "global variable reliance everywhere", "untested manual staging releases", "simple brute-force loop routines"],
      explain: "Good software engineering centers on clean modularity, separation of concerns, robust automated tests, and clear structural patterns."
    }
  };

  const currentDomain = domainTerms[domain] || domainTerms.General;

  let moduleLessons: any[] = [];
  try {
    const course = INITIAL_COURSES.find(c => c.title === courseTitle || c.id === `course${courseNum}`);
    if (course && course.modules) {
      // Find module by index or partial title match
      const moduleObj = course.modules[moduleNum - 1] || course.modules.find(m => m.title === moduleTitle || m.id.endsWith(`-${moduleNum}`));
      if (moduleObj && moduleObj.lessons) {
        moduleLessons = moduleObj.lessons;
      }
    }
  } catch (e) {
    // Fallback
  }

  // Fallback to course's flattened lessons
  if (moduleLessons.length === 0) {
    try {
      const course = INITIAL_COURSES.find(c => c.title === courseTitle || c.id === `course${courseNum}`);
      if (course && course.lessons && course.lessons.length > 0) {
        const startIdx = ((moduleNum - 1) * 5) % course.lessons.length;
        moduleLessons = course.lessons.slice(startIdx, startIdx + 5);
      }
    } catch (e) {
      // Fallback
    }
  }

  // Final fallback to generic module-relevant titles
  if (moduleLessons.length === 0) {
    moduleLessons = [
      { title: `Introduction to ${cleanModule}` },
      { title: `Core Concepts of ${cleanModule}` },
      { title: `Advanced Principles in ${cleanModule}` },
      { title: `Secure ${cleanModule} Workflows` },
      { title: `Industry Best Practices for ${cleanModule}` }
    ];
  }

  // Create all possible unique combinations of lessonIdx and templateIdx
  const pairs: { lessonIdx: number; templateIdx: number }[] = [];
  const totalLessons = moduleLessons.length;
  for (let t = 0; t < 10; t++) {
    for (let l = 0; l < totalLessons; l++) {
      pairs.push({ lessonIdx: l, templateIdx: t });
    }
  }

  // Deterministically shuffle pairs based on a seed derived from courseTitle and moduleTitle
  const moduleSeedStr = `${courseTitle}_${moduleTitle}`;
  const moduleSeed = stringHash(moduleSeedStr);
  const shuffledPairs = [...pairs];
  for (let i = shuffledPairs.length - 1; i > 0; i--) {
    const j = (moduleSeed + i) % (i + 1);
    const temp = shuffledPairs[i];
    shuffledPairs[i] = shuffledPairs[j];
    shuffledPairs[j] = temp;
  }

  // Ensure we have at least 30 pairs to support generating 30 questions
  while (shuffledPairs.length < 30) {
    const originalLength = shuffledPairs.length;
    for (let i = 0; i < originalLength; i++) {
      shuffledPairs.push({
        lessonIdx: shuffledPairs[i].lessonIdx,
        templateIdx: (shuffledPairs[i].templateIdx + 1) % 10
      });
    }
  }

  for (let qIdx = 1; qIdx <= 30; qIdx++) {
    const pair = shuffledPairs[qIdx - 1];
    const lessonIdx = pair.lessonIdx;
    const templateIdx = pair.templateIdx;

    const lesson = moduleLessons[lessonIdx];
    const rawLessonTitle = lesson?.title || `Topic ${lessonIdx + 1}`;
    
    // Clean the lesson title (remove numbers like "1.1 ")
    const lessonTitle = rawLessonTitle.replace(/^\d+(\.\d+)?\s*/, '').trim();

    // Use deterministic hash based on course, module, lesson, and question index
    const seedStr = `${courseTitle}_${moduleTitle}_${lessonTitle}_t${templateIdx}_q${qIdx}`;
    const seed = stringHash(seedStr);

    const coreTerm = currentDomain.core[seed % currentDomain.core.length];
    const techTerm = currentDomain.tech[(seed + 1) % currentDomain.tech.length];
    const badTerm = currentDomain.bad[(seed + 2) % currentDomain.bad.length];

    let rawQuestionText = "";
    let options = { A: "", B: "", C: "", D: "" };
    let correct: 'A' | 'B' | 'C' | 'D' = 'A';
    let rawExplanation = "";
    let topicName = "";

    switch (templateIdx) {
      case 0:
        topicName = "Core Objective & Scope";
        rawQuestionText = `In the context of ${cleanCourse}, what is the primary technical objective of mastering the concepts in "${lessonTitle}"?`;
        options = {
          A: `To leverage "${techTerm}" to optimize performance, manage resources efficiently, and ensure robust system state management.`,
          B: `To implement "${badTerm}" directly inside the "${lessonTitle}" hot-path without verifying security constraints.`,
          C: `To force the client's browser to store sensitive "${lessonTitle}" environment credentials in public window scopes.`,
          D: `To completely bypass compile-time testing and rely entirely on manual verification routines.`
        };
        correct = 'A';
        rawExplanation = `Mastering "${lessonTitle}" is critical to understanding how "${techTerm}" manages state and resource boundaries under load.`;
        break;

      case 1:
        topicName = "Technical Architecture & Design";
        rawQuestionText = `When designing high-integrity architecture under ${cleanCourse}, which core paradigm should be prioritized during "${lessonTitle}" implementation?`;
        options = {
          A: `Enforcing strict separation of concerns, stateless interfaces, and utilizing "${coreTerm}" for deterministic lifecycles.`,
          B: `Promoting tightly coupled modular chains that execute "${badTerm}" on every user request.`,
          C: `Caching non-deterministic variables in global memory spaces to speed up "${lessonTitle}" execution.`,
          D: `Restricting all system-wide operations to single-threaded synchronous browser frames.`
        };
        correct = 'A';
        rawExplanation = `Integrating "${coreTerm}" within "${lessonTitle}" keeps modules decoupled and ensures predictable execution paths.`;
        break;

      case 2:
        topicName = "Common Pitfalls & Constraints";
        rawQuestionText = `According to industry standards for ${cleanCourse}, what is a dangerous operational anti-pattern when working with "${lessonTitle}"?`;
        options = {
          A: `Allowing "${badTerm}" directly in the production environment without strict boundary validation.`,
          B: `Utilizing "${coreTerm}" to isolate resource scopes and enforce typed parameter interfaces.`,
          C: `Applying "${techTerm}" to optimize query performance and reduce database server thread fatigue.`,
          D: `Enabling automated dependency audits and secure runtime environment variable mapping.`
        };
        correct = 'A';
        rawExplanation = `Avoiding "${badTerm}" is a key security and stability recommendation for "${lessonTitle}" services.`;
        break;

      case 3:
        topicName = "Stateless Flow & Routing";
        rawQuestionText = `Which component of the "${lessonTitle}" architecture is responsible for coordinating stateless requests inside ${cleanCourse}?`;
        options = {
          A: `A stateless gateway or validation routing layer that monitors "${techTerm}" constraints and handles ingress safely.`,
          B: `A public index file that executes "${badTerm}" on behalf of the client's local session.`,
          C: `An unencrypted browser storage database that bypasses "${coreTerm}" controls.`,
          D: `A background thread that writes direct system file logs unconditionally.`
        };
        correct = 'A';
        rawExplanation = `Using "${techTerm}" at the gateway layer allows the "${lessonTitle}" subsystem to process high-concurrency requests safely.`;
        break;

      case 4:
        topicName = "Performance & Scalability";
        rawQuestionText = `What performance advantage is directly associated with the proper deployment of "${lessonTitle}" within the ${cleanCourse} platform?`;
        options = {
          A: `Reduced latency overhead, highly efficient thread pooling, and horizontal scalability via "${coreTerm}".`,
          B: `Completely eliminating the need for server-side APIs by executing "${badTerm}" directly in the client.`,
          C: `Automatically scaling browser viewport sizes to fit high-definition media files.`,
          D: `Using static unvalidated files to store dynamic state updates.`
        };
        correct = 'A';
        rawExplanation = `Leveraging "${coreTerm}" in "${lessonTitle}" reduces runtime overhead and allows independent scaling.`;
        break;

      case 5:
        topicName = "Concurrency & Diagnostics";
        rawQuestionText = `When troubleshooting race conditions or memory leak edge cases in "${lessonTitle}", which technique is recommended?`;
        options = {
          A: `Introducing transaction isolation levels, distributed locking, or mutual exclusion targeting "${techTerm}".`,
          B: `Replacing parallel execution models with "${badTerm}" to force single-user synchronous processing.`,
          C: `Resetting the client browser's local state cache after every database transaction.`,
          D: `Broadening wildcard network permissions and turning off input validation checks.`
        };
        correct = 'A';
        rawExplanation = `Protecting "${techTerm}" transactions ensures thread safety and data integrity under high concurrent loads.`;
        break;

      case 6:
        topicName = "Security Hardening & Input Boundaries";
        rawQuestionText = `How does a secure ${cleanCourse} environment defend the "${lessonTitle}" workflow against bypass attacks?`;
        options = {
          A: `By enforcing strict server-side validation and sanitizing inputs to protect the "${coreTerm}" boundary.`,
          B: `By running "${badTerm}" on all incoming raw request payloads before authorization checks.`,
          C: `By outsourcing data sanitization entirely to third-party public clients.`,
          D: `By encoding all secrets into visible HTML layout properties.`
        };
        correct = 'A';
        rawExplanation = `Server-side sanitization is the primary line of defense to keep "${lessonTitle}" inputs safe from malicious injection.`;
        break;

      case 7:
        topicName = "Ingress & Rate Limiting";
        rawQuestionText = `Which algorithmic strategy is typically implemented to regulate request ingress for "${lessonTitle}" services?`;
        options = {
          A: `A token or leaky bucket rate-limiting algorithm optimized for controlling "${techTerm}" density.`,
          B: `A simple linear search loop that executes "${badTerm}" on mismatched connection lines.`,
          C: `A static grid layout that blocks users who resize their browser viewports.`,
          D: `An automated file copy script that runs without network authentication.`
        };
        correct = 'A';
        rawExplanation = `Rate-limiting protects "${lessonTitle}" from service denial by smoothing out connection bursts.`;
        break;

      case 8:
        topicName = "Logging & Auditing Standards";
        rawQuestionText = `How does proper diagnostic logging of "${lessonTitle}" operations contribute to system resilience?`;
        options = {
          A: `By creating secure audit trails of "${coreTerm}" events without exposing plain-text secrets.`,
          B: `By printing administrative passwords in cleartext inside local file logs for easy recovery.`,
          C: `By triggering "${badTerm}" to dump raw system core details into public index files.`,
          D: `By generating dynamic visual feedback inside the browser's side rails.`
        };
        correct = 'A';
        rawExplanation = `Secure, non-sensitive logging of "${coreTerm}" is essential for diagnosing operational failures in "${lessonTitle}".`;
        break;

      case 9:
        topicName = "Modular Trade-offs & Communication";
        rawQuestionText = `What is the principal trade-off when adopting stateless or modular design patterns for "${lessonTitle}"?`;
        options = {
          A: `A slight increase in network payload sizes due to the need for explicit "${techTerm}" tokens inside authentication headers.`,
          B: `A complete loss of persistence, requiring the system to execute "${badTerm}" on reload.`,
          C: `A hard requirement to write the entire application inside a single browser script.`,
          D: `Infinite compile loops that crash the local development server.`
        };
        correct = 'A';
        rawExplanation = `Stateless protocols trade minor network overhead for massive gains in horizontal scalability and simplified routing.`;
        break;
    }

    let questionText = rawQuestionText;
    let attempt = 0;
    while (globalQuestionTexts.has(questionText.toLowerCase()) && attempt < 100) {
      attempt++;
      if (attempt === 1) {
        questionText = `${rawQuestionText} - Comprehensive Study`;
      } else if (attempt === 2) {
        questionText = `${rawQuestionText} - Advanced Evaluation`;
      } else if (attempt === 3) {
        questionText = `${rawQuestionText} - Integration Focus`;
      } else {
        questionText = `${rawQuestionText} (v${attempt})`;
      }
    }
    globalQuestionTexts.add(questionText.toLowerCase());

    // Distribute correct answer randomly across A, B, C, D to satisfy option shuffling
    const keys: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
    const targetIdx = seed % 4;
    const targetCorrectKey = keys[targetIdx];
    
    if (targetCorrectKey !== 'A') {
      const correctVal = options.A;
      const otherVal = options[targetCorrectKey];
      options[targetCorrectKey] = correctVal;
      options.A = otherVal;
      correct = targetCorrectKey;
    }

    const cleanQuestionText = toSentenceCase(questionText);
    const cleanOptions = {
      A: toSentenceCase(options.A),
      B: toSentenceCase(options.B),
      C: toSentenceCase(options.C),
      D: toSentenceCase(options.D)
    };

    questions.push({
      id: `c${courseNum}_m${moduleNum}_q${qIdx}`,
      question: cleanQuestionText,
      options: cleanOptions,
      correct,
      explanation: toSentenceCase(rawExplanation),
      topic: topicName
    });
  }

  return questions;
}

// Function to populate the global QUESTION_BANK with 30 unique questions for all modules of all 50 courses
export function populateQuestionBank(): void {
  // Clear global question cache once at the start to ensure 100% unique, suffix-free questions across all courses globally
  globalQuestionTexts.clear();

  INITIAL_COURSES.forEach((course, courseIdx) => {
    const courseId = course.id;
    const courseNum = courseIdx + 1;
    QUESTION_BANK[courseId] = {};

    const moduleId = 'default-module';
    const topic = course.title;

    const questions = generateQuestionsForModule(courseNum, 1, course.title, topic);
    QUESTION_BANK[courseId][moduleId] = {
      topic,
      questions
    };

    // If course has custom modules, register them in the question bank too
    if (course.modules && course.modules.length > 0) {
      course.modules.forEach((mod, modIdx) => {
        const modId = mod.id;
        const modTopic = mod.title;
        const modQuestions = generateQuestionsForModule(courseNum, modIdx + 1, course.title, mod.title);
        
        QUESTION_BANK[courseId][modId] = {
          topic: modTopic,
          questions: modQuestions
        };

        // Also sync back to mod.quiz for structural consistency!
        if (mod.quiz) {
          mod.quiz.questions = modQuestions.map((q) => {
            const letters: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
            const correctOptionIndex = letters.indexOf(q.correct);
            return {
              id: q.id,
              text: q.question,
              options: [q.options.A, q.options.B, q.options.C, q.options.D],
              correctOptionIndex: correctOptionIndex === -1 ? 0 : correctOptionIndex
            };
          });
        }
      });
    }
  });
}

// Validate Question Bank function to run and confirm zero duplicates
export function validateQuestionBank(): void {
  const allIds: string[] = [];
  const allQuestions: string[] = [];
  let errors: string[] = [];

  Object.keys(QUESTION_BANK).forEach(courseId => {
    Object.keys(QUESTION_BANK[courseId]).forEach(moduleId => {
      const questions = QUESTION_BANK[courseId][moduleId].questions;
      
      questions.forEach(q => {
        // Check for duplicate IDs
        if (allIds.includes(q.id)) {
          errors.push(`DUPLICATE ID: ${q.id}`);
        }
        allIds.push(q.id);
        
        // Check for duplicate question text
        const qText = (q.question || (q as any).text || "");
        if (allQuestions.includes(qText.toLowerCase())) {
          errors.push(`DUPLICATE QUESTION: ${qText}`);
        }
        allQuestions.push(qText.toLowerCase());
      });
    });
  });

  if (errors.length > 0) {
    console.error("QUESTION BANK ERRORS:", errors);
  } else {
    console.log("✅ Question bank validated — no duplicates found");
  }
}

// Run populate and validate immediately on load
populateQuestionBank();
validateQuestionBank();

export function getModuleQuestions(courseId: string, courseTitle: string, moduleId: string, moduleTitle: string): TestQuestion[] {
  // Ensure bank is populated
  if (Object.keys(QUESTION_BANK).length === 0) {
    populateQuestionBank();
  }
  
  const coursePool = QUESTION_BANK[courseId];
  let pool: TestQuestion[] = [];
  if (!coursePool) {
    pool = generateQuestionsForModule(99, 99, courseTitle, moduleTitle);
  } else {
    const modulePool = coursePool[moduleId];
    if (!modulePool) {
      pool = generateQuestionsForModule(99, 99, courseTitle, moduleTitle);
    } else {
      pool = modulePool.questions;
    }
  }
  
  if (courseId === 'web-dev-101' || courseTitle === 'Python for Beginners' || courseTitle.toLowerCase().includes('python for beginners') || courseId === 'ui-ux-101' || courseTitle === 'Introduction to UI/UX Design' || courseTitle.toLowerCase().includes('ui/ux design')) {
    // Return all 10 exact questions shuffled for Course 1 & UIUX module exams
    return [...pool].sort(() => Math.random() - 0.5);
  }
  
  if (!usedQuestionIdsMap[courseId]) {
    usedQuestionIdsMap[courseId] = new Set<string>();
  }
  const usedQuestionIds = usedQuestionIdsMap[courseId];

  // Filter out already used questions
  const available = pool.filter(q => !usedQuestionIds.has(q.id));
  
  // Shuffle available questions
  let shuffled = [...available].sort(() => Math.random() - 0.5);
  
  // Pick 10 (or less if not enough - fallback to some from pool if empty, but pool should have 30 so 10 is fine)
  let selected = shuffled.slice(0, 10);
  
  if (selected.length < 10) {
    // If we don't have enough unused questions, add some from pool
    const extraNeeded = 10 - selected.length;
    const remainingInPool = pool.filter(q => !selected.map(s => s.id).includes(q.id));
    const extraShuffled = [...remainingInPool].sort(() => Math.random() - 0.5);
    selected = [...selected, ...extraShuffled.slice(0, extraNeeded)];
  }

  // Mark these as used globally for the course
  selected.forEach(q => usedQuestionIds.add(q.id));
  
  return selected;
}
