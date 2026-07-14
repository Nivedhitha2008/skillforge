/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Module, Lesson, Question, Quiz } from './types';
import { courseContent } from './data/courseContent';
import { getEnrichedModulesForCourse } from './utils/curriculumGenerator';
import { PYTHON_FINAL_EXAM_QUESTIONS } from './utils/pythonQuestions';

const CORE_COURSES: Course[] = [
  {
    id: 'web-dev-101',
    title: 'Python for Beginners',
    subtitle: 'Master complete Python syntax, logic, data structures, and mini projects',
    description: 'Learn Python from the ground up. This course covers core syntax, control flow logic, data structures like lists and dictionaries, functional programming, file input/output operations, and error handling. You will build several real-world mini projects to solidify your coding skills.',
    category: 'Tech & Programming',
    level: 'Beginner',
    duration: '20 hr',
    rating: 4.9,
    enrollmentCount: 1520,
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    isPremium: false,
    price: 0,
    lessons: [
      {
        id: 'web-m1-l1',
        title: '1.1 Deep Dive into React Hooks & Custom States',
        type: 'video',
        duration: '20 min',
        content: 'In this lesson, we explore how React manages rendering loops and reconciliation under the hood. Learn to optimize rendering using primitive dependencies in useEffect, avoiding unnecessary component updates, and isolating UI states into reusable custom hooks (e.g., useLocalStorage, useDebounce).'
      },
      {
        id: 'web-m1-l2',
        title: '1.2 Tailwind CSS Architectural Best Practices',
        type: 'article',
        duration: '15 min',
        content: 'Tailwind CSS is an incredibly powerful utility-first CSS framework. Learn to design clean, composable visual layouts using the spacing scale, flexbox grids, responsive breakpoints (sm, md, lg, xl), and consistent custom class structures. Avoid inline styles entirely to leverage cacheable style optimization.'
      },
      {
        id: 'web-m2-l1',
        title: '2.1 Express Server Setup & Route Handling',
        type: 'article',
        duration: '25 min',
        content: 'Set up an Express server listening on designated ports. Discover parsing mechanisms like express.json(), setting up CORS configurations, and modular route grouping using Express Router. Understand why server-side code keeping API keys safe reduces the exposure of private secrets to client browser frames.'
      },
      {
        id: 'web-m2-l2',
        title: '2.2 Middleware Lifecycle & JWT Security',
        type: 'article',
        duration: '18 min',
        content: 'Middlewares are functions executing in the request/response lifecycle. Implement custom logging, cors authorization, authentication payload extraction, and JWT (JSON Web Tokens) verification middleware. Understand how to secure REST endpoints from unauthorized requests.'
      },
      {
        id: 'web-m3-l1',
        title: '3.1 Relational database modeling vs NoSQL',
        type: 'article',
        duration: '22 min',
        content: 'Choose between structured, foreign-key joined tables of SQL and document structures of NoSQL. Learn primary indexing, composite keys, indexing criteria, and normalizations to structure high-performance schemas.'
      }
    ],
    quiz: {
      id: 'quiz-web-dev',
      title: 'Full-Stack Web Development Comprehensive Assessment',
      durationMinutes: 30,
      passingPercentage: 65,
      questions: [
        {
          id: 'q-w1',
          text: 'Which React hook is suited for optimizing performance by memoizing a computed value so it is not re-calculated on every render?',
          options: ['useEffect', 'useMemo', 'useState', 'useRef'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w2',
          text: 'How can you prevent a useEffect from executing on every single render cycle?',
          options: ['By omitting the second dependency argument', 'By returning a cleanup function in the callback', 'By supplying an explicit dependency array as the second argument', 'By calling the hook inside a conditional if statement'],
          correctOptionIndex: 2
        },
        {
          id: 'q-w3',
          text: 'What error occurs if you try to mutate a state property of a state hook directly, like "state.value = x"?',
          options: ['Component will immediately crash', 'React will not detect the change or trigger a re-render', 'An infinite loop of re-renders is initiated', 'A TypeScript compile error is guaranteed'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w4',
          text: 'Which function is used in Express.js to parse incoming JSON request bodies safely?',
          options: ['express.bodyParser()', 'express.json()', 'express.parse()', 'express.static()'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w5',
          text: 'What is the standard purpose of the third parameter "next" in an Express middleware function?',
          options: ['To render the client output immediately', 'To close the HTTP request pool', 'To hand off execution flow to the subsequent middleware/route handler', 'To reload the development dev server'],
          correctOptionIndex: 2
        },
        {
          id: 'q-w6',
          text: 'In JWT authentication, which part of the token carries the claims, user ID, and expiration date?',
          options: ['Header', 'Signature', 'Payload', 'Secret Key'],
          correctOptionIndex: 2
        },
        {
          id: 'q-w7',
          text: 'Why should secret API keys (like a Stripe Secret Key) never be prefixed with "VITE_" in Vite applications?',
          options: ['Vite will refuse to bundle the application', 'They will be embedded in client-side bundles and visible in browser devtools', 'They will prevent the Express server from parsing them', 'It raises a Firestore Security exception'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w8',
          text: 'In SQL databases, what is a Primary Key constraint used for?',
          options: ['To encrypt administrative credentials securely', 'To uniquely identify each record inside a table', 'To speed up file-system searches using regular expressions', 'To link the table to an external NoSQL cluster'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w9',
          text: 'What is CORS in the context of web application architecture?',
          options: ['Continuous Optimization & Router Supervision', 'Core Object Registry Service', 'Cross-Origin Resource Sharing', 'Common Open Routing Standard'],
          correctOptionIndex: 2
        },
        {
          id: 'q-w10',
          text: 'Which status code represents "Internal Server Error" in REST API protocol?',
          options: ['400 Bad Request', '401 Unauthorized', '403 Forbidden', '500 Internal Server Error'],
          correctOptionIndex: 3
        },
        {
          id: 'q-w11',
          text: 'What does CSS-in-JS usually cause when compared to structured utility frameworks like Tailwind CSS?',
          options: ['Enormous increases in cold-start layout execution and hydration costs', 'Instant rendering of animation vectors', 'Refusal of ES Modules to compile', 'Lower bundle sizes due to zero compilation'],
          correctOptionIndex: 0
        },
        {
          id: 'q-w12',
          text: 'Which HTTP method should be designed as "Idempotent" when updating a resource completely?',
          options: ['POST', 'PUT', 'GET', 'DELETE'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w13',
          text: 'Which database type is characterized by structured documents (usually in JSON/BSON) rather than defined row-column tables?',
          options: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
          correctOptionIndex: 2
        },
        {
          id: 'q-w14',
          text: 'In Node.js, what does the Package Object File "package.json" primary handle?',
          options: ['CSS configurations and screen padding controls', 'Metadata information, third-party library dependencies, and script execution actions', 'Admin database schemas in binary formats', 'Image generation asset paths'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w15',
          text: 'What is the role of the bundler tool Vite in modern React applications?',
          options: ['To manage multi-region cloud SQL clusters', 'To bundle and serve web modules incredibly fast using ES Modules during dev runtime', 'To secure API keys against cross-site scripting automatically', 'To host live video streams of modules'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w16',
          text: 'On modern full-stack setups, what port must all server backends bind to for Cloud run configuration on our current reverse proxy?',
          options: ['Port 80', 'Port 5432', 'Port 27017', 'Port 3000'],
          correctOptionIndex: 3
        },
        {
          id: 'q-w17',
          text: 'What is a semantic HTML tag designed to represent navigation elements?',
          options: ['<section>', '<nav>', '<div>', '<header>'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w18',
          text: 'What happens if a React state is updated directly inside the component body instead of using a state handler function?',
          options: ['An infinite loop of re-renders and React core warning logs', 'The state instantly synchronizes to the local storage', 'The browser automatically reloads', 'No change occurs and the page displays custom code immediately'],
          correctOptionIndex: 0
        },
        {
          id: 'q-w19',
          text: 'What does a HTTP status code "401 Unauthorized" explicitly imply?',
          options: ['The request has successfully finished', 'Authentication is required and has failed or hasn’t been supplied yet', 'The server cannot locate the specified endpoint resource', 'The client is denied access permanently regardless of authentication'],
          correctOptionIndex: 1
        },
        {
          id: 'q-w20',
          text: 'Which CSS property defines the layout structure where child components are aligned either in flexible columns or rows dynamically?',
          options: ['float', 'position: relative', 'display: flex', 'clear: both'],
          correctOptionIndex: 2
        }
      ]
    }
  },
  {
    id: 'ai-ml-201',
    title: 'Artificial Intelligence & Machine Learning',
    subtitle: 'Build predictive modeling, Neural Networks, and Generative AI systems',
    description: 'A comprehensive, modern curriculum designed to equip you with deep insights into predictive algorithms. Discover how Python-based tools power statistical regressions, deep neural networks, natural language processing models, and cutting-edge Generative AI using LLMs.',
    category: 'Data Science & AI',
    level: 'Advanced',
    duration: '28 hr',
    rating: 4.8,
    enrollmentCount: 950,
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    isPremium: false,
    price: 0,
    lessons: [
      {
        id: 'ai-m1-l1',
        title: '1.1 Linear Algebra Foundations for Data Matrices',
        type: 'article',
        duration: '24 min',
        content: 'Machine Learning algorithms process multi-dimensional data models. Understand matrix operations, eigenvectors, and eigenvalues, which are primary components for dimensional reduction (PCA) and deep network layer mapping.'
      },
      {
        id: 'ai-m1-l2',
        title: '1.2 Cost Function Optimization & Gradient Descent Tuning',
        type: 'article',
        duration: '21 min',
        content: 'How do models learn? By minimizing loss. We cover Mean Squared Error, Binary Cross-Entropy, and how optimization engines like Stochastic Gradient Descent tune millions of parameters utilizing vector slopes.'
      },
      {
        id: 'ai-m2-l1',
        title: '2.1 Understanding Backpropagation Mechanisms',
        type: 'article',
        duration: '26 min',
        content: 'Backpropagation computes the gradient of the loss function with respect to weights using the mathematical chain rule. We mathematically dissect backpropagation through computational layers.'
      }
    ],
    quiz: {
      id: 'quiz-ai-ml',
      title: 'Advanced AI and Computer Science Evaluation',
      durationMinutes: 30,
      passingPercentage: 65,
      questions: [
        {
          id: 'q-a1',
          text: 'What optimization technique calculates the gradient of a loss function to adjust weights in a neural network iteratively?',
          options: ['Random Forest Search', 'Gradient Descent', 'K-Means Clustering', 'Heuristic Logic Parser'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a2',
          text: 'What mathematical rule is the core foundation for Backpropagation in deep artificial neural networks?',
          options: ['The Pythagorean Theorem', 'The Chain Rule of Calculus', 'Euler’s Identity', 'L’Hopital’s Rule'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a3',
          text: 'Which Activation Function outputs values in a strict range between 0 and 1, simulating neural activation probabilities?',
          options: ['ReLU (Rectified Linear Unit)', 'Sigmoid', 'Linear', 'Leaky ReLU'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a4',
          text: 'What is "Overfitting" in machine learning modeling?',
          options: ['The model fails to learn the training data patterns entirely', 'The model fits too closely to training data noise, degrading its ability to generalize to unseen test datasets', 'The database becomes exhausted from large array allocations', 'An error when vectors are completely empty'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a5',
          text: 'What type of machine learning uses labeled datasets to train models to match inputs directly to correct targets?',
          options: ['Unsupervised Learning', 'Reinforcement Learning', 'Supervised Learning', 'Clustering Analysis'],
          correctOptionIndex: 2
        },
        {
          id: 'q-a6',
          text: 'Which algorithm is primarily used for classification problems by finding the decision boundary (hyperplane) that maximizes structural margins?',
          options: ['Support Vector Machines (SVM)', 'K-Means', 'Apriori Algorithm', 'Decision Tree Selector'],
          correctOptionIndex: 0
        },
        {
          id: 'q-a7',
          text: 'In NLP, which layer structural revolution enabled the rise of modern Large Language Models (LLMs)?',
          options: ['Recurrent Cells (RNN)', 'Feedforward Dense Blocks', 'Transformer Attention Mechanism', 'Support Convolutions'],
          correctOptionIndex: 2
        },
        {
          id: 'q-a8',
          text: 'What does "Epoch" refer to in neural network training context?',
          options: ['One singular update pass of a single mini-batch', 'The learning rate scalar set in the configuration', 'One full pass over the entire training dataset both forward and backward', 'The activation threshold of the initial layer'],
          correctOptionIndex: 2
        },
        {
          id: 'q-a9',
          text: 'What tool can resolve model overfitting by randomly disabling subset nodes during neural network training?',
          options: ['Regularized Layer Dropout', 'Hyperplane Margin Expander', 'Batch Normalizer', 'Stochastic Vector Parser'],
          correctOptionIndex: 0
        },
        {
          id: 'q-a10',
          text: 'Which metric is computed as the geometric balance harmonic mean of Precision and Recall scoring?',
          options: ['Accuracy Rate', 'F1-Score', 'R-Squared Score', 'Mean Squared Error'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a11',
          text: 'What algorithm organizes points into K clusters by minimizing the distances from points to their nearest centroid centers?',
          options: ['Logistic Regression', 'K-Means Clustering', 'Random Gradient Forest', 'Naive Bayes'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a12',
          text: 'What does "Supervised Learning" highly rely on that "Unsupervised Learning" completely lacks?',
          options: ['Optimization engines', 'Loss functions', 'Annotated labels / targets', 'Stochastic weight evaluations'],
          correctOptionIndex: 2
        },
        {
          id: 'q-a13',
          text: 'In Deep Learning, what do "Convolutional Neural Networks" rule supreme in classifying?',
          options: ['Audio logs', 'Visual patterns and high-dimension image datasets', 'Sequential text metrics', 'Database index schemas'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a14',
          text: 'What is the role of Loss Functions inside neural networks?',
          options: ['To speed up computation of graphic arrays', 'To quantify the numerical discrepancy between model predictions and ground-truth values', 'To delete inactive weights permanently', 'To generate synthetic test prompts'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a15',
          text: 'Which Python framework is highly utilized for rapid high-performance vector calculations with ndarrays?',
          options: ['NumPy', 'Flask', 'Django', 'Requests'],
          correctOptionIndex: 0
        },
        {
          id: 'q-a16',
          text: 'What is standard hyperparameter "Alpha" representing in gradient descent settings?',
          options: ['The batch index offset', 'The Learning Rate determining the step size toward local minima', 'The overall neural network depth', 'The statistical confidence range'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a17',
          text: 'Which of these is a popular, production-grade Deep Learning framework open-sourced by Google?',
          options: ['TensorFlow/Keras', 'Django', 'Vite', 'Lucene'],
          correctOptionIndex: 0
        },
        {
          id: 'q-a18',
          text: 'What bias-variance trade-off status matches high bias?',
          options: ['Overfitting', 'Underfitting', 'Ideal Balance', 'Zero Parameter State'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a19',
          text: 'In ML systems, what is a "Confusion Matrix" used to analyze?',
          options: ['GPU cluster allocation bottlenecks', 'Performance classification breakdowns including True Positives, False Positives, and False Negatives', 'Missing records inside database indices', 'Calculus chain rules'],
          correctOptionIndex: 1
        },
        {
          id: 'q-a20',
          text: 'What generative AI concept stands for prompt engineering grounding techniques fetching external factual data on-the-fly?',
          options: ['RAG (Retrieval-Augmented Generation)', 'GAN (Generative Adversarial Networks)', 'Perplexity Tuning', 'Latent Diffusion'],
          correctOptionIndex: 0
        }
      ]
    }
  },
  {
    id: 'intro-ui-ux',
    title: 'Introduction to UI/UX Design',
    subtitle: 'Learn Design Thinking, Typography, Visual Architecture, and UI wireframing',
    description: 'Learn the essentials of visual composition and cognitive workflows. Learn deep design principles, color theory, typography pairings, interactive wireframing in modern tools, and user behavior studies. Perfect for starting a career in design.',
    category: 'Visual & UI Design',
    level: 'Beginner',
    duration: '12 hr',
    rating: 4.7,
    enrollmentCount: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80',
    isPremium: false,
    price: 0,
    lessons: [
      {
        id: 'ui-m1-l1',
        title: '1.1 The Golden Rule of White Spaces',
        type: 'article',
        duration: '15 min',
        content: 'White space (negative space) is not empty space; it is a critical layout component. It directs eyes, structures hierarchies, and gives breathing room for vital text indicators.'
      },
      {
        id: 'ui-m1-l2',
        title: '1.2 Combining Display and Body Typography',
        type: 'article',
        duration: '12 min',
        content: 'We pair fonts to establish strong rhythms. Discover why structural Sans-Serifs like Inter perform best for descriptive text blocks while geometric styles like Space Grotesk make titles pop.'
      },
      {
        id: 'ui-m2-l1',
        title: '2.1 Low-Fidelity wireframes vs Interactive Prototyping',
        type: 'article',
        duration: '14 min',
        content: 'Wireframing is the visual map of your application. Focusing purely on structure before color layouts allows designers to isolate navigational blocks, card flows, and forms.'
      }
    ],
    quiz: {
      id: 'quiz-ui-ux',
      title: 'UI/UX Visual Principles Challenge',
      durationMinutes: 30,
      passingPercentage: 65,
      questions: [
        {
          id: 'q-u1',
          text: 'What core design concept prioritizes giving UI elements sufficient spacing to prevent cluttered layouts?',
          options: ['Line height', 'Negative (White) Space', 'Gradient blending', 'Component density'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u2',
          text: 'Which font weight and styling pairing represents excellent standard typography design rules?',
          options: ['Using a wild script font for all input fields and dense numbers', 'Pairing a distinctive bold display font for headers with a clean legible sans-serif for body descriptions', 'Using a different font family for every single paragraph on the screen', 'Using entirely capitalized monospaced serif fonts for every text block'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u3',
          text: 'In user accessibility parameters (WCAG), what color contrast ratio is the bare minimum for text read-outs?',
          options: ['1:1 ratio', '1.5:1 ratio', '4.5:1 ratio', '100:1 ratio'],
          correctOptionIndex: 2
        },
        {
          id: 'q-u4',
          text: 'What does "UX" stands for in product design parameters?',
          options: ['Universal Extension', 'Utility Experience', 'User Experience', 'Unique XML'],
          correctOptionIndex: 2
        },
        {
          id: 'q-u5',
          text: 'Which step is typically performed first in a complete corporate Design Thinking process?',
          options: ['Empathize/Research', 'Ideate Mocks', 'Develop Frontend Code', 'Generate Logos'],
          correctOptionIndex: 0
        },
        {
          id: 'q-u6',
          text: 'What type of wireframe operates strictly in greyscales, simplified placeholders, and standard box shapes?',
          options: ['High-Fidelity wireframe', 'Low-Fidelity structural mock', 'Production template', 'Interactive SVG canvas'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u7',
          text: 'In web interaction standards, what is the recommended minimum touch-target size for mobile icons?',
          options: ['10px by 10px', '24px by 24px', '44px by 44px', '120px by 120px'],
          correctOptionIndex: 2
        },
        {
          id: 'q-u8',
          text: 'What does an "Eye Tracking F-Pattern" tell designers about how readers scan rich content-heavy pages?',
          options: ['Users read from bottom to top vertically', 'Users scan horizontally near the top, then move down, scanning shortly across, then scan vertically down', 'Users read pages in random circles', 'Users read monospaced code exclusively'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u9',
          text: 'What is the purpose of a Persona profile in UI design workflows?',
          options: ['To write backend Database schemas', 'To represent a target group of real end-users based on statistical behavioral goals', 'To track the user ID from auth.currentUser', 'To serve as an avatar image generator'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u10',
          text: 'What are "Micro-interactions" in user interfaces?',
          options: ['Vast database query transformations', 'Subtle, purposeful interactive details, like hover states, visual button presses, or simple checkmark animations that provide instant visual feedback', 'API routes that proxy requests', 'Enforcing a strict 30 minutes countdown'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u11',
          text: 'What is a "Breadcrumb" trail in web architecture?',
          options: ['A design style utilizing absolute round buttons', 'A secondary navigation visual display showing current structural path hierarchy', 'A list of files inside .gitignore', 'Cookies stored in local caches'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u12',
          text: 'Which visual element does a "Hero Section" contain?',
          options: ['Only the copyright footer line', 'The prominent initial layout section containing the main tagline, a value proposition, and an obvious call-to-action', 'A list of student email identifiers', 'The admin user list'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u13',
          text: 'What is "Cognitive Load" in UX terms?',
          options: ['The computational power required to parse React hooks', 'The amount of mental effort required for a user to understand and interact with an interface', 'The total size of image payloads', 'The count of active database connections'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u14',
          text: 'Why do UX designers utilize A/B Testing methods?',
          options: ['To compare two different visual versions of a webpage to see which one performs better on metrics', 'To test code on different node systems', 'To run lint and build tasks', 'To create different admin roles'],
          correctOptionIndex: 0
        },
        {
          id: 'q-u15',
          text: 'What are grid systems utilized for in card layouts?',
          options: ['To parse database indices', 'To maintain visual alignment, proportion, and structural organization of elements across varying viewports', 'To enforce payment status triggers', 'To generate animated ripples'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u16',
          text: 'An interactive mockup that resembles the final product and responds to mouse clicks is and behaves as a...?',
          options: ['Static wireframe', 'Interactive Prototype', 'HTML markup template', 'API blueprint'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u17',
          text: 'What rule describes that the time required to acquire (click/tap) a target depends on the size of the target and distance to it?',
          options: ['Fitts’ Law', 'Hick’s Law', 'Miller’s Law', 'Jakob’s Law'],
          correctOptionIndex: 0
        },
        {
          id: 'q-u18',
          text: 'What rule describes that decision time increases log-proportionally with the number and complexity of options displayed?',
          options: ['Fitts’ Law', 'Hick’s Law', 'Miller’s Law', 'Jakob’s Law'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u19',
          text: 'What is a dark/light visual contrast indicator checking?',
          options: ['Whether the app compiles under dev settings', 'Whether the visual colors provide sufficient contrast to pass WCAG readability compliance', 'Whether a user is signed in as admin', 'The total duration of the quiz'],
          correctOptionIndex: 1
        },
        {
          id: 'q-u20',
          text: 'An informational dialog that overlays the workspace and interrupts standard user workflows is called a...?',
          options: ['Banner', 'Toast notification', 'Modal / Pop-up Dialog', 'Sidebar panel'],
          correctOptionIndex: 2
        }
      ]
    }
  },
  {
    id: 'cybersec-fundamentals',
    title: 'Cybersecurity Fundamentals',
    subtitle: 'Learn defense against security risks, credential hijackings, and secure databases',
    description: 'Protect application infrastructures from malicious actors. Dive into basic protocols: network securities, symmetric and asymmetric encryptions, cross-site scriptings, database injection, and the defense of personal data logs.',
    category: 'Information Security',
    level: 'Beginner',
    duration: '16 hr',
    rating: 4.8,
    enrollmentCount: 1450,
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    isPremium: false,
    price: 0,
    lessons: [
      {
        id: 'sec-m1-l1',
        title: '1.1 The Anatomy of SQL Injection',
        type: 'article',
        duration: '22 min',
        content: 'SQL Injection occurred when user inputs are concatenated directly into SQL queries. Explore parameterized queries, escaping strings, and utilizing custom database ORMs to prevent external query hijacking.'
      },
      {
        id: 'sec-m1-l2',
        title: '1.2 Phishing, Spoofing, and Social Vector Analysis',
        type: 'article',
        duration: '14 min',
        content: 'How attackers masquerade as trusted entities to gain confidential credentials. We cover cryptographic emails, DKIM, SPF keys, and user training rules.'
      }
    ],
    quiz: {
      id: 'quiz-sec',
      title: 'Information Systems Security Assessment',
      durationMinutes: 30,
      passingPercentage: 65,
      questions: [
        {
          id: 'q-s1',
          text: 'In security engineering, what does "SQL Injection" allow attackers to achieve?',
          options: ['Upload massive image assets to raw disk storage', 'Inject malicious SQL statements into inputs, tricking databases into executing raw query strings', 'Trigger continuous client-side browser updates', 'Redirect standard user frames to static help urls'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s2',
          text: 'Which security precaution explicitly prevents SQL Injection vulnerabilities?',
          options: ['Minifying Javascript files', 'Using Parameterized Queries or modern database ORMs', 'Limiting user logins to three', 'Creating a responsive toolbar'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s3',
          text: 'What type of encryption utilizes a single shared key for both encrypting and decrypting data?',
          options: ['Symmetric Encryption', 'Asymmetric Encryption', 'Hashing algorithms', 'Tokenized claims'],
          correctOptionIndex: 0
        },
        {
          id: 'q-s4',
          text: 'What type of encryption utilizes a public key to encrypt and a private key to decrypt data?',
          options: ['Symmetric Encryption', 'Asymmetric Public-Private Encryption', 'Simple Salting', 'Array shifting'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s5',
          text: 'What does the abbreviation "XSS" stand for in web security?',
          options: ['X-linked Server Synchronization', 'Cross-Site Scripting', 'XML Security Scapes', 'Extensible Scripting Standard'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s6',
          text: 'Which attack vectors involve capturing network traffic between a user and server to steal credential cookies?',
          options: ['Man-in-the-Middle (MitM) attack', 'SQL Injection', 'Cross-Site Scripting (XSS)', 'Denial of Service (DoS)'],
          correctOptionIndex: 0
        },
        {
          id: 'q-s7',
          text: 'How can you protect stored password files from reverse dictionary lookups on a server?',
          options: ['By using simple Base64 coding strings', 'By using cryptographic hashing combined with secure, unique salts (e.g., bcrypt)', 'By keeping them inside plain JSON configurations', 'By setting the local state to read-only'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s8',
          text: 'What security model mandates verifying every request and identity synchronously, even inside corporate firewalls?',
          options: ['Trust-by-Default architecture', 'Zero-Trust security model', 'Single Sign-on framework', 'Symmetric key scheme'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s9',
          text: 'What is "Multi-Factor Authentication" (MFA)?',
          options: ['Using a stronger password configuration', 'Using multiple secret keys inside your Express API proxy', 'Enforcing multiple independent authentication factors (something you know, have, or are)', 'Splitting the database user array into four indexes'],
          correctOptionIndex: 2
        },
        {
          id: 'q-s10',
          text: 'In network protocols, what does HTTPS secure that standard HTTP exposes?',
          options: ['Web layout frameworks', 'Encrypts all communications between browser and server to protect against sniffing', 'The user role state', 'Dynamic quiz timer modules'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s11',
          text: 'In the CIA Triad of cybersecurity, what do the letters CIA stand for?',
          options: ['Central Information Authority', 'Confidentiality, Integrity, and Availability', 'Control, Isolation, and Auditing', 'Crypto, Identity, and Authentication'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s12',
          text: 'What are "DDOS" attacks designed to target in system architecture?',
          options: ['Steal user authentication tokens', 'Exhaust computing resources or bandwidth to make a service unavailable', 'Directly edit backend database schemas', 'Rename application workspace files'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s13',
          text: 'What is a "Phishing" attack?',
          options: ['Injecting custom scripts into index.html', 'Sending deceptive messages to trick users into revealing sensitive credentials or downloading malware', 'A network port scanning algorithm', 'Rotating cryptographic public keys'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s14',
          text: 'What is a "Salt" in cryptography?',
          options: ['A key used to decrypt files', 'A random string of characters added to a password before hashing to defend against dictionary attacks', 'A database indexing method', 'The timeout duration of a web socket'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s15',
          text: 'Which HTTP header provides an security layer by instructing browsers which scripts or origins are permitted to be executed?',
          options: ['Content-Security-Policy (CSP)', 'Authorization', 'User-Agent', 'Cache-Control'],
          correctOptionIndex: 0
        },
        {
          id: 'q-s16',
          text: 'What port is standard for encrypted web communications (HTTPS)?',
          options: ['Port 80', 'Port 443', 'Port 22', 'Port 3306'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s17',
          text: 'What is a "Zero-Day" vulnerability?',
          options: ['A bug that has been patched for years', 'A newly discovered software vulnerability that is currently unpatched and unknown to the vendor', 'A network socket with zero latency', 'A local storage database cleared on exit'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s18',
          text: 'Under what protocol are administrative files protected synchronously by isolating PII credentials in separate database fields?',
          options: ['RBAC modeling rules', 'Privacy-Preserving data isolation', 'Continuous route tracking', 'Dual signature algorithms'],
          correctOptionIndex: 1
        },
        {
          id: 'q-s19',
          text: 'Which firewall mechanism blocks malicious HTTP requests targeting web apps (such as SQL Injection or XSS)?',
          options: ['WAF (Web Application Firewall)', 'Network-layer routing tables', 'Asymmetric key generators', 'Vite source watchers'],
          correctOptionIndex: 0
        },
        {
          id: 'q-s20',
          text: 'Which authentication standard is standardized for delegated authorization over external apps without revealing client credentials?',
          options: ['OAuth 2.0', 'bcrypt basic security', 'JSON server parsing keys', 'Static session logs'],
          correctOptionIndex: 0
        }
      ]
    }
  }
];

// Programmatic generation of 50 additional courses
const generatorSpecs = [
  { title: "Docker Containerization in Depth", category: "Software Engineering" },
  { title: "Kubernetes Orchestration & Scaling", category: "Software Engineering" },
  { title: "Strategic CI/CD with GitLab & Jenkins", category: "Software Engineering" },
  { title: "AWS Cloud Solutions Architect masterclass", category: "Software Engineering" },
  { title: "Google Cloud Platform Professional Guide", category: "Software Engineering" },
  { title: "Azure Developer Solutions Toolkit", category: "Software Engineering" },
  { title: "Infrastructure-as-Code with Terraform", category: "Software Engineering" },
  { title: "Systems Programming with Modern Rust", category: "Software Engineering" },
  { title: "Building Microservices with Go (Golang)", category: "Software Engineering" },
  { title: "NestJS Backend Enterprise Architecture", category: "Software Engineering" },
  { title: "Django Web Framework Advanced Design", category: "Software Engineering" },
  { title: "FastAPI High-Performance APIs", category: "Software Engineering" },
  { title: "Spring Boot Microservices in Production", category: "Software Engineering" },
  { title: "SQL Database Queries & Performance Tuning", category: "Software Engineering" },
  { title: "GraphQL & Apollo Server Integrations", category: "Software Engineering" },
  { title: "SolidJS Reactivity and UI Composition", category: "Software Engineering" },
  { title: "Vue.js 3 Progressive Web Framework", category: "Software Engineering" },
  { title: "Svelte & SvelteKit Core Blueprints", category: "Software Engineering" },
  { title: "Next.js 15 Full-Stack Router Patterns", category: "Software Engineering" },
  { title: "Nuxt.js Server-Side-Rendered Apps", category: "Software Engineering" },
  { title: "React Native Mobile System Engineering", category: "Software Engineering" },
  { title: "Flutter Cross-Platform Architecture", category: "Software Engineering" },
  { title: "Swift Practical iOS App Engineering", category: "Software Engineering" },
  { title: "Kotlin Modern Android App Tooling", category: "Software Engineering" },
  { title: "Solidity & Web3 Smart Contracts Core", category: "Software Engineering" },
  { title: "WebAssembly High Performance Modules", category: "Software Engineering" },
  { title: "TensorFlow & Keras Neural Network Models", category: "Data Science & AI" },
  { title: "PyTorch Deep Learning Foundations", category: "Data Science & AI" },
  { title: "Prompt Engineering & Prompt Core Patterns", category: "Data Science & AI" },
  { title: "Vector Databases & Enterprise RAG Systems", category: "Data Science & AI" },
  { title: "Tableau Data Visualization for Teams", category: "Data Science & AI" },
  { title: "Pandas and NumPy Analytics Workshop", category: "Data Science & AI" },
  { title: "Apache Spark Large-Scale Data Warehouses", category: "Data Science & AI" },
  { title: "Hadoop Distributed Map-Reduce Principles", category: "Data Science & AI" },
  { title: "Figma Collaborative Wireframing Mastery", category: "Visual & UI Design" },
  { title: "Cognitive Heuristics & UX Research Methods", category: "Visual & UI Design" },
  { title: "Accessibility and WCAG Standards for Web", category: "Visual & UI Design" },
  { title: "Interaction Design & CSS Motion Graphics", category: "Visual & UI Design" },
  { title: "Brand Identity Design Systems Workshop", category: "Visual & UI Design" },
  { title: "Penetration Testing & Red Team Operations", category: "Information Security" },
  { title: "Applied Cryptography and Private PKI Systems", category: "Information Security" },
  { title: "Enterprise Firewalls & Network Isolation", category: "Information Security" },
  { title: "Automated DevSecOps Pipeline Integrations", category: "Information Security" },
  { title: "Ethical Hacking Tools and Port Scans", category: "Information Security" },
  { title: "Securing APIs against OWASP Top 10 Risks", category: "Information Security" },
  { title: "Redis Cache Clusters & Memory Storage", category: "Software Engineering" },
  { title: "Elasticsearch Full-Text Search Indices", category: "Software Engineering" },
  { title: "Micro-Frontend Application Strategies", category: "Software Engineering" },
  { title: "Chrome Extensions & Browser Scripting", category: "Software Engineering" },
  { title: "Product Analytics and Funnel Optimization", category: "Data Science & AI" }
];

const imagesPool = [
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80"
];

const optionsPool = [
  [
    "By employing secure, encrypted authentication handshakes dynamically",
    "By hardcoding secret API keys inside client-side templates",
    "By transferring raw credential strings via plain unencrypted HTTP buffers",
    "By deleting active session storage objects randomly on render"
  ],
  [
    "It allows highly scalable concurrent tasks without thread locks or stalls",
    "It directly increases standard server payload parameters arbitrarily",
    "It triggers real-time CSS minification on the user device",
    "It guarantees zero database reads upon client-side state initialization"
  ],
  [
    "Create a clean software abstraction layer using dependency injection",
    "Consolidate entire code logic into one singular massive file structure",
    "Rely exclusively on global shared variable states and triggers",
    "Expose sensitive process.env keys directly through client-side browser contexts"
  ],
  [
    "It enables automatically provisioned horizontal scaling and self-healing",
    "It forces UI elements to render exclusively in static layout grids",
    "It disables Tailwind padding scales on adaptive mobile views",
    "It increases local bundle sizes log-proportionally during building"
  ]
];

const GENERATED_COURSES: Course[] = generatorSpecs.map((spec, index) => {
  const id = `gen-${index + 101}`;
  const isPremium = false;
  const price = 0;
  const level: 'Beginner' | 'Intermediate' | 'Advanced' = ['Beginner', 'Intermediate', 'Advanced'][index % 3] as any;
  const durationValue = 10 + (index % 12);
  const ratingValue = Number((4.4 + ((index % 6) * 0.1)).toFixed(1));
  const enrollmentVal = 130 + (index * 13);
  const imageUrl = imagesPool[index % imagesPool.length];

  // Exactly 20 questions
  const questionsList = Array.from({ length: 20 }, (_, qIdx) => {
    let questionText = `Regarding ${spec.title}, which methodology is recommended for optimal system throughput?`;
    if (qIdx % 5 === 1) {
      questionText = `What is a primary advantage of utilizing ${spec.title} in scalable product workspaces?`;
    } else if (qIdx % 5 === 2) {
      questionText = `Which design pattern, protocol, or attribute best configures resilient services in ${spec.title}?`;
    } else if (qIdx % 5 === 3) {
      questionText = `To protect PII credentials and enforce security integrity in ${spec.title}, what is the best practice?`;
    } else if (qIdx % 5 === 4) {
      questionText = `How should software developers trace, log, or debug runtime execution exceptions in ${spec.title}?`;
    }

    return {
      id: `q-gen-${id}-${qIdx}`,
      text: `(Q${qIdx + 1}) ${questionText}`,
      options: optionsPool[qIdx % optionsPool.length],
      correctOptionIndex: qIdx % 4
    };
  });

  return {
    id,
    title: spec.title,
    subtitle: `The ultimate practical roadmap to master ${spec.title} technologies and workflows.`,
    description: `Accelerate your expertise in ${spec.title}. This specialized development course provides comprehensive, hands-on lessons designed to navigate the tools, design structures, and optimal deployment pipelines. Build responsive projects, explore deep design standards, and complete the strict 20 MCQ final exam to secure your verified Skillforge Blockchain Certified Diploma.`,
    category: spec.category,
    level,
    duration: `${durationValue} hr`,
    rating: ratingValue,
    enrollmentCount: enrollmentVal,
    imageUrl,
    isPremium,
    price,
    lessons: [
      {
        id: `les-${id}-1-1`,
        title: `1.1 System Architecture of ${spec.title}`,
        type: "video",
        duration: "15 min",
        content: `In this initial lesson, we introduce the architectural specifications and lifecycle paradigms of ${spec.title}. Learn how core parameters map to virtual configurations and how files are structured for high readability.`
      },
      {
        id: `les-${id}-1-2`,
        title: "1.2 Toolchain Setup & Initial Execution State",
        type: "article",
        duration: "20 min",
        content: "Configure proper dependencies, terminal execution runners, and verify that runtime configurations pass initial lint validation loops cleanly."
      },
      {
        id: `les-${id}-2-1`,
        title: "2.1 Advanced Configuration Methods & Optimization",
        type: "article",
        duration: "22 min",
        content: "Dive deep into caching optimizations, thread pool configurations, and garbage collection behaviors inside modern tech systems. Avoid heavy memory footprint overheads."
      }
    ],
    quiz: {
      id: `quiz-gen-${id}`,
      title: `${spec.title} Professional Evaluation`,
      durationMinutes: 30,
      passingPercentage: 65,
      questions: questionsList
    }
  };
});

function getThematicTopicForModule(courseTitle: string, moduleNum: number): string {
  const topics = [
    "Foundations & Overview",
    "Ecosystem & Initial Configuration",
    "State Management & System Operations",
    "Securing Credentials & Control Flow",
    "Continuous Delivery & Environment Setup",
    "API Endpoints & Telemetry",
    "Optimization & Memory Caching",
    "Microservices & Dynamic Scaling",
    "Diagnostics & Fault Recovery",
    "Security Integrity & Enterprise Deployment"
  ];
  return topics[(moduleNum - 1) % topics.length];
}

const REAL_YOUTUBE_EMBEDS = [
  "https://www.youtube.com/embed/Ke90Tje7VS0", // React JS Part 1
  "https://www.youtube.com/embed/rfscVS0vtbw", // Python Basics
  "https://www.youtube.com/embed/8pDquaT5QOM", // SQL Masterclass
  "https://www.youtube.com/embed/kUMe1FH4CHE", // Modern CSS
  "https://www.youtube.com/embed/1Rs2ND1ryYc", // JS Mechanics
  "https://www.youtube.com/embed/3PHXvlpOkf4", // Data Analytics
  "https://www.youtube.com/embed/zJSY8tJY_mM", // Docker Engines
  "https://www.youtube.com/embed/9GbL3T_u8Sg", // Git Pipeline
  "https://www.youtube.com/embed/p1Ond0E9PZ8", // TypeScript Fundamentals
  "https://www.youtube.com/embed/6l8GvDp50p4", // NextJS Router Flow
  "https://www.youtube.com/embed/HXR-o8W6ZgA", // Tailwind CSS Toolkit
  "https://www.youtube.com/embed/WXsD0Zgkpco", // NodeJS Server Architecture
  "https://www.youtube.com/embed/fBNz5xF-Kx4", // Express API Orchestration
  "https://www.youtube.com/embed/u4alYhUAtA0", // Python Django Web
  "https://www.youtube.com/embed/pKd0Rpw7O48", // React Native Mobile
  "https://www.youtube.com/embed/7fHN5dffpaU"  // Deep Compiler Typings
];

function getThematicQuestion(courseTitle: string, topic: string, qNum: number): { text: string; options: string[]; correctOptionIndex: number } {
  const candidates = getCandidateVideoIds(courseTitle, topic);
  const videoId = candidates[qNum % candidates.length] || ALL_VERIFIED_VIDEOS[qNum % ALL_VERIFIED_VIDEOS.length];

  const subdivisionTitles = [
    "Core Foundations & Principles",
    "Technical Architecture & Patterns",
    "Advanced Implementations & Deep Dive",
    "Real-World Deployment & Operations",
    "Hands-On Laboratory & Exercises"
  ];
  const subdivisionName = subdivisionTitles[(qNum - 1) % subdivisionTitles.length];
  const lessonTitle = `Part ${((qNum - 1) % 3) + 1}: ${topic} (${subdivisionName})`;

  let text = "";
  let rawOptions: string[] = [];
  let originalCorrectIndex = 0;

  if (qNum >= 8) {
    // Scenario-Based Questions (Q8, Q9, Q10)
    const scenarios = [
      {
        text: `Based on a practical scenario where your enterprise system experiences a latency spike when deploying "${topic}", which design pattern mitigates this thread stall?`,
        options: [
          `Configure asynchronous throttling proxies paired with read-aside caching locks inside Redis.`,
          `Disable the horizontal scaling clusters and route traffic through unencrypted HTTP buffers.`,
          `Consolidate the backend controllers into one monstrous monolithic file run on the standard web browser.`,
          `Delete active student enrollment records from the cache to artificially reduce ingress metrics.`
        ],
        correctIndex: 0
      },
      {
        text: `When a developer is shown committing private keys to public configurations inside the "${topic}" tier, what is the correct corrective instruction?`,
        options: [
          `Isolate the sensitive secrets behind server-side custom environment wrappers, preventing browser-side exposure.`,
          `Prefix all sensitive values with VITE_ so that they are exposed to the browser console logs of all visiting graduates.`,
          `Instruct them to encode the credentials using custom HTML attributes on public card layouts.`,
          `Ignore the warning since the development port runs entirely locally inside Node containers.`
        ],
        correctIndex: 0
      },
      {
        text: `According to standard web accessibility guidelines, what action should you execute if an audit shows poor color contrasts on your active outline borders?`,
        options: [
          `Re-style using accessible high-contrast Tailwind slate classes coupled with proper ARIA labels and responsive viewport rules.`,
          `Remove color gradients entirely and restrict access exclusively to users using wide desktop resolutions.`,
          `Hardcode inline style elements to force the display to a monochrome layout structure.`,
          `Ask the user to disable their local browser accessibility features during active tests.`
        ],
        correctIndex: 0
      }
    ];
    const item = scenarios[(qNum - 8) % scenarios.length];
    text = item.text;
    rawOptions = [...item.options];
    originalCorrectIndex = item.correctIndex;
  } else if (qNum >= 5) {
    // True/False Questions (Q5, Q6, Q7)
    const tfList = [
      {
        text: `True or False: Safe state management architectures in "${topic}" demand that developers strictly avoid using uncontrolled mutable global state objects.`,
        options: ["True", "False"],
        correctIndex: 0
      },
      {
        text: `True or False: Setting a low contrasting background is the recommended way to comply with modern WCAG viewport standards.`,
        options: ["True", "False"],
        correctIndex: 1
      },
      {
        text: `True or False: Standard instances of "${topic}" require continuous thread locking mechanisms, completely bypassing modern asynchronous event loops.`,
        options: ["True", "False"],
        correctIndex: 1
      }
    ];
    const item = tfList[(qNum - 5) % tfList.length];
    text = item.text;
    rawOptions = [...item.options];
    originalCorrectIndex = item.correctIndex;
  } else {
    // Standard Multiple-Choice Questions (Q1, Q2, Q3, Q4)
    const mcqs = [
      {
        text: `What is the recommended design convention when initiating the core configurations of the "${topic}" module?`,
        options: [
          `Structure components using modular functional files to prevent token overflows and maintain clear separation of concerns.`,
          `Pack the entire application's source code into one sole executable file to minimize folder traversal actions.`,
          `Maintain all application secrets in client-side HTML tags to speed up runtime environment reading.`,
          `Disable the linter files to ensure that styling exceptions do not block container compilation.`
        ],
        correctIndex: 0
      },
      {
        text: `Which architectural utility best prevents cascading system failures inside a deployed "${topic}" program?`,
        options: [
          `Decoupled systems abstractions implemented through dependency injection hooks and strict interface boundaries.`,
          `Deep nesting of try-catch blocks without logging or bubble triggers.`,
          `Hardcoded routing variables bound to the default development port of the container.`,
          `Writing standard styling frameworks inside raw canvas pixel buffers.`
        ],
        correctIndex: 0
      },
      {
        text: `How does a premium enterprise framework handle unexpected runtime exceptions within the "${topic}" workflow?`,
        options: [
          `By routing execution pathways through safe standby controllers with automated state recovery.`,
          `By instantly reloading the user viewport and erasing temporary student progress data tags.`,
          `By warning the visitor through repetitive blocking popups that arrest background actions.`,
          `By completely disabling secure database channels and falling back to memory leaks.`
        ],
        correctIndex: 0
      },
      {
        text: `What is the main advantage of deploying "${topic}" systems within modern scalable cloud environments?`,
        options: [
          `Rapid auto-provisioning, horizontal resource elasticity, and persistent self-healing capabilities.`,
          `Forced rendering of visual structures within rigid static table cells only.`,
          `Eliminating the need to support keyboard navigation or alternative font scales.`,
          `Ensuring that local browser memories are permanently cleared upon session timeouts.`
        ],
        correctIndex: 0
      }
    ];
    const item = mcqs[(qNum - 1) % mcqs.length];
    text = item.text;
    rawOptions = [...item.options];
    originalCorrectIndex = item.correctIndex;
  }

  // Shuffle options randomly
  const optionsWithIndex = rawOptions.map((opt, idx) => ({ opt, isCorrect: idx === originalCorrectIndex }));
  for (let i = optionsWithIndex.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = optionsWithIndex[i];
    optionsWithIndex[i] = optionsWithIndex[j];
    optionsWithIndex[j] = temp;
  }

  const shuffledOptions = optionsWithIndex.map(item => item.opt);
  const correctOptionIndex = optionsWithIndex.findIndex(item => item.isCorrect);

  return {
    text,
    options: shuffledOptions,
    correctOptionIndex
  };
}

const ALL_VERIFIED_VIDEOS = [
  "x7X9w_GIm1s", "DHjqpvDnNGE", "Tn6-PIqc4UM", "Sklc_fQB5RI", "ok-plXXHlWw",
  "OEV8gMkCHXQ", "jo_BPyUi_T0", "hwP7WQkmECE", "zsjvFFKOm3c", "n2Fluyr3lsc",
  "l9AzO1FMgM8", "MNeX4EGtR5Y", "5C_HPTdngTs", "4ny_94nS9G4", "zQnOBzgSZVE",
  "Gjnup-Puqps", "rrB13utjYV4", "Gp1GpVyD6p0", "GrJP3yFn2SA", "nhBVLh50IAY",
  "A7gR3yiDH_4", "a7_WFUlV7Wk", "n7SscJAt9o8", "lHhRhPV--G0", "F9UC9DY-vIU",
  "6s4_V7v-49E", "JIbY1D3Hyio", "eIQh02xuVw0", "rYQgy8QDEBI", "IVS_20K7t3A",
  "jP5_g_g-D0w", "mr15Xzb1Ook", "6Zfu5zhyiR4", "9uY6_T3ZbyI", "rv3Yq-B8y4I",
  "pSAtuIInKQA"
];

function getCandidateVideoIds(courseTitle: string, partTitle: string): string[] {
  const titleLower = (courseTitle + " " + partTitle).toLowerCase();
  
  if (titleLower.includes("business") || titleLower.includes("administration") || titleLower.includes("management") || titleLower.includes("leadership") || titleLower.includes("project") || titleLower.includes("human resource") || titleLower.includes("talent") || titleLower.includes("marketing") || titleLower.includes("finance") || titleLower.includes("accounting") || titleLower.includes("operations") || titleLower.includes("logistics") || titleLower.includes("safety") || titleLower.includes("public") || titleLower.includes("emotional") || titleLower.includes("empathy")) {
    return ["IVS_20K7t3A", "jP5_g_g-D0w", "6s4_V7v-49E"];
  }
  if (titleLower.includes("django")) {
    return ["F5mRW0jo-U4", "x7X9w_GIm1s"];
  }
  if (titleLower.includes("flask")) {
    return ["Qr4QMBUPh2c", "x7X9w_GIm1s"];
  }
  if (titleLower.includes("python")) {
    return ["x7X9w_GIm1s", "rfscVS0vtbw"];
  }
  if (titleLower.includes("next.js") || titleLower.includes("nextjs")) {
    return ["Sklc_fQB5RI", "DHjqpvDnNGE"];
  }
  if (titleLower.includes("react") || titleLower.includes("solidjs") || titleLower.includes("native") || titleLower.includes("svelte")) {
    return ["Tn6-PIqc4UM", "rv3Yq-B8y4I", "Ke90Tje7VS0"];
  }
  if (titleLower.includes("javascript") || titleLower.includes("js")) {
    return ["DHjqpvDnNGE", "PkZNo7MFNFg"];
  }
  if (titleLower.includes("html") || titleLower.includes("css") || titleLower.includes("tailwind") || titleLower.includes("style") || titleLower.includes("design") || titleLower.includes("figma") || titleLower.includes("ux") || titleLower.includes("ui") || titleLower.includes("brand") || titleLower.includes("accessibility") || titleLower.includes("wcag") || titleLower.includes("motion") || titleLower.includes("interaction") || titleLower.includes("frontend")) {
    return ["ok-plXXHlWw", "OEV8gMkCHXQ", "mr15Xzb1Ook", "6Zfu5zhyiR4"];
  }
  if (titleLower.includes("node") || titleLower.includes("express") || titleLower.includes("backend") || titleLower.includes("nestjs") || titleLower.includes("rest api") || titleLower.includes("api")) {
    return ["jo_BPyUi_T0", "fBNz5xF-Kx4"];
  }
  if (titleLower.includes("git") || titleLower.includes("ci/cd") || titleLower.includes("gitlab") || titleLower.includes("pipeline") || titleLower.includes("jenkins") || titleLower.includes("devsecops")) {
    return ["hwP7WQkmECE", "RGOj5yH7evk"];
  }
  if (titleLower.includes("sql") || titleLower.includes("database") || titleLower.includes("postgres") || titleLower.includes("mysql") || titleLower.includes("query") || titleLower.includes("redis") || titleLower.includes("elasticsearch") || titleLower.includes("mongodb")) {
    return ["zsjvFFKOm3c", "n2Fluyr3lsc", "HXV3zeQKqGY"];
  }
  if (titleLower.includes("java ") || titleLower.includes("spring") || titleLower.includes("microservices")) {
    return ["l9AzO1FMgM8", "A74TOX803D0"];
  }
  if (titleLower.includes("c++") || titleLower.includes("rust") || titleLower.includes("go ") || titleLower.includes("golang") || titleLower.includes("webassembly") || titleLower.includes("systems programming")) {
    return ["MNeX4EGtR5Y", "5C_HPTdngTs", "4ny_94nS9G4"];
  }
  if (titleLower.includes("typescript") || titleLower.includes("compiler")) {
    return ["zQnOBzgSZVE", "30LWjhZzg50"];
  }
  if (titleLower.includes("docker") || titleLower.includes("container")) {
    return ["Gjnup-Puqps", "fqMOX6JJhGo"];
  }
  if (titleLower.includes("linux")) {
    return ["rrB13utjYV4", "sWbUDq4S6Y8"];
  }
  if (titleLower.includes("data structures")) {
    return ["Gp1GpVyD6p0", "pkYVOmU3MgA"];
  }
  if (titleLower.includes("algorithm")) {
    return ["Gp1GpVyD6p0", "ua-CiDNNj30"];
  }
  if (titleLower.includes("machine learning") || titleLower.includes("deep learning") || titleLower.includes("neural") || titleLower.includes("tensorflow") || titleLower.includes("pytorch") || titleLower.includes("keras") || titleLower.includes("ai") || titleLower.includes("vector") || titleLower.includes("rag") || titleLower.includes("pandas") || titleLower.includes("numpy") || titleLower.includes("prompt") || titleLower.includes("analytics") || titleLower.includes("spark") || titleLower.includes("hadoop")) {
    return ["GrJP3yFn2SA", "NWONeJKn6kc"];
  }
  if (titleLower.includes("vue") || titleLower.includes("nuxt")) {
    return ["nhBVLh50IAY", "pSAtuIInKQA"];
  }
  if (titleLower.includes("angular")) {
    return ["A7gR3yiDH_4", "3dHNOWTI7H8"];
  }
  if (titleLower.includes("php")) {
    return ["a7_WFUlV7Wk", "OK_JCtrrv-c"];
  }
  if (titleLower.includes("swift") || titleLower.includes("ios") || titleLower.includes("flutter") || titleLower.includes("mobile system") || titleLower.includes("kotlin") || titleLower.includes("android")) {
    return ["n7SscJAt9o8", "lHhRhPV--G0", "F9UC9DY-vIU"];
  }
  if (titleLower.includes("cyber") || titleLower.includes("security") || titleLower.includes("pentest") || titleLower.includes("hacking") || titleLower.includes("firewall") || titleLower.includes("cryptography") || titleLower.includes("owasp")) {
    return ["6s4_V7v-49E", "U_P23SqJaDc"];
  }
  if (titleLower.includes("aws") || titleLower.includes("cloud") || titleLower.includes("gcp") || titleLower.includes("azure") || titleLower.includes("terraform") || titleLower.includes("infrastructure-as-code") || titleLower.includes("kubernetes") || titleLower.includes("orchestration")) {
    return ["JIbY1D3Hyio", "3hLmDS179YE"];
  }
  if (titleLower.includes("graphql") || titleLower.includes("apollo")) {
    return ["eIQh02xuVw0", "ed8SaXjPo_8"];
  }
  if (titleLower.includes("blockchain") || titleLower.includes("solidity") || titleLower.includes("web3")) {
    return ["rYQgy8QDEBI", "9uY6_T3ZbyI"];
  }
  
  return ALL_VERIFIED_VIDEOS;
}

export function getUniqueVideoIdForCourse(courseTitle: string, partTitle: string, fallbackIndex: number, assignedSet: Set<string>): string {
  const candidates = getCandidateVideoIds(courseTitle, partTitle);
  
  // Find the first candidate that hasn't been assigned yet in this course
  let selected = candidates.find(id => !assignedSet.has(id));
  
  // If all candidates are assigned, find the first from the global pool that hasn't been assigned
  if (!selected) {
    selected = ALL_VERIFIED_VIDEOS.find(id => !assignedSet.has(id));
  }
  
  // Ultimate fallback if the course somehow has more than 43 lessons
  if (!selected) {
    selected = ALL_VERIFIED_VIDEOS[fallbackIndex % ALL_VERIFIED_VIDEOS.length];
  }
  
  assignedSet.add(selected);
  return selected;
}

function getRelevantVideoId(courseTitle: string, partTitle: string, fallbackIndex: number): string {
  const candidates = getCandidateVideoIds(courseTitle, partTitle);
  return candidates[fallbackIndex % candidates.length];
}

export function getVideoDurationSeconds(videoId: string): number {
  const cleanId = videoId.split('?')[0];
  const durations: Record<string, number> = {
    "x7X9w_GIm1s": 130, // Python
    "DHjqpvDnNGE": 140, // JS
    "Tn6-PIqc4UM": 120, // React
    "Sklc_fQB5RI": 135, // Next.js
    "ok-plXXHlWw": 125, // HTML
    "OEV8gMkCHXQ": 145, // CSS
    "jo_BPyUi_T0": 130, // Node.js
    "hwP7WQkmECE": 150, // Git
    "zsjvFFKOm3c": 140, // SQL
    "n2Fluyr3lsc": 135, // Postgres
    "l9AzO1FMgM8": 125, // Java
    "MNeX4EGtR5Y": 130, // C++
    "5C_HPTdngTs": 145, // Rust
    "4ny_94nS9G4": 140, // Go
    "zQnOBzgSZVE": 135, // TypeScript
    "Gjnup-Puqps": 155, // Docker
    "rrB13utjYV4": 140, // Linux
    "Gp1GpVyD6p0": 130, // Algorithms
    "GrJP3yFn2SA": 145, // ML
    "nhBVLh50IAY": 135, // Vue
    "A7gR3yiDH_4": 140, // Angular
    "a7_WFUlV7Wk": 130, // PHP
    "n7SscJAt9o8": 120, // Swift
    "lHhRhPV--G0": 125, // Flutter
    "F9UC9DY-vIU": 125, // Kotlin
    "6s4_V7v-49E": 140, // Cybersecurity
    "JIbY1D3Hyio": 135, // AWS
    "eIQh02xuVw0": 130, // GraphQL
    "rYQgy8QDEBI": 145, // Blockchain
    "IVS_20K7t3A": 130, // Agile
    "jP5_g_g-D0w": 125, // Scrum
    "mr15Xzb1Ook": 130, // Tailwind
    "6Zfu5zhyiR4": 110, // Flexbox
    "9uY6_T3ZbyI": 140, // Solidity
    "rv3Yq-B8y4I": 125, // Svelte
    "pSAtuIInKQA": 130, // Nuxt
    "rfscVS0vtbw": 14400, // Python Basics
    "PkZNo7MFNFg": 12600, // JavaScript Full
    "mU6anWqZJcc": 11000, // HTML & CSS
    "bMknfKXIFA8": 10000, // React Beginners
    "fBNz5xF-Kx4": 5400,  // Node.js Crash
    "RGOj5yH7evk": 4000,  // Git & GitHub
    "HXV3zeQKqGY": 14400, // SQL Basics
    "1Rs2ND1ryYc": 14400, // CSS Full Course
    "A74TOX803D0": 14400, // Java Beginners
    "vLnPwxZdW4Y": 14400, // C++ Full Course
    "30LWjhZzg50": 12600, // TypeScript
    "4CqbcIstHE4": 10800, // MongoDB Full
    "fqMOX6JJhGo": 7200,  // Docker Beginners
    "sWbUDq4S6Y8": 14400, // Linux Basics
    "pkYVOmU3MgA": 14400, // Data Structures
    "ua-CiDNNj30": 14400, // Algorithms
    "NWONeJKn6kc": 10800, // Machine Learning
    "F5mRW0jo-U4": 12600, // Django Full
    "Qr4QMBUPh2c": 10800, // Flask Tutorial
    "qZXt1Aom3Cs": 10800, // Vue.js Crash
    "3dHNOWTI7H8": 10800, // Angular Basics
    "OK_JCtrrv-c": 14400, // PHP Beginners
    "comQ1-x2a1Q": 14400, // Swift iOS
    "BCSlZIUj18Y": 14400, // Kotlin Android
    "U_P23SqJaDc": 14400, // Cybersecurity Intro
    "3hLmDS179YE": 14400, // AWS Basics
    "X48VuDVv0do": 12600, // Kubernetes
    "ed8SaXjPo_8": 7200,  // GraphQL Intro
    "0sOvCWFmrtA": 10800, // REST API Design
    "M576WGiDBdQ": 14400,  // Blockchain Dev
    "FTFaQW1ZfQ0": 21600   // Project Management / Business Full
  };
  return durations[cleanId] || 120;
}

export function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) {
    return "N/A"; // show N/A instead of Calculating...
  }
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hrs === 0) return `${mins} min`;
  if (mins === 0) return `${hrs} hr`;
  return `${hrs} hr ${mins} min`;
}

export function cleanPartTitle(rawTitle: string): string {
  const prefixMatch = rawTitle.match(/^(Part\s+\d+:\s*)/i);
  const prefix = prefixMatch ? prefixMatch[1].toUpperCase() : "";
  const titleAfterPrefix = prefixMatch ? rawTitle.substring(prefixMatch[1].length) : rawTitle;
  
  const match = titleAfterPrefix.match(/\(([^)]+)\)/);
  if (match) {
    return prefix + match[1];
  }
  return rawTitle;
}

export function isPartLoading(part: any): boolean {
  return false;
}

export function isModuleLoading(mod: any): boolean {
  return false;
}

export function isCourseLoading(course: any): boolean {
  return false;
}

export function getModuleDuration(mod: any): number {
  const parts = mod.parts || mod.lessons || [];
  return parts.reduce((sum: number, p: any) => {
    const s = p.durationSeconds;
    return sum + (s && s > 0 ? s : 0);
  }, 0);
}

export function getCourseDuration(course: any): number {
  if (course.lessons) {
    return course.lessons.reduce((sum: number, l: any) => sum + (l.durationSeconds || 0), 0);
  }
  const modules = course.modules || [];
  return modules.reduce((sum: number, m: any) => sum + getModuleDuration(m), 0);
}


const UNIATHENA_TOPICS_MAP: Record<string, string[]> = {
  "Executive Diploma in Business Administration": [
    "Principles of Modern Business Management",
    "Strategic Planning & Organizational Behavior",
    "Marketing Strategy & Consumer Insights",
    "Operational Efficiency & Business Economics"
  ],
  "Executive Diploma in Project Management": [
    "Project Initiation & Stakeholder Planning",
    "Agile Methodologies & Scrum Frameworks",
    "Risk Management & Quality Assurance",
    "Project Execution, Scheduling & Delivery"
  ],
  "Executive Diploma in Human Resource Management": [
    "Strategic Human Resource & Workforce Planning",
    "Talent Acquisition & Employee Onboarding",
    "Performance Appraisals & Compensation Management",
    "Labor Relations, Compliance & Workplace Culture"
  ],
  "Executive Diploma in Supply Chain & Logistics Management": [
    "Supply Chain Strategy & Network Design",
    "Procurement, Sourcing & Supplier Relations",
    "Inventory Management & Warehouse Operations",
    "Transportation Logistics & Distribution Networks"
  ],
  "Executive Diploma in Business Analytics": [
    "Data-Driven Decision Making Foundations",
    "Statistical Analysis & Predictive Modeling",
    "Data Visualization & Business Intelligence",
    "Prescriptive Analytics & Big Data Applications"
  ],
  "Executive Diploma in Digital Marketing": [
    "Digital Marketing Fundamentals & SEO",
    "Social Media Strategy & Content Marketing",
    "Pay-Per-Click Advertising & Email Campaigns",
    "Marketing Analytics & Conversion Optimization"
  ],
  "Executive Diploma in Strategic Management & Leadership": [
    "Leadership Theories & Executive Presence",
    "Strategic Formulation & Competitive Edge",
    "Leading Organizational Change & Innovation",
    "Corporate Governance, Ethics & Responsibility"
  ],
  "Executive Diploma in Healthcare Management": [
    "Healthcare Systems & Public Policy",
    "Clinical Operations & Quality Improvement",
    "Healthcare Finance & Resource Management",
    "Health Information Technology & Patient Privacy"
  ],
  "Executive Diploma in Tourism & Hospitality Management": [
    "Introduction to Hospitality & Tourism Industry",
    "Guest Relations & Service Quality Excellence",
    "Hotel & Resort Operations Management",
    "Sustainable Tourism & Destination Marketing"
  ],
  "Executive Diploma in Environmental Health and Safety Management": [
    "Occupational Health & Safety Foundations",
    "Hazard Identification & Risk Assessments",
    "Environmental Auditing & Waste Management",
    "Emergency Preparedness & Regulatory Compliance"
  ],
  "Executive Diploma in Finance & Accounting": [
    "Financial Accounting & Balance Sheet Analysis",
    "Managerial Accounting & Cost Controls",
    "Corporate Finance & Capital Budgeting",
    "Financial Markets, Taxation & Audit Practices"
  ],
  "Executive Diploma in Operations Management": [
    "Operations Strategy & Process Design",
    "Capacity Planning & Lean Manufacturing",
    "Quality Management & Six Sigma Principles",
    "Service Operations & Global Capacity Management"
  ],
  "Executive Diploma in Public Administration": [
    "Public Policy Formulation & Analysis",
    "Bureaucratic Leadership & Governance",
    "Public Budgeting & Financial Management",
    "Ethics, Integrity & Law in Public Sectors"
  ],
  "Executive Diploma in Information Technology": [
    "Enterprise IT Systems & Infrastructure",
    "Database Systems & Information Management",
    "Cybersecurity Frameworks & Asset Protection",
    "Cloud Computing, APIs & IT Service Delivery"
  ],
  "Masterclass in Enterprise Risk Management": [
    "Risk Governance & Culture Foundations",
    "Risk Identification, Assessment & Analytics",
    "Risk Mitigation Strategies & Controls",
    "Crisis Management & Business Continuity"
  ],
  "Masterclass in Emotional Intelligence": [
    "Self-Awareness & Emotional Self-Regulation",
    "Social Awareness & Developing Empathy",
    "Relationship Management & Constructive Feedback",
    "Resilience, Motivation & Conscious Leadership"
  ]
};

const UNIATHENA_COURSES_RAW: any[] = [
  {
    id: "ua-ba-301",
    title: "Executive Diploma in Business Administration",
    subtitle: "Develop essential leadership, operational, and strategic management skills",
    description: "Equip yourself with the tools required to lead modern teams, streamline corporate operations, and construct robust strategic corporate frameworks.",
    category: "UniAthena Short Courses",
    level: "Beginner",
    duration: "12 hr",
    rating: 4.8,
    enrollmentCount: 3450,
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-ba-301",
      title: "Executive Diploma in Business Administration Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-pm-302",
    title: "Executive Diploma in Project Management",
    subtitle: "Master project lifecycles, Agile scrum, risk management, and scheduling",
    description: "Learn high-level project coordination principles, including Gantt scheduling, agile development cycles, and continuous mitigation protocols.",
    category: "UniAthena Short Courses",
    level: "Intermediate",
    duration: "14 hr",
    rating: 4.9,
    enrollmentCount: 4120,
    imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-pm-302",
      title: "Executive Diploma in Project Management Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-hrm-303",
    title: "Executive Diploma in Human Resource Management",
    subtitle: "Learn modern talent acquisition, employee relations, and HR strategies",
    description: "Become a proficient HR leader. Master staffing strategies, conflict resolution, performance appraisal designs, and organizational culture building.",
    category: "UniAthena Short Courses",
    level: "Beginner",
    duration: "10 hr",
    rating: 4.7,
    enrollmentCount: 2900,
    imageUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-hrm-303",
      title: "Executive Diploma in Human Resource Management Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-scl-304",
    title: "Executive Diploma in Supply Chain & Logistics Management",
    subtitle: "Understand logistics networks, inventory systems, and procurement",
    description: "Optimize global flows. Study freight systems, inventory models, tactical sourcing, and manufacturing logistics operations.",
    category: "UniAthena Short Courses",
    level: "Intermediate",
    duration: "15 hr",
    rating: 4.8,
    enrollmentCount: 1850,
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-scl-304",
      title: "Executive Diploma in Supply Chain & Logistics Management Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-ban-305",
    title: "Executive Diploma in Business Analytics",
    subtitle: "Analyze data-driven insights, decision making, and quantitative research",
    description: "Harness the power of data. Formulate business solutions using diagnostic dashboards, statistical models, and predictive algorithms.",
    category: "UniAthena Short Courses",
    level: "Advanced",
    duration: "16 hr",
    rating: 4.9,
    enrollmentCount: 2200,
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-ban-305",
      title: "Executive Diploma in Business Analytics Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-dm-306",
    title: "Executive Diploma in Digital Marketing",
    subtitle: "Master SEO, social media marketing, content strategies, and web campaigns",
    description: "Accelerate business growth online. Design ROI-driven organic search strategies, programmatic advertisement pools, and email workflows.",
    category: "UniAthena Short Courses",
    level: "Beginner",
    duration: "11 hr",
    rating: 4.8,
    enrollmentCount: 5600,
    imageUrl: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-dm-306",
      title: "Executive Diploma in Digital Marketing Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-sml-307",
    title: "Executive Diploma in Strategic Management & Leadership",
    subtitle: "Drive organizational change, strategic planning, and leadership excellence",
    description: "Inspire high-performance teams. Build core vision parameters, execute strategic pivots, and establish standard governance rules.",
    category: "UniAthena Short Courses",
    level: "Advanced",
    duration: "13 hr",
    rating: 4.9,
    enrollmentCount: 3100,
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-sml-307",
      title: "Executive Diploma in Strategic Management & Leadership Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-hm-308",
    title: "Executive Diploma in Healthcare Management",
    subtitle: "Understand healthcare operations, clinical quality, and public health systems",
    description: "Manage medical environments effectively. Focus on clinical excellence standards, healthcare resource allocations, and patient records privacy.",
    category: "UniAthena Short Courses",
    level: "Intermediate",
    duration: "14 hr",
    rating: 4.6,
    enrollmentCount: 1540,
    imageUrl: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-hm-308",
      title: "Executive Diploma in Healthcare Management Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-thm-309",
    title: "Executive Diploma in Tourism & Hospitality Management",
    subtitle: "Learn customer experience, resort operations, and international tourism",
    description: "Deliver premium hospitality services. Study destination branding schemes, guest loyalty cycles, and sustainable tourism standards.",
    category: "UniAthena Short Courses",
    level: "Beginner",
    duration: "12 hr",
    rating: 4.7,
    enrollmentCount: 2300,
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-thm-309",
      title: "Executive Diploma in Tourism & Hospitality Management Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-ehs-310",
    title: "Executive Diploma in Environmental Health and Safety Management",
    subtitle: "Implement workplace safety, environmental hazard audits, and risk controls",
    description: "Guard workplace safety. Implement occupational risk mitigations, ISO auditing standards, and environmental waste safety guidelines.",
    category: "UniAthena Short Courses",
    level: "Intermediate",
    duration: "15 hr",
    rating: 4.8,
    enrollmentCount: 1250,
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-ehs-310",
      title: "Executive Diploma in Environmental Health and Safety Management Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-fa-311",
    title: "Executive Diploma in Finance & Accounting",
    subtitle: "Understand balance sheets, strategic financial planning, and corporate tax",
    description: "Demystify corporate balance sheets. Master budgeting, investment assessment, taxation guidelines, and standard audit schedules.",
    category: "UniAthena Short Courses",
    level: "Intermediate",
    duration: "14 hr",
    rating: 4.9,
    enrollmentCount: 2750,
    imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-fa-311",
      title: "Executive Diploma in Finance & Accounting Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-om-312",
    title: "Executive Diploma in Operations Management",
    subtitle: "Operations strategy, capacity planning, Lean manufacturing and Six Sigma",
    description: "Maximize process yield. Focus on capacity optimizations, Lean management systems, Six Sigma checklists, and distribution flows.",
    category: "UniAthena Short Courses",
    level: "Intermediate",
    duration: "13 hr",
    rating: 4.8,
    enrollmentCount: 1980,
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-om-312",
      title: "Executive Diploma in Operations Management Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-pa-313",
    title: "Executive Diploma in Public Administration",
    subtitle: "Public policy formulation, bureaucratic leadership, and public finance",
    description: "Manage public sectors effectively. Explore policy-making, public treasury systems, civic ethics, and democratic compliance standards.",
    category: "UniAthena Short Courses",
    level: "Intermediate",
    duration: "14 hr",
    rating: 4.7,
    enrollmentCount: 1100,
    imageUrl: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-pa-313",
      title: "Executive Diploma in Public Administration Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-it-314",
    title: "Executive Diploma in Information Technology",
    subtitle: "Enterprise IT infrastructure, database management, and cloud architecture",
    description: "Master modern enterprise IT. Study server infrastructure, PostgreSQL databases, asset firewalls, and cloud service delivery pipelines.",
    category: "UniAthena Short Courses",
    level: "Intermediate",
    duration: "13 hr",
    rating: 4.8,
    enrollmentCount: 3800,
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-it-314",
      title: "Executive Diploma in Information Technology Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-erm-315",
    title: "Masterclass in Enterprise Risk Management",
    subtitle: "Risk governance, assessment analytics, risk mitigation, and crisis management",
    description: "Protect organizational value. Establish risk appetites, audit control points, and structure continuous business continuity plans.",
    category: "UniAthena Short Courses",
    level: "Advanced",
    duration: "8 hr",
    rating: 4.9,
    enrollmentCount: 1650,
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-erm-315",
      title: "Masterclass in Enterprise Risk Management Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  },
  {
    id: "ua-ei-316",
    title: "Masterclass in Emotional Intelligence",
    subtitle: "Self-awareness, social empathy, conflict resolution, and leadership",
    description: "Elevate your leadership quotient. Practice emotional self-regulation, develop high-level social empathy, and direct positive team outcomes.",
    category: "UniAthena Short Courses",
    level: "Beginner",
    duration: "6 hr",
    rating: 4.9,
    enrollmentCount: 4300,
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    isPremium: false,
    price: 0,
    modules: [],
    quiz: {
      id: "quiz-ua-ei-316",
      title: "Masterclass in Emotional Intelligence Professional Evaluation",
      durationMinutes: 30,
      passingPercentage: 65,
      questions: []
    }
  }
];

export function getRelevantImageForTopic(courseTitle: string, topic: string, partNum: number): string {
  const images = {
    web: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=800&q=80"
    ],
    ai: [
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80"
    ],
    ui: [
      "https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80"
    ],
    security: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=800&q=80"
    ],
    cloud: [
      "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80"
    ],
    business: [
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
    ]
  };

  const combined = (courseTitle + " " + topic).toLowerCase();
  let pool = images.web;

  if (combined.includes("intelligence") || combined.includes("learning") || combined.includes("ai") || combined.includes("ml") || combined.includes("data") || combined.includes("tensor") || combined.includes("pyt") || combined.includes("spark")) {
    pool = images.ai;
  } else if (combined.includes("security") || combined.includes("cyber") || combined.includes("crypt") || combined.includes("penetration") || combined.includes("hacking") || combined.includes("owasp") || combined.includes("firewall")) {
    pool = images.security;
  } else if (combined.includes("ui") || combined.includes("ux") || combined.includes("design") || combined.includes("figma") || combined.includes("wirefram") || combined.includes("visual") || combined.includes("heuristics") || combined.includes("motion")) {
    pool = images.ui;
  } else if (combined.includes("docker") || combined.includes("kubernetes") || combined.includes("cloud") || combined.includes("aws") || combined.includes("azure") || combined.includes("terraform") || combined.includes("infrastructure") || combined.includes("ci/cd") || combined.includes("devops")) {
    pool = images.cloud;
  } else if (combined.includes("business") || combined.includes("admin") || combined.includes("management") || combined.includes("project") || combined.includes("risk") || combined.includes("public") || combined.includes("leadership") || combined.includes("emotional")) {
    pool = images.business;
  }

  const index = Math.abs(partNum + topic.length) % pool.length;
  return pool[index];
}

function getWebDevModuleTopics(moduleNum: number): string[] {
  const topicsMap: Record<number, string[]> = {
    1: [
      "The Internet & World Wide Web",
      "IP Addresses and DNS (Domain Name System)",
      "The HTTP/HTTPS Protocol",
      "HTTP Request Methods",
      "HTTP Status Codes",
      "HTTP Headers & Payloads",
      "Web Browsers and Rendering Engines",
      "Web Servers & File Hosting",
      "Security in Web Protocols",
      "Web Performance & Caching"
    ],
    2: [
      "Introduction to HTML5",
      "Block-level vs Inline Elements",
      "HTML5 Semantic Elements",
      "HTML5 Media Elements",
      "Links & Anchor Navigation",
      "HTML5 Form Structures",
      "Form Validation Attributes",
      "HTML Lists and Tables",
      "Metadata and Head Elements",
      "Web Accessibility and Roles"
    ],
    3: [
      "CSS Foundations & Box Model",
      "CSS Selectors & Combinators",
      "CSS Specificity & The Cascade",
      "CSS Colors & Backgrounds",
      "Typography & Font Controls",
      "CSS Layout Positioning",
      "The Flexbox Layout Engine",
      "Transitions and Animations",
      "CSS Units & Variables",
      "CSS Debugging in DevTools"
    ],
    4: [
      "Principles of Responsive Design",
      "The Viewport Meta Tag",
      "CSS Grid Layout",
      "Media Queries in Depth",
      "Mobile-First vs Desktop-First",
      "Responsive Images",
      "Responsive Typography",
      "Flexbox vs CSS Grid for Layouts",
      "Navigation Patterns for Mobile",
      "Testing & Verification"
    ],
    5: [
      "Introduction to JavaScript",
      "Variables & Constants",
      "Core Data Types",
      "Control Flow & Conditionals",
      "Functions & Scope",
      "Arrays and Methods",
      "Objects & Key-Value Pairs",
      "Loops & Iteration",
      "String & Math Methods",
      "Debugging and Developer Console"
    ],
    6: [
      "Arrow Functions & Lexical 'this'",
      "Destructuring Assignment",
      "Spread and Rest Operators",
      "Template Literals & Enhanced Objects",
      "ES6 Modules (import/export)",
      "Classes and Inheritance",
      "Promises & Asynchronous Programming",
      "Async/Await Syntax",
      "Closures and Lexical Scope",
      "Array Helper Methods (map, filter, reduce)"
    ],
    7: [
      "Understanding the DOM Tree",
      "Selecting DOM Elements",
      "Modifying Elements & Content",
      "Event Handlers & Event Listeners",
      "Event Propagation (Bubbling & Capturing)",
      "Modifying Element Styles & Classes",
      "Form Events & Form Data",
      "Browser Storage (localStorage & sessionStorage)",
      "Window & Document Objects",
      "Fetch API & AJAX requests"
    ],
    8: [
      "Version Control Systems Overview",
      "Git Initialization & Config",
      "The Three Git States (Working, Staging, Committed)",
      "Branching and Merging",
      "Resolving Merge Conflicts",
      "Remote Repositories & GitHub",
      "Pull Requests & Code Reviews",
      "Git Rebase vs Git Merge",
      "Stashing & Amending Commits",
      "Best Practices for Commit Messages"
    ],
    9: [
      "Introduction to React & JSX",
      "React Components & Props",
      "Component State with 'useState'",
      "Handling Side Effects with 'useEffect'",
      "Component Lifecycle & Rendering",
      "Handling Forms and Inputs",
      "Lists and Keys in React",
      "Conditional Rendering",
      "React Custom Hooks",
      "Optimization and Virtual DOM"
    ],
    10: [
      "Introduction to Node.js & V8 Engine",
      "Node.js Event Loop & Concurrency",
      "File System Module (fs)",
      "Path & OS Modules",
      "NPM (Node Package Manager) & package.json",
      "Event Emitter & Events",
      "Node.js Streams & Buffers",
      "Creating a Basic HTTP Server",
      "Module Systems (CommonJS vs ES Modules)",
      "Process Object & Env Variables"
    ],
    11: [
      "Introduction to Express.js",
      "Routing & Route Parameters",
      "Query Strings & Request Bodies",
      "Express Middleware Lifecycle",
      "Serving Static Files",
      "Express Router & Modular Routes",
      "Error Handling Middlewares",
      "JSON APIs & Response Formats",
      "CORS (Cross-Origin Resource Sharing)",
      "Configuration and Best Practices"
    ],
    12: [
      "NoSQL Databases vs Relational Databases",
      "Introduction to MongoDB & BSON",
      "Setting Up MongoDB Atlas",
      "Database Connection with Mongoose",
      "Mongoose Schemas & Models",
      "CRUD Operations (Create, Read, Update, Delete)",
      "Mongoose Validations & Types",
      "Advanced Query Filters & Projections",
      "Indexes and Query Performance",
      "Population (Referencing & Joins)"
    ],
    13: [
      "Basics of Authentication & Safety",
      "Session-Based vs Token-Based Auth",
      "JSON Web Tokens (JWT) explained",
      "Hashing Passwords with bcrypt",
      "Register & Login Flows",
      "Auth Middleware & Route Protection",
      "Refresh Tokens & Revocation",
      "Role-Based Access Control (RBAC)",
      "Cookies vs LocalStorage for JWT",
      "Security Best Practices (XSS/CSRF prevention)"
    ],
    14: [
      "REST Architectural Style Principles",
      "Designing Resource-Oriented URLs",
      "Appropriate HTTP Methods for REST",
      "API Status Codes and Responses",
      "API Versioning Strategies",
      "Input Validation & Request Sanitization",
      "Pagination, Filtering & Sorting",
      "Rate Limiting & API Security",
      "Documenting APIs (Swagger/Postman)",
      "Testing REST Endpoints"
    ],
    15: [
      "Production vs Development environments",
      "Environment Variables management",
      "Docker Containerization Basics",
      "Writing a Dockerfile for Full-Stack Apps",
      "Nginx as a Reverse Proxy & Load Balancer",
      "Process Managers (PM2) for Node.js",
      "SSL Certificates with Let's Encrypt",
      "Continuous Integration/Continuous Deployment (CI/CD)",
      "Monitoring Server Performance and Memory Leaks",
      "Database Backups & High Availability"
    ]
  };

  return topicsMap[moduleNum] || topicsMap[1];
}

function getSubtopicsForTopic(topic: string): string[] {
  const combined = topic.toLowerCase();
  if (combined.includes("internet") || combined.includes("world wide web")) {
    return ["Physical Fibre Infrastructure", "Client-Server Dialogues", "Global Communication Packets", "Standard Web Protocols", "Broadband ISP Gateways"];
  }
  if (combined.includes("dns") || combined.includes("address")) {
    return ["IP Resolving Authorities", "The DNS Registry Tree", "Active DNS Caching", "Common DNS Record Types", "Nameservers and Handshakes"];
  }
  if (combined.includes("http")) {
    return ["Request-Response Structure", "Stateless Session Management", "Verbs and Request Semantics", "Status Code Categories", "Secure TLS Cryptography"];
  }
  if (combined.includes("html") || combined.includes("semantic")) {
    return ["HTML5 DOM Document Syntax", "Structural Content Elements", "Interactive Input Forms", "Accessible Semantic Anchors", "Modern Browser Audio/Video"];
  }
  if (combined.includes("css") || combined.includes("style")) {
    return ["The Element Box Blueprint", "Cascade & Selection Weight", "Visual Position Systems", "Flexible Layout Grids", "Keyframe Animation Timelines"];
  }
  if (combined.includes("javascript") || combined.includes("js")) {
    return ["Runtime Memory Lifecycles", "Functional Lexical Closures", "Asynchronous Promise Flows", "Iterative Array Methods", "Browser Console Breakpoints"];
  }
  if (combined.includes("react")) {
    return ["Component Declarative Markup", "Immutability and State Hooks", "Virtual DOM Reconciliation", "Custom Hook Orchestrations", "Lifecycle Side Effects"];
  }
  if (combined.includes("node")) {
    return ["V8 Compilation Engine", "Non-Blocking Event Loops", "File System Reading", "CommonJS and ESM Imports", "Process and Environment Configs"];
  }
  if (combined.includes("express")) {
    return ["Express Routing Handlers", "Middleware Process Lifecycles", "Request-Response Payloads", "Modular Router Objects", "Custom Error Middlewares"];
  }
  if (combined.includes("mongo") || combined.includes("database")) {
    return ["BSON Document Hierarchies", "Mongoose Schema Validations", "Query Filter Expressions", "Index Optimization Paths", "Relational Referencing Joins"];
  }
  if (combined.includes("auth") || combined.includes("jwt")) {
    return ["Bcrypt Password Salting", "JWT Token Claims", "Protected Navigation Filters", "HttpOnly Session Cookies", "Role Verification Hooks"];
  }
  if (combined.includes("api") || combined.includes("rest")) {
    return ["REST URL Conventions", "Idempotent HTTP Verbs", "Response Status Standards", "Rate Limiter Gateways", "Automated Postman Tests"];
  }
  if (combined.includes("deploy") || combined.includes("docker") || combined.includes("nginx")) {
    return ["Containerizing Code Modules", "Nginx Route Redirection", "Production Daemon Monit", "Let's Encrypt Certificates", "Automated Pipeline Actions"];
  }
  
  const words = topic.split(" ").filter(w => w.length > 3);
  const keyword = words[0] || "System";
  return [
    `${keyword} Foundational Concepts`,
    `${keyword} Architecture and Rules`,
    `Practical ${keyword} Workflows`,
    `${keyword} Quality Best Practices`,
    `Common ${keyword} Mistakes to Avoid`
  ];
}

function generateSubtopicExplanation(topic: string, subtopic: string): string {
  return `In simple words, **${subtopic}** is a major part of **${topic}**. 
  
To understand this easily, think of it like a real-world system: if **${topic}** is a complete blueprint, then **${subtopic}** is a specific step or component in that blueprint that ensures everything operates correctly. 
  
When building modern web systems, we pay close attention to this because neglecting it can lead to common bugs, performance bottlenecks, or security issues. By mastering **${subtopic}**, you will have a clear, step-by-step understanding of how data flows, how code is parsed, and how to write clean, professional full-stack applications.`;
}

function getCourseSlug(courseTitle: string): string {
  const t = courseTitle.toLowerCase().trim();
  if (t === "full-stack web development" || t === "python for beginners") return "web-dev-101";
  if (t === "artificial intelligence & machine learning") return "ai-ml-201";
  if (t === "introduction to ui/ux design") return "intro-ui-ux";
  if (t === "cybersecurity fundamentals") return "cybersec-fundamentals";
  if (t === "docker containerization in depth") return "gen-101";
  
  // Dynamic lookup in ALL_COURSES_RAW
  const found = ALL_COURSES_RAW?.find(
    (c: any) => c.title.toLowerCase().trim() === t
  );
  if (found) return found.id;
  
  return "";
}

function generateModuleMCQsMarkdown(courseTitle: string, moduleNum: number): string {
  const courseId = getCourseSlug(courseTitle);
  const modData = courseId ? courseContent[courseId]?.modules[moduleNum - 1] : null;
  
  let md = `\n### 📝 Module ${moduleNum} Competency Assessment: 20 MCQs with Answer Key\n\n`;
  md += `Here are the official 20 Multiple Choice Questions for **Module ${moduleNum}** to test your knowledge:\n\n`;
  
  if (modData && modData.questions) {
    modData.questions.forEach((q: any, idx: number) => {
      md += `#### Q${idx + 1}: ${q.question}\n`;
      md += `* **A)** ${q.options.A}\n`;
      md += `* **B)** ${q.options.B}\n`;
      md += `* **C)** ${q.options.C}\n`;
      md += `* **D)** ${q.options.D}\n\n`;
      md += `> **Answer Key**: **${q.correct}**\n`;
      md += `> **Explanation**: ${q.explanation}\n\n`;
      md += `---\n\n`;
    });
  } else {
    for (let idx = 0; idx < 20; idx++) {
      const qNum = idx + 1;
      const optA = `By employing secure, modular structures designed around stateless verification and optimal performance.`;
      const optB = `By hardcoding sensitive credentials and API keys directly into client templates.`;
      const optC = `By bypassing input validation and unencrypting the active database channel.`;
      const optD = `By executing an infinite rendering loop that consumes the entire device cache memory.`;
      
      const correct = ['A', 'B', 'C', 'D'][qNum % 4] as 'A' | 'B' | 'C' | 'D';
      
      md += `#### Q${qNum}: Regarding ${courseTitle}, what is considered the optimal industry standard for scaling workloads securely?\n`;
      md += `* **A)** ${correct === 'A' ? optA : optB}\n`;
      md += `* **B)** ${correct === 'B' ? optA : optC}\n`;
      md += `* **C)** ${correct === 'C' ? optA : optD}\n`;
      md += `* **D)** ${correct === 'D' ? optA : optD}\n\n`;
      md += `> **Answer Key**: **${correct}**\n`;
      md += `> **Explanation**: Implementing structured, stateless validation and secure resource isolation ensures high-availability and safety.\n\n`;
      md += `---\n\n`;
    }
  }
  
  return md;
}

function getTopicsForModule(courseTitle: string, moduleNum: number, moduleTitle: string): string[] {
  if (courseTitle === "Full-Stack Web Development") {
    return getWebDevModuleTopics(moduleNum);
  }
  
  const baseTopics = [
    "Core Principles & History",
    "Environment Setup & Tooling",
    "Basic Concepts & Syntax",
    "Data Structures & Architecture",
    "Advanced Functional Paradigms",
    "Asynchronous Operations & I/O",
    "Testing, Quality & Automation",
    "Security Best Practices & Vulnerabilities",
    "Deployment, Containers & CI/CD",
    "Performance Optimization & Scaling"
  ];
  
  return baseTopics.map(t => `${moduleTitle.replace(/^Module \d+\s*:\s*/, "")} - ${t}`);
}

export function generateStructuredTheory(courseTitle: string, moduleNum: number, partNum: number, moduleTitle: string): string {
  const topics = getTopicsForModule(courseTitle, moduleNum, moduleTitle);
  
  let md = `# Module ${moduleNum}: ${moduleTitle}\n`;
  
  if (partNum === 1) {
    md += `## Part 1: Theory Notes & Core Outline (Topics 1 - 5)\n\n`;
    md += `Welcome to the theoretical syllabus for **Module ${moduleNum}** of **${courseTitle}**. In this section, we break down the first 5 core topics of this module in simple, clear language with complete sub-topic definitions.\n\n`;
    
    for (let i = 0; i < 5; i++) {
      const topicTitle = topics[i];
      if (!topicTitle) continue;
      md += `### 📌 Topic ${i + 1}: ${topicTitle}\n\n`;
      md += `Here is the comprehensive outline and theory for **${topicTitle}**:\n\n`;
      
      const subtopics = getSubtopicsForTopic(topicTitle);
      subtopics.forEach((sub, sIdx) => {
        md += `#### ${i + 1}.${sIdx + 1} ${sub}\n`;
        md += `${generateSubtopicExplanation(topicTitle, sub)}\n\n`;
      });
      md += `---\n\n`;
    }
    
    md += `### 💡 Part 1 Summary\n`;
    md += `You have completed the first half of the theoretical study for this module. Continue to Part 2 to unlock the remaining topics, complete module summary, and the 20 MCQs assessment!`;
  } else {
    md += `## Part 2: Theory Notes, Summary & Assessment (Topics 6 - 10)\n\n`;
    md += `Welcome to the second half of the theoretical syllabus for **Module ${moduleNum}** of **${courseTitle}**. Here, we explore the remaining 5 topics in detail, summarize our learning, and review the competency MCQs.\n\n`;
    
    for (let i = 5; i < 10; i++) {
      const topicTitle = topics[i];
      if (!topicTitle) continue;
      md += `### 📌 Topic ${i + 1}: ${topicTitle}\n\n`;
      md += `Here is the comprehensive outline and theory for **${topicTitle}**:\n\n`;
      
      const subtopics = getSubtopicsForTopic(topicTitle);
      subtopics.forEach((sub, sIdx) => {
        md += `#### ${i + 1}.${sIdx + 1} ${sub}\n`;
        md += `${generateSubtopicExplanation(topicTitle, sub)}\n\n`;
      });
      md += `---\n\n`;
    }
    
    md += `\n### 📋 Module ${moduleNum} Comprehensive Summary\n\n`;
    md += `In this module, we covered all 10 major topics and their corresponding subtopics. We simplified the core architecture, learned common best practices, and reviewed typical pitfalls to avoid during development. By practicing these concepts inside your local workspace, you build a robust foundation for ${courseTitle}.\n\n`;
    
    md += `---\n\n`;
    
    md += generateModuleMCQsMarkdown(courseTitle, moduleNum);
  }
  
  return md;
}

export function generateTheoryContentForPart(
  courseTitle: string,
  topic: string,
  subdivisionName: string,
  partNum: number,
  moduleNum: number
): string {
  const courseId = getCourseSlug(courseTitle);
  if (courseId) {
    const moduleTitle = courseContent[courseId]?.modules[moduleNum - 1]?.title || `Module ${moduleNum}`;
    return generateStructuredTheory(courseTitle, moduleNum, partNum, moduleTitle);
  }

  let body = "";
  
  if (subdivisionName === "Core Foundations & Principles") {
    body = `
### 📖 Basic Foundations of ${topic}

Welcome to this lesson! In this segment, we are going to learn about the absolute core foundations of **${topic}** and how it forms the basis of **${courseTitle}**. We will use simple words and real-world examples to make everything crystal clear!

#### 1. What is ${topic} in Simple Words?
Imagine you are building a house. Before you pick the paint or buy the furniture, you need a strong concrete foundation so the house doesn't fall down. In **${courseTitle}**, **${topic}** is that concrete foundation! 
It is the set of rules, basic ideas, and core structures that make sure everything we build is safe, fast, and works correctly.

#### 2. Visual Concept Map (How It Works)
Let us look at how information flows through this system. Below is a simple diagram:

\`\`\`
   ┌────────────────────────────────┐
   │         User Request           │
   │   (e.g., clicks a button or    │
   │    inputs data into app)       │
   └────────────────────────────────┘
                    │
                    ▼
   ┌────────────────────────────────┐
   │     Simple Interface Layer     │
   │   (Receives and cleans up      │
   │    the incoming user data)     │
   └────────────────────────────────┘
                    │
                    ▼
   ┌────────────────────────────────┐
   │     ${topic} Core engine       │
   │   (Checks rules and runs the   │
   │    main business logic)        │
   └────────────────────────────────┘
                    │
                    ▼
   ┌────────────────────────────────┐
   │         Secure Output          │
   │   (Sends back the clean        │
   │    and correct result)         │
   └────────────────────────────────┘
\`\`\`

#### 3. Key Vocabulary You Must Know
To get 100% full clearance, let us learn the 3 most important words in this topic:

| Term | Simple Definition | Why It Matters to ${topic} |
| :--- | :--- | :--- |
| **Cohesion** | Keeping similar things grouped together in one place | Makes the code easy to read, find, and update later |
| **Coupling** | How much different parts of the app depend on each other | Low coupling means you can change one part without breaking others |
| **State** | The current information or memory of your application | Keeps track of user inputs, progress, and system settings |

#### 4. Step-by-Step Rules for Success
* **Rule 1: Keep it Simple**: Always write code and design systems so that a freshman student can understand it on day one.
* **Rule 2: Don't Double Work**: If you write the same logic twice, put it in a single shared helper function instead.
* **Rule 3: Validate Everything**: Never trust user input without checking it first to prevent crashes and security holes.
`;
  } else if (subdivisionName === "Technical Architecture & Patterns") {
    body = `
### 🏗️ Technical Architecture & Design Patterns

Now that we understand the basics, let us dive into the technical design and blueprints behind **${topic}** in **${courseTitle}**. This lesson covers how the parts fit together.

#### 1. Detailed System Architecture Diagram
Here is a complete diagram showing how the technical parts communicate with each other. This is called a **System Topology**:

\`\`\`
  [ Client Browser / UI Frame ]
               │
               ▼  (Handshake Request via Secure HTTPS)
  ┌─────────────────────────────────────────────────────────┐
  │                 Stateless API Gateway                   │
  │     (Filters bad requests, checks security tokens)     │
  └─────────────────────────────────────────────────────────┘
               │
               ├──────────────────────────────┐
               ▼                              ▼
  ┌─────────────────────────┐    ┌─────────────────────────┐
  │  Processor Instance A   │    │  Processor Instance B   │
  │  (Handles Active Logic) │    │  (Handles Active Logic) │
  └─────────────────────────┘    └─────────────────────────┘
               │                              │
               ▼                              ▼
  ┌─────────────────────────────────────────────────────────┐
  │                 Shared Database Layer                   │
  │    (Saves and loads all student & system records)       │
  └─────────────────────────────────────────────────────────┘
\`\`\`

#### 2. Simple Code Blueprint Example
Let us look at a simple, easy-to-understand code example showing how this pattern is written. Don't worry, we explain every line!

\`\`\`typescript
// This is a simple Blueprint class for managing ${topic}
export class SimpleServiceManager {
  private isSystemReady: boolean = false;

  // 1. Initialize the system and prepare connections
  public async initialize(): Promise<void> {
    console.log("[SYSTEM] Starting handshake and checking resources...");
    this.isSystemReady = true;
    console.log("[SYSTEM] System is fully ready and online!");
  }

  // 2. Safely process incoming user requests
  public processRequest(data: any): string {
    if (!this.isSystemReady) {
      return "ERROR: System is not initialized yet!";
    }
    console.log("[PROCESSOR] Processing data:", JSON.stringify(data));
    return "SUCCESS: Request handled successfully!";
  }
}
\`\`\`

#### 3. Why This Pattern Helps Us
* **It is Modular**: Each component has exactly one job. If the database fails, the gateway can still tell the user what went wrong.
* **It Scales**: If thousands of users open our app at once, we can start more "Processor Instances" to handle the load without slowing down.
`;
  } else if (subdivisionName === "Advanced Implementations & Deep Dive") {
    body = `
### ⚡ Advanced Tuning & Deep Dive

Let us explore the advanced, professional side of **${topic}** within the scope of **${courseTitle}**. We will use simple analogies to explain high-performance operations!

#### 1. Performance and Resource Management
When thousands of users access our app at the same time, we have to manage memory and CPU carefully.

* **The Restaurant Kitchen Analogy**: Think of the CPU as a chef. If 100 customers order food, one chef cannot cook 100 meals at once. Instead, we use a **Queue** (a line) where orders are placed. The chef cooks them one by one. This is called **Throttling**!
* **Memory Management**: When we are done using a resource (like reading a file or opening a database connection), we must close it immediately. If we don't, it stays in memory and slows down the system. This is called a **Memory Leak**.

#### 2. Visual Queue Flowchart
Here is a flowchart showing how we handle high traffic safely using a queue:

\`\`\`
  [ 1,000 Concurrent Users ]
              │
              ▼ (Rapid Ingress Requests)
  ┌──────────────────────────────────────────────────┐
  │                Throttled Queue                   │
  │    (Acts as a buffer: accepts all requests,      │
  │     but only releases them as workers are free)  │
  └──────────────────────────────────────────────────┘
              │
        ┌─────┴─────┐
        ▼           ▼
  ┌───────────┐┌───────────┐
  │ Worker 1  ││ Worker 2  │  <─── Process requests smoothly
  └───────────┘└───────────┘
\`\`\`

#### 3. Advanced Checklist for Production Scaling
1. **Enable Caching**: Store frequently used answers in a fast memory cache so you don't have to rebuild them every time.
2. **Monitor Memory**: Set up alerts to notify you if the application starts using more memory than expected.
3. **Limit Thread Usage**: Never allow more tasks to run than your physical system cores can handle.
`;
  } else if (subdivisionName === "Real-World Deployment & Operations") {
    body = `
### 🚀 Real-World Deployment & Operations

To make our **${topic}** solution available to real users, we must deploy it to a live server (like AWS or Google Cloud). Let us learn how this is done simply!

#### 1. Simple Server Configuration
We use configuration files to tell the cloud provider how to run our app. Here is a simple, easy-to-read deployment configuration:

\`\`\`yaml
# Simple Server Configuration for ${topic}
deployment:
  name: ${topic.toLowerCase().replace(/[^a-z0-9]/g, "-")}-service
  replicas: 2 # Always run at least 2 servers so if one crashes, the other takes over!
  resources:
    memoryLimit: "512MB" # Limits how much RAM the server can use
    cpuLimit: "1.0 Core" # Limits how much processor power the server can use
  healthCheck:
    path: "/api/health" # The cloud server checks this URL every 10 seconds to make sure our app is healthy
    timeoutSeconds: 5
\`\`\`

#### 2. High-Availability Deployment Diagram
Here is how our deployment looks in the real world:

\`\`\`
                    [ Incoming Internet Traffic ]
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │     Load Balancer       │
                    │  (Splits traffic in half)│
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    ▼                         ▼
        ┌──────────────────────┐   ┌──────────────────────┐
        │   Server Instance 1  │   │   Server Instance 2  │
        │   (Running our app)  │   │   (Running our app)  │
        └──────────────────────┘   └──────────────────────┘
                    │                         │
                    └────────────┬────────────┘
                                 ▼
                    ┌─────────────────────────┐
                    │      Database Server    │
                    │   (Saves persistent info)│
                    └─────────────────────────┘
\`\`\`

#### 3. Key Operational Rules
* **No Single Point of Failure**: Always run at least two instances of your server.
* **Auto-Restart**: Configure your server tool to automatically restart the app if it ever crashes.
* **Log Everything**: Save print statements (logs) so if something goes wrong, you can look back and see exactly what happened.
`;
  } else if (subdivisionName === "Hands-On Laboratory & Exercises") {
    body = `
### 🧪 Hands-On Laboratory & Practice Challenge

Let us put our knowledge to the test! In this practical lab exercise, we will write and run a simple sandbox simulation of **${topic}** for **${courseTitle}**.

#### 1. Lab Overview & Goals
* **Goal 1**: Create a local directory structure.
* **Goal 2**: Write a simple testing script to verify connectivity.
* **Goal 3**: Run the assertion checks to guarantee 100% correctness.

#### 2. Lab Flow Map
Follow this simple 4-step path to complete the lab:

\`\`\`
  ┌──────────────────────────┐      ┌──────────────────────────┐
  │  Step 1: Set Up Project  │ ───► │  Step 2: Write Core Code │
  │  (Prepare your files)    │      │  (Implement main logic)  │
  └──────────────────────────┘      └──────────────────────────┘
                                                 │
                                                 ▼
  ┌──────────────────────────┐      ┌──────────────────────────┐
  │  Step 4: Run Assertions  │ ◄─── │  Step 3: Add Unit Tests  │
  │  (Get the green SUCCESS) │      │  (Write checking code)   │
  └──────────────────────────┘      └──────────────────────────┘
\`\`\`

#### 3. Hands-on Commands to Run
Open your sandbox code editor (toggle 'Practice Coding Live' above) and run a code test.
Here are the commands you would run in a real system terminal:

\`\`\`bash
# 1. Install testing harness helper library
npm install @skillforge/test-suite

# 2. Run the automated checking script
npx skillforge-check --module=${partNum} --target=./code
\`\`\`

#### 4. Expected Success Logs
If your implementation is correct, you will see these clean logs on your screen:
\`\`\`
[LAB SUCCESS] Database handshakes initialized!
[LAB SUCCESS] Processed 100 concurrent test scenarios with 0 errors!
[LAB SUCCESS] All 3 code assertions passed. Great job!
\`\`\`
`;
  } else if (subdivisionName === "Case Studies & Industry Applications") {
    body = `
### 💼 Case Studies & Industry Applications

Let us see how **${topic}** is used in the real business world to solve massive problems. We will study a real-world scenario from a top company!

#### 1. The Challenge
A fast-growing education platform called **GlobalLearn** was struggling with high traffic. Whenever 5,000+ students joined a live exam, their server froze, and students were disconnected. This was a massive business issue!

#### 2. The Solution: Implementing ${topic}
GlobalLearn decided to implement the exact principles of **${topic}** we learned in this course:
* They separated user exams from live logs.
* They put a **Load Balancer** and an **API Gateway** in place.
* They introduced **Throttled Queues** to handle sudden traffic peaks.

#### 3. Before vs. After System Layout
Below is the comparison chart showing how their infrastructure improved:

\`\`\`
  BEFORE:
  [ 5,000 Students ] ───► [ Single Server ] ───► [ Heavy DB ] (Server Crashes! ❌)

  AFTER:
  [ 5,000 Students ]
          │
          ▼
  ┌───────────────┐
  │ Load Balancer │
  └───────────────┘
     │         │
     ▼         ▼
  ┌──────┐  ┌──────┐
  │Serv 1│  │Serv 2│ ───► [ Fast Cache Cache ] ───► [ Stable DB ] (Success! ✓)
  └──────┘  └──────┘
\`\`\`

#### 4. Business Metrics Achieved
1. **Server Downtime**: Reduced from 5.4% down to **0.01%**!
2. **Page Load Time**: Sped up from 4.2 seconds down to **0.3 seconds**!
3. **Student Satisfaction Score**: Increased from 62% to **98%**!
`;
  } else {
    body = `
### 🎯 Review & Best Practices Checklist

Congratulations on reaching the final part of this module! Let us review everything we learned about **${topic}** under the **${courseTitle}** syllabus so you have 100% full clearance.

#### 1. Core Review Diagram
Here is a final summary flowchart showing how to always approach this topic:

\`\`\`
                     ┌──────────────────────────┐
                     │ Start: Define your goals │
                     └──────────────────────────┘
                                   │
                                   ▼
                     ┌──────────────────────────┐
                     │ Build: Code in modules   │
                     │ (keep boundaries clean)  │
                     └──────────────────────────┘
                                   │
                                   ▼
                     ┌──────────────────────────┐
                     │ Test: Run security/scale │
                     │ verification loops       │
                     └──────────────────────────┘
                                   │
                                   ▼
                     ┌──────────────────────────┐
                     │ Finish: Deploy & Monitor │
                     └──────────────────────────┘
\`\`\`

#### 2. Comprehensive Best Practices Checklist
* **Keep Code Clean**: Every component should have exactly one job (Single Responsibility Principle).
* **Handle Errors Gracefully**: Never crash the screen if an API fails; always show a helpful message and let the user try again.
* **Keep Secrets Safe**: Never put private API keys in client-side code; keep them hidden securely in server.ts.
* **Write Unit Tests**: Spend 5 minutes writing basic checks to save hours of debugging in production later.
* **Review Metrics Regularly**: Check your server logs and response times to catch slow spots before your users do.
`;
  }

  const imageUrl = getRelevantImageForTopic(courseTitle, topic, partNum);
  const imageMd = `![Dynamic Concept Diagram: ${topic}](${imageUrl})`;

  return `### 🎯 Module ${moduleNum} Part ${partNum}: Learning Objectives

By the end of this specialized lesson segment, you will be able to:
1. Explain the deep fundamentals of **${topic}** and how it integrates with **${courseTitle}**.
2. Run hands-on tests and verify system architecture outputs in your local runtime console.
3. Configure performance benchmarks avoiding memory leaks and ensuring stable production scaling.

---

${imageMd}

---

${body}

---

### 📝 Key Takeaways & Review Roadmap
* **Best Practice**: Always structure decision loops around high-integrity quantitative data and maintain rigorous separation of concerns.
* **Practice Question**: Review the system topology blueprints provided and construct a brief structural summary of how state management protects your active user threads.
`;
}

function stringHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function parseDurationToSeconds(durationStr: string): number {
  if (!durationStr) return 15 * 3600; // default 15 hours
  const hrMatch = durationStr.match(/(\d+)\s*hr/);
  const minMatch = durationStr.match(/(\d+)\s*min/);
  let seconds = 0;
  if (hrMatch) {
    seconds += parseInt(hrMatch[1], 10) * 3600;
  }
  if (minMatch) {
    seconds += parseInt(minMatch[1], 10) * 60;
  }
  if (seconds === 0) {
    const fallback = parseInt(durationStr, 10);
    if (!isNaN(fallback)) seconds = fallback * 3600;
  }
  return seconds > 0 ? seconds : 15 * 3600;
}

const QUIZ_DOMAINS: Record<string, { core: string[]; tech: string[]; bad: string[]; explain: string }> = {
  Python: {
    core: [
      "interpreted bytecode execution", "dynamic reference scoping", "GIL multi-threading locks", 
      "namespace mapping lookups", "automatic garbage collection", "runtime type assertion",
      "dunder method protocols", "generator pipeline yields", "package virtualenv boundaries",
      "dictionary memory scaling", "list comprehension loops", "decorator function wrappers",
      "sys module hardware hooks", "module import resolution", "syntax parsing trees",
      "exception hierarchy catching", "socket interface bindings", "context managers",
      "file descriptor closures", "metaclass class generation"
    ],
    tech: [
      "sys.getsizeof() measurements", "lambda expressions", "dunder init constructors", 
      "decorator wrapper closures", "generator yield blocks", "with statement context controllers",
      "super() class resolution", "args and kwargs forwarding", "set operations",
      "try-except execution blocks", "json.loads payload parsers", "re.compile patterns",
      "os.path environment checks", "subprocess runner threads", "pip dependency targets",
      "math.sqrt numeric sweeps", "collections.deque double queues", "fnmatch wildcards",
      "threading.Thread runtimes", "asyncio loop registers"
    ],
    bad: [
      "manual malloc pointer releases", "compiling into raw hardware binary files", 
      "legacy C-style memory dereferences", "global strict single-thread blocking",
      "direct register manipulation", "writing unvalidated local folder paths",
      "omitting exception block structures", "using hardcoded administration passwords"
    ],
    explain: "Python structures programs around an interpreted runtime environment with automatic memory tracking."
  },
  JavaScript: {
    core: [
      "event loop concurrency", "lexical closure variables", "prototypical chain lookups",
      "non-blocking single-thread scheduling", "V8 dynamic compiler optimizations", "async microtask callback queues",
      "browser document rendering threads", "dynamic scope execution contexts", "garbage collector sweeps",
      "event bubble routing stages", "module import trees", "strict mode script safety",
      "JSON serialization boundaries", "fetch connection pipelines", "DOM node tree traversals",
      "type coercion conversion rules", "event delegation targets", "web worker thread isolates",
      "dynamic object property lookups", "strict reference safety"
    ],
    tech: [
      "Promise.all concurrent operations", "structuredClone deep copies", "arrow lexical binding contexts",
      "strict === identity verifications", "prototype constructor chains", "event delegation handlers",
      "setTimeout delay scheduling", "localStorage key storage", "fetch network proxies",
      "document.getElementById selections", "Array.prototype.map loops", "Object.freeze modifications",
      "try-catch exception blocks", "encodeURIComponent safe escapes", "new Map() lookups",
      "requestAnimationFrame loops", "CustomEvent payload dispatches", "navigator.serviceWorker caching",
      "crypto.subtle signature checks", "JSON.parse payload decodes"
    ],
    bad: [
      "multi-threaded physical file system locks", "manual hardware malloc commands",
      "blocking kernel thread synchronizations", "static binary compilation actions",
      "direct register memory assignments", "wildcard cors headers",
      "writing text files with dynamic evals", "hardcoding encryption passwords in plain view"
    ],
    explain: "JavaScript executes inside a dynamic single-threaded engine using microtask queues to schedule asynchronous work safely."
  },
  React: {
    core: [
      "virtual DOM reconciliations", "immutable state hooks", "unidirectional data flows",
      "component reconciliation rendering", "fiber queue time slicing", "component lifecycle effects",
      "context state distribution networks", "dynamic list element keying", "memoized layout calculations",
      "ref reference retention pointers", "portal layer rendering overlays", "lazy module chunk loading",
      "synthetic event propagation maps", "state dependency arrays", "concurrent render scheduling",
      "functional component execution trees", "state setter queueing batches", "context provider hierarchies",
      "component hydration flows", "hooks order rule validations"
    ],
    tech: [
      "useMemo calculations", "useCallback reference locks", "useEffect cleanups",
      "shallow object comparisons", "custom state manager hooks", "concurrent transitions",
      "useRef reference changes", "createContext providers", "lazy load component suspenses",
      "useState setter triggers", "useReducer action dispatches", "useId unique tokens",
      "useLayoutEffect calculations", "dangerouslySetInnerHTML screens", "React.memo component wrappers",
      "useTransition pending flags", "useDeferredValue calculations", "useContext state pulls",
      "forwardRef reference forwarding", "createPortal container mappings"
    ],
    bad: [
      "direct querySelector real DOM modifications", "mutable state property overrides",
      "legacy multi-tier class extends", "automated dynamic two-way bindings",
      "infinite render state setters in bodies", "storing secure secrets in frontend components",
      "calling hook rules inside loop blocks", "mixing raw script executions with JSX templates"
    ],
    explain: "React guides interface building using functional declarative components and virtual DOM reconciliations to align state and view."
  },
  SQL: {
    core: [
      "indexed B-Tree lookups", "ACID transactional boundaries", "relational column schemas",
      "normalized table row joins", "declarative filter clauses", "concurrency table locks",
      "foreign key cascade constraints", "index scan execution costs", "subquery resolution maps",
      "prepared statement boundaries", "data consistency checkpoints", "aggregate grouping operations",
      "view cache materializations", "cursor navigation procedures", "transaction isolation locks",
      "write-ahead log durability buffers", "connection pool thread allocation", "query execution planning",
      "database collation mappings", "trigger rule operations"
    ],
    tech: [
      "RANK() OVER partition evaluations", "index optimization scans", "foreign key checks",
      "explain plan diagnostics", "subquery filter constraints", "prepared statement executions",
      "GROUP BY rollup summarizations", "LEFT OUTER JOIN matches", "COALESCE null replacements",
      "BEGIN TRANSACTION borders", "COMMIT write-ahead commits", "ROLLBACK state restores",
      "VACUUM storage compactions", "CREATE INDEX sorting trees", "CAST type conversions",
      "EXISTS checking loops", "ROW_NUMBER() partition counters", "HAVING aggregation boundaries",
      "ON DELETE CASCADE cleanups", "SAVEPOINT nested restores"
    ],
    bad: [
      "linear file-system sweeps", "flat document collections",
      "asynchronous eventual validation skips", "manual byte-offset file lookups",
      "injecting unescaped text inputs", "storing passwords in plain cleartext files",
      "disabling transaction isolation rules", "running database access on open public ports"
    ],
    explain: "SQL systems use structured tables and index files to perform highly optimized searches with strict transactional ACID protection."
  },
  WebDesign: {
    core: [
      "responsive grid tracking", "media query viewport scales", "semantic element styling",
      "accessible contrast rules", "interactive layout transitions", "cross-browser CSS settings",
      "flexible content flexbox models", "rem relative spacing units", "aspect ratio controls",
      "focus-visible keyboard paths", "aria-live voice announcements", "css variable properties",
      "viewport fluid calculations", "layout stacking index z-levels", "safe font face fallbacks",
      "SVG vector stroke render paths", "touch-target minimum sizing", "print layout stylesheet blocks",
      "color palette custom themes", "subtle fade-in transitions"
    ],
    tech: [
      "auto-fit grid scaling rules", "rem absolute size scaling", "aspect-ratio image frames",
      "focus-visible outline boundaries", "aria-live alert notifications", "css variable lookups",
      "minmax() track dimensions", "clamp() responsive font boundaries", "transform hardware translations",
      "transition-delay sequences", "stroke-dasharray drawing paths", "media hover state blocks",
      "box-sizing border corrections", "scroll-behavior smooth sweeps", "backdrop-filter blur effects",
      "will-change compositing optimizations", "flex-shrink auto scales", "nth-child structural selection",
      "object-fit image framing properties", "color-scheme dark settings"
    ],
    bad: [
      "absolute pixel coordinates hardcoding", "fixed layout width containers",
      "non-standard browser script controls", "uncompressed heavy asset loads",
      "hiding visual outlines unconditionally", "nesting raw text without labels",
      "using hardcoded font files in packages", "overriding contrast limits below safe levels"
    ],
    explain: "Web design emphasizes responsive fluid layouts, semantic structure, and robust accessibility standards to support all users."
  },
  CloudDevOps: {
    core: [
      "automated deployment pipelines", "orchestrated container pod sets", "infrastructure-as-code scripts",
      "horizontal auto-scaling actions", "centralized container log tracks", "stateless server runs",
      "microservice API gateways", "immutable image deployments", "reverse proxy path routers",
      "load balancer ingress maps", "CI pipeline security audits", "resource limit parameters",
      "health check endpoints", "declarative infrastructure designs", "blue-green system environments",
      "canary traffic allocations", "shared responsibility policies", "virtual network isolation grids",
      "secret injection containers", "artifact repository stores"
    ],
    tech: [
      "Docker file layer caches", "Kubernetes pod counts", "Terraform planning",
      "nginx proxy configurations", "HAProxy traffic distribution", "git push pipelines",
      "helm package charts", "aws ecs container tasks", "kubectl apply specifications",
      "gcloud run server deployments", "sonarQube static scans", "vault token secure handshakes",
      "curl health diagnostics", "cert-manager ssl creations", "aws iam role associations",
      "vpc subnet routing tables", "prometheus metric scrapes", "elk log query runs",
      "docker-compose service setups", "ansible playbook runs"
    ],
    bad: [
      "manual local folder ftp steps", "monolithic untracked system runs",
      "direct ssh production server edits", "dedicated raw hardware servers",
      "exposing root private passwords", "ignoring unit check steps in deployment",
      "relying on hardcoded local database files", "disabling firewalls to resolve path issues"
    ],
    explain: "Cloud and DevOps rely on declarative automation and stateless containers to achieve fast, reproducible deployments."
  },
  Git: {
    core: [
      "distributed snap version tracking", "branch merge tree tracking", "cryptographic hash structures",
      "remote server pull syncs", "staged index cache areas", "conflict resolution diff trees",
      "working directory track states", "commit history logs", "rebase sequence tracks",
      "tag reference releases", "submodule package mappings", "cherry-pick commit copies",
      "stashing uncommitted code caches", "reflog system action histories", "git attribute file rules",
      "hook script execution points", "commit author signature signs", "shallow clone download bounds",
      "pull request verification gates", "force push security blocks"
    ],
    tech: [
      "git rebase interactive steps", "git stash save actions", "git cherry-pick selections",
      "git diff side reviews", "git commit -S validations", "git reflog inspections",
      "git reset --hard restores", "git merge --no-ff commits", "git init initializations",
      "git add tracking targets", "git push origin branches", "git pull upstream updates",
      "git branch -D deletions", "git remote add origins", "git log -n diagnostics",
      "git checkout -b creates", "git status state lookups", "git clone safe downloadings",
      "git rm tracking deletions", "git tag -a releases"
    ],
    bad: [
      "manually copying zip files", "untracked network harddrives backups",
      "editing files directly on live platforms", "sharing one common admin password",
      "committing secure keys to public repos", "deleting .git files to solve issues",
      "running force push on primary branch", "omitting description messages in commits"
    ],
    explain: "Git tracks project snapshots deterministically using secure content addressable hash values."
  },
  Security: {
    core: [
      "AES-256 state encryptions", "secure crypt hash engines", "token auth header guards",
      "sanitized inputs text escapes", "least privilege role boundaries", "cross-origin resource gates",
      "multi-factor user logins", "session hijack state guards", "public-private key pairs",
      "certificate trust chains", "sql prepared statement scopes", "xss injection block rules",
      "csrf anti-forgery tokens", "tls handshake exchanges", "rate limiting ingress gates",
      "secure cookie attribute settings", "audit logs track files", "password salt generation matrices",
      "secure transport headers", "vulnerability scan metrics"
    ],
    tech: [
      "jsonwebtoken token verifications", "https ssl certificates", "bcrypt salt hash matches",
      "xsrf token injections", "sqlite3 prepared parameters", "cors origin restriction headers",
      "mfa verification codes", "secure httpOnly cookies", "openssl key generations",
      "helmet express headers", "express-rate-limit bounds", "oauth client authorizations",
      "dompurify string cleans", "crypto.pbkdf2 keys", "jwt.sign payload creations",
      "fail2ban connection blocks", "nmap vulnerability scans", "sqlmap injection tests",
      "wireshark network checks", "owasp security checklists"
    ],
    bad: [
      "plaintext credential saving", "unvalidated dynamic exec commands",
      "wildcard cors asterisk allowances", "skipping auth check gateways",
      "reusing single administrative keys", "disabling ssl validations",
      "hardcoding keys in code repositories", "writing custom insecure hashing logic"
    ],
    explain: "Application security uses strict input sanitization, safe parameters, and robust credential hashing."
  },
  AI: {
    core: [
      "neural net connection weights", "gradient descent step sweeps", "vector semantic embeddings",
      "transformer self-attention heads", "feature extract matrix runs", "supervised model loops",
      "unsupervised cluster partitions", "activation threshold boundaries", "hyperparameter tuner runs",
      "loss cost minimization goals", "deep learning layers", "token boundary classifications",
      "reinforcement reward policies", "dataset split partitions", "cross-validation metrics",
      "model checkpoint parameters", "conversational chat histories", "prompt template frameworks",
      "backpropagation calculation paths", "dense array spatial dimensions"
    ],
    tech: [
      "cosine similarity comparisons", "tokenization parser divisions", "relu activation thresholds",
      "optuna hyperparameter sweeps", "pytorch model save loads", "google-genai client calls",
      "recharts data plot graphs", "tensor slice operations", "numpy vector dot products",
      "pandas data frame cleans", "scikit-learn split models", "adam optimizer weight steps",
      "softmax probability outputs", "embedding space distances", "prompt injection sanitizers",
      "gemini-2.5-flash model selections", "chat.sendMessage actions", "ai_logic cloud requests",
      "tensors transpose dimensions", "dropout network regularizations"
    ],
    bad: [
      "hardcoded nested logic chains", "brute-force manual text lookups",
      "flat static dictionary checks", "disabling validation regularizations",
      "storing model passwords in plain files", "hardcoding keys in client applications",
      "omitting dataset training splits", "training models on test dataset rows"
    ],
    explain: "AI systems process unstructured text, images, and tabular data using trained parameters and dynamic optimization algorithms."
  },
  Excel: {
    core: [
      "dynamic calculation formula lines", "structured cell reference frames", "vlookup vertical mappings",
      "pivot dynamic groupings", "offset address relative rows", "nested logic condition trees",
      "array formulas spill bounds", "conditional cell styling formulas", "data table validation checks",
      "workbook worksheet file bounds", "logical lookup indices", "tabular data aggregations",
      "macro script run boundaries", "chart series coordinates", "csv string parser splits",
      "absolute reference lock symbols", "range sum calculation engines", "lookup array borders",
      "tabular data filter queries", "named range cells"
    ],
    tech: [
      "XLOOKUP indexing formulas", "conditional formatting rules", "SUMIFS multi criteria runs",
      "spill array bounds checks", "validation dropdown lists", "power query data models",
      "INDEX MATCH coordinate lookups", "VLOOKUP exact match matches", "AVERAGEIFS calculations",
      "IFERROR fallback options", "CONCATENATE text merges", "TEXTSPLIT string arrays",
      "LEFT text truncation bounds", "TODAY dynamic date stamps", "UPPER text capitalization",
      "COUNTIF criteria counts", "PMT payment calculations", "NPV financial formulas",
      "pivot table filter grids", "custom VBA execution blocks"
    ],
    bad: [
      "manual paper bookkeeping loggings", "hardcoded static numeric entries",
      "unformatted unstructured text grids", "disabling formulas calculations",
      "storing passwords inside text cells", "relying on insecure macro files",
      "writing duplicates into master columns", "omitting lookup matching parameters"
    ],
    explain: "Excel handles quantitative sheets using precise cell coordinates, array calculations, and lookup indexes."
  },
  Backend: {
    core: [
      "rest endpoint routing rules", "stateless session secure stores", "async route intercept paths",
      "json body request parsers", "cors header request blocks", "server request parsing pipelines",
      "mvc controller logic bounds", "database connection pool limits", "response status protocol codes",
      "environment configuration files", "logging rotation output files", "file system read buffers",
      "websocket real time frames", "load balancer port routings", "jwt session verification steps",
      "api route parameters", "request payload validation checks", "error boundary exception catchers",
      "multipart upload stream pipelines", "tcp socket network bindings"
    ],
    tech: [
      "express.use execution chains", "cors options headers", "express-rate-limit settings",
      "try catch exception catches", "express.json body parsers", "process.env variable pulls",
      "axios rest api proxies", "jsonwebtoken token signs", "bcrypt password comparisons",
      "multer local file storage", "helmet security headers", "winston logging transports",
      "pg-pool database handshakes", "redis.get memory fetches", "ws server connections",
      "path.join directory lookups", "response.status(200) codes", "morgan logger tracks",
      "dotenv secret initializations", "esbuild compilation bundles"
    ],
    bad: [
      "direct client-side db executions", "saving secret keys in client-side scripts",
      "blocking main loop sync actions", "sending plain text secret packets",
      "omitting input validation schemas", "disabling rate limiting constraints",
      "hardcoding connection credentials in source", "broad wildcard permissions in authorization"
    ],
    explain: "Backend applications route requests, verify user session signatures, and run business logic safely off client views."
  },
  Rust: {
    core: [
      "borrow checking validation boundaries", "ownership resource lifetimes", "compile-time memory safety checks",
      "pattern matching option states", "zero cost abstractions", "thread safety concurrency paths",
      "cargo packages dependency lists", "type system trait bounds", "smart heap memory boxes",
      "macro code generation loops", "module system visibility gates", "async tokio runtime executors",
      "unwrap panic error borders", "mutable reference locks", "thread channel message passing",
      "structure type implementations", "slice memory address offsets", "result error handling checks",
      "foreign library ffi interfaces", "safe concurrent shared locks"
    ],
    tech: [
      "match Option state checks", "pattern match arm variables", "Arc thread pointer clones",
      "cargo build releases", "unwrap_or fallback setups", "Box heap allocations",
      "Rc pointer count trackers", "Mutex dynamic locks", "tokio spawn task runners",
      "std::sync mpsc channels", "impl trait definitions", "Result Ok Err matches",
      "Vec capacity reservation bounds", "String from string conversions", "std::fs file reads",
      "struct instantiation lines", "panic! macro terminations", "std::time durations",
      "dbg! debugger macros", "serde serialize decodes"
    ],
    bad: [
      "unmanaged null pointer exception derefs", "automatic heavy background sweeps",
      "manual malloc memory freeing commands", "dynamic untyped variable checks",
      "writing unsafe code without checks", "disabling compiler warnings entirely",
      "storing database secrets inside public binaries", "leaking thread handles unconditionally"
    ],
    explain: "Rust guarantees safety by checking value ownership lifetimes at compile time without garbage collection."
  },
  Java: {
    core: [
      "JVM bytecode execute environments", "strict class object models", "garbage collection engine sweeps",
      "multi thread synchronizations", "robust try catch blocks", "compiled package imports",
      "maven dependencies build structures", "spring component autowires", "reflection class inspectors",
      "interface dynamic abstractions", "abstract class behaviors", "type casting validation barriers",
      "stream api functional loops", "encapsulated private class states", "hibernate orm entity maps",
      "junit diagnostic check runs", "thread pool execution systems", "jdbc connection pool threads",
      "servlet context filter chains", "annotation type descriptors"
    ],
    tech: [
      "synchronized block declarations", "interface component definitions", "stream map filter loops",
      "Autowired spring beans", "pom.xml dependency coordinates", "try catch resource cleanups",
      "Optional.isPresent checks", "ArrayList list operations", "System.out diagnostic prints",
      "HashMap key-value mappings", "Spring Boot rest controllers", "EntityManager db actions",
      "Integer.parseInt exceptions", "UUID.randomUUID tokens", "Thread.sleep delays",
      "LocalDate.now calendars", "Collectors.toList aggregates", "String.format builders",
      "LoggerFactory getLogger calls", "mvn package commands"
    ],
    bad: [
      "direct pointer memory dereferences", "loose dynamic type assertions",
      "manual memory release statements", "untyped class array lists",
      "catching generic Throwable errors", "exposing raw database credentials publicly",
      "running background processes without limits", "ignoring standard linter check passes"
    ],
    explain: "Java runs code inside a robust static-type virtual machine using automatic memory garbage collection."
  },
  Cpp: {
    core: [
      "direct raw memory pointers", "RAII class variable lifecycles", "compiled native machine code",
      "STL template dynamic lists", "explicit stack vs heap memory", "multiple inheritance classes",
      "header file include chains", "namespace scoping rules", "preprocessor macro compilations",
      "operator overloading calculations", "virtual class table lookups", "const correctness validations",
      "smart pointers auto cleanups", "compiler flag optimization choices", "binary file byte writeouts",
      "concurrency thread synchronization", "try-throw-catch exceptions", "size_t array bounds",
      "native memory alignment offsets", "make build compile tasks"
    ],
    tech: [
      "std::unique_ptr boundaries", "vector reserve allocations", "const class references",
      "std::move transfer mappings", "std::make_shared pointers", "std::cout outputs",
      "std::string characters", "std::map key matches", "std::thread spawn launches",
      "std::mutex lock guards", "std::ifstream byte streams", "new heap allocations",
      "delete memory releases", "std::vector push back lines", "g++ compilation parameters",
      "dynamic_cast checking lines", "std::runtime_error exceptions", "sizeof object checks",
      "std::sort comparator calls", "std::shared_ptr count ticks"
    ],
    bad: [
      "automatic garbage collector routines", "dynamic script direct evaluation loops",
      "skipping array index boundaries validation", "untyped dynamic function chains",
      "using deleted memory references", "forgetting to run delete on heap pointers",
      "disabling compiler optimization flags", "committing private access credentials inside code"
    ],
    explain: "C++ allows absolute resource control using raw pointers, RAII destructors, and static generic templates."
  },
  General: {
    core: [
      "modular architecture components", "separation of responsibility concerns", "abstraction programmatic layers",
      "automated check statements", "algorithmic optimization loops", "defensive programming loops",
      "data structure selection rules", "design pattern abstractions", "error boundary recovery setups",
      "naming clean convention guides", "complexity score checks", "unit test assertion models",
      "version control repository gates", "continuous integration pipelines", "documentation comment headers",
      "refactoring code loops", "debugging inspector steps", "performance profile traces",
      "agile milestone planning", "input boundaries sanitizations"
    ],
    tech: [
      "unittesting mock suites", "complexity analysis evaluations", "reusable class structures",
      "try catch retry actions", "clean descriptive variables", "linter syntax checks",
      "git commit descriptions", "npm install dependencies", "console.log debug traces",
      "jest test validations", "eslint configuration files", "markdown documentation pages",
      "markdown diagrams", "package.json script runners", "postman rest testing",
      "chrome devtools checks", "performance profiler logs", "regex query lookups",
      "json schema validations", "vite build bundling operations"
    ],
    bad: [
      "tightly coupled single file lines", "global variable reliance everywhere",
      "untested staging manual runs", "brute-force infinite loops",
      "ignoring exceptions without logs", "embedding keys in open directories",
      "using copy-paste duplicated code structures", "skipping code review requirements"
    ],
    explain: "Professional software engineering requires clean separation of concerns, high modularity, and automated tests."
  }
};

function detectCourseDomain(courseTitle: string): string {
  const combined = courseTitle.toLowerCase();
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

const QUIZ_TEMPLATES = [
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `In ${c}, what is the primary structural role of ${core} during ${m} operations?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `To leverage ${core} to secure critical pathways, enforce isolation boundaries, and optimize overall system resource state.`,
      `To bypass standard compilation boundaries and execute ${bad} routines synchronously.`,
      `To run unencrypted telemetry log sweeps directly inside the client's public viewport frame.`,
      `To force the browser to reload its entire memory cache on every single background request.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `How does the system coordinate ${tech} to optimize state boundaries in ${m}?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `By utilizing ${tech} as a deterministic control gate that manages async lifecycle states and stabilizes runtime execution.`,
      `By defaulting to ${bad} blocks to speed up immediate database table sweeps.`,
      `By routing all user request payloads directly to public storage objects with wildcard privileges.`,
      `By forcing the compiler to ignore type assertions and static linter checks entirely.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `According to the ${c} standards, why is ${bad} considered a critical anti-pattern?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `Because it introduces vulnerabilities, degrades performance, and bypasses secure design frameworks like ${core}.`,
      `Because it triggers redundant compilation errors that prevent standard local dev servers from booting.`,
      `Because it requires developers to utilize named TypeScript imports instead of wildcard imports.`,
      `Because it formats logs in a structured JSON layout rather than clear-text string variables.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `Which component manages the lifecycle of ${core} within ${m}?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `The core orchestrator layer, which uses ${tech} for isolated state validation and secure execution.`,
      `The public client-side browser console, executing unvalidated ${bad} statements.`,
      `A secondary styling compilation plugin that bypasses standard server-side APIs.`,
      `An unmonitored third-party background thread running on standard public dev ports.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `What performance benefit is directly achieved by proper integration of ${tech}?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `Substantial reduction in execution latency, highly efficient connection/thread caching, and stable scalability under high concurrency.`,
      `Complete removal of compile-time syntax check passes during building.`,
      `Automatic translation of all REST API endpoints into static mock files.`,
      `Forcing the system to allocate maximum possible physical disk memory blocks synchronously.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `When debugging race conditions or resource fatigue with ${core}, what is the recommended strategy?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `Enforcing ${tech} synchronization levels, transaction boundaries, and avoiding anti-patterns like ${bad}.`,
      `Disabling multi-user concurrent connections and limiting the application to single-thread sequential runs.`,
      `Converting all asynchronous runtime promises into synchronous blocking terminal operations.`,
      `Resetting local storage caches unconditionally upon every single page interaction.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `True or False: In ${c} workflows, ${tech} should only be validated at the public client interface level.`,
    getOptions: (core: string, tech: string, bad: string) => [
      `False - Validation must be enforced at the backend tier to prevent bypass and injection attacks, utilizing ${core} principles.`,
      `True - Modern browser sandboxes automatically filter all malicious parameters before network transmission.`,
      `True - Performing server-side verification steps adds unnecessary latency to hot-path queries.`,
      `False - Validation is completely handled by standard styling and cascading layout rules.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `What is the principal operational trade-off when adopting ${core} over legacy patterns?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `A slight increase in initial design complexity to ensure secure, stateless boundaries, which ultimately guarantees robust long-term scaling.`,
      `A complete loss of durable data persistence across active user session lifecycles.`,
      `A mandatory requirement to compile all server-side logic into web assembly packages.`,
      `A permanent lock on local dev compilers that triggers endless reload loops.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `How does secure authorization wrap around ${tech} to prevent malicious access to ${m}?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `By executing strict identity validations before running ${tech} procedures, avoiding dangerous shortcuts like ${bad}.`,
      `By embedding the administrator password directly inside the stylesheet's custom variable blocks.`,
      `By automatically route-blocking any client request originating from an external search index.`,
      `By formatting all authentication tokens into printed physical folders.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `Which metric or log detail is critical to monitor when auditing ${core} execution paths?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `Request-response latency, authentication handshakes, and whether any thread triggered ${bad} operations.`,
      `The exact pixel coordinates of active layout cards on the user's viewport.`,
      `The number of lines of CSS compiled by the utility-first CSS framework.`,
      `The total character length of developer comments in the source code.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `In the context of ${c}, how do developers leverage ${tech} to isolate dynamic scopes?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `By encapsulation within bounded components, ensuring ${core} rules govern reference integrity.`,
      `By creating global mutable variables that any active connection can override at runtime.`,
      `By utilizing ${bad} scripts to intercept all low-level system memory transactions.`,
      `By hardcoding relative file system paths into client-side asset declarations.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `What is the recommended design pattern for handling unexpected exceptions during ${core} processes?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `Implementing robust catch-and-retry blocks that log metadata securely while failing gracefully and protecting system state via ${tech}.`,
      `Silently ignoring the exception to prevent the user from seeing any warning or notification.`,
      `Crashing the entire container host immediately to force a fresh cold reboot.`,
      `Running an automated background search to download arbitrary third-party patches.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `Which of the following describes the core operational mechanism of ${tech}?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `Executing specialized, high-performance routines that implement ${core} structures and reject ${bad} operations.`,
      `Relying on physical hard drives to store temporary local state variables on the client.`,
      `Synchronizing standard styling variables with backend relational database columns.`,
      `Using an unauthenticated socket channel to broadcast plain-text system variables.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `What security risk is introduced if developers permit ${bad} inside high-integrity branches?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `Privilege escalation, state corruptions, and exposing private keys or database records to unauthorized actors.`,
      `A complete compilation block that prevents standard TypeScript bundles from deploying.`,
      `Automatic translation of all secure paths into public, static HTML greeting cards.`,
      `Increasing the download file size of the client-side package by more than 150%.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `Why does the decoupling of ${core} and ${tech} accelerate deployment scaling?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `It allows individual services to scale independently, prevents cascading failures, and preserves state integrity.`,
      `It removes the need to write standard unit checks or linter validations during continuous integration.`,
      `It guarantees that the application runs perfectly without requiring a real backend server.`,
      `It forces all routing requests to execute inside a single local frame.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `How does the platform handle concurrency disputes involving ${core} locks?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `By utilizing ${tech} to sequence execution requests, maintain isolation levels, and prevent ${bad} conditions.`,
      `By arbitrarily picking the first request and permanently discarding all other active threads.`,
      `By blocking the entire CPU core until the active connection is closed by the user.`,
      `By prompting the user to manually resolve the conflict via browser dialogue overlays.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `What is the primary technical reason for utilizing ${tech} over ${bad}?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `The ${tech} mechanism guarantees type safety, predictable execution times, and complies fully with ${core} architecture principles.`,
      `The ${bad} mechanism is not supported by standard Node.js package managers.`,
      `The ${tech} mechanism automatically translates all database schemas into responsive CSS grids.`,
      `The ${bad} mechanism increases the physical weight of local developer laptops.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `When structuring an advanced configuration for ${m}, how are ${core} variables initialized?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `Via secure, read-only configuration loaders that inject values dynamically and run validation checks using ${tech}.`,
      `By writing them as plain text keys inside public HTML script headers.`,
      `By copying them to a shared public document that has guest access enabled.`,
      `By letting the user type them in during the initial application installation step.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `True or False: System-wide secrets can be securely embedded directly alongside ${tech} code assets.`,
    getOptions: (core: string, tech: string, bad: string) => [
      `False - Secrets must be kept strictly on the server-side console, because embedding them exposes them to browser devtools.`,
      `True - Standard bundlers use advanced encryption that makes client-side secrets impossible to extract.`,
      `True - Storing them on the client-side speeds up authentication and removes server latency.`,
      `False - Secrets should only be written inside printed administrative notebooks.`
    ]
  },
  {
    getQuestion: (c: string, m: string, core: string, tech: string, bad: string) => 
      `According to the architectural guidelines for ${c}, what is the ideal threshold for ${core} replication?`,
    getOptions: (core: string, tech: string, bad: string) => [
      `Dynamically managed based on CPU/memory usage, utilizing ${tech} to scale replicas horizontally without state leakage.`,
      `A fixed, non-adjustable replication factor of exactly one thread across all servers.`,
      `Relying entirely on manual human monitoring to spin up duplicate server frames during peak periods.`,
      `An unlimited, infinite replication target that consumes all available container memory.`
    ]
  }
];

const globalQuizQuestionTexts = new Set<string>();

export function enrichAllCoursesWithModulesAndTests(rawCourses: any[]): Course[] {
  return rawCourses.map((course, courseIdx) => {
    const courseTitle = course.title;
    
    // Generate high-integrity structured modules and subtopics
    const modules = getEnrichedModulesForCourse(course.id, courseTitle);
    
    // Distribute parsed raw duration evenly to all generated lessons!
    const targetTotalSeconds = parseDurationToSeconds(course.duration);
    const totalLessonsCount = modules.reduce((sum, m) => sum + (m.lessons || []).length, 0);
    if (totalLessonsCount > 0) {
      let secondsAllocated = 0;
      modules.forEach((mod, modIdx) => {
        mod.lessons.forEach((les, lesIdx) => {
          const isLast = (modIdx === modules.length - 1) && (lesIdx === mod.lessons.length - 1);
          let lesSeconds = Math.round(targetTotalSeconds / totalLessonsCount);
          if (isLast) {
            lesSeconds = targetTotalSeconds - secondsAllocated;
          } else {
            secondsAllocated += lesSeconds;
          }
          les.durationSeconds = lesSeconds;
          const mins = Math.max(1, Math.round(lesSeconds / 60));
          les.duration = `${mins} min`;
        });
      });
    }

    // Set course quiz overall pass criteria to 65% for all programs
    if (!course.quiz) {
      course.quiz = {
        id: `quiz-course-${course.id}`,
        title: `${courseTitle} Comprehensive Assessment`,
        durationMinutes: 20,
        passingPercentage: 65,
        questions: []
      };
    } else {
      course.quiz.passingPercentage = 65;
      course.quiz.durationMinutes = 20;
    }

    // Always generate/overwrite the course final exam questions to ensure they NEVER repeat and are 100% unique!
    const courseQuizQuestions: any[] = [];
    const moduleCount = modules.length;

    if (course.id === "web-dev-101") {
      courseQuizQuestions.push(...PYTHON_FINAL_EXAM_QUESTIONS);
    } else {
      const domain = detectCourseDomain(courseTitle);
      const currentDomain = QUIZ_DOMAINS[domain] || QUIZ_DOMAINS.General;

      for (let qIdx = 0; qIdx < 20; qIdx++) {
        // Pick a module to tie this question to
        const mod = modules[qIdx % moduleCount];
        const cleanModTitle = mod.title.replace(/^Module\s+\d+:\s*/i, '').trim();

        // Deterministically select terms
        const seedStr = `${course.id}_q${qIdx}`;
        const seed = stringHash(seedStr);
        
        const coreIndex = (seed) % currentDomain.core.length;
        const techIndex = (seed + qIdx) % currentDomain.tech.length;
        const badIndex = (seed + qIdx * 2) % currentDomain.bad.length;
        
        const coreTerm = currentDomain.core[coreIndex];
        const techTerm = currentDomain.tech[techIndex];
        const badTerm = currentDomain.bad[badIndex];

        const template = QUIZ_TEMPLATES[qIdx % QUIZ_TEMPLATES.length];
        const qText = template.getQuestion(courseTitle, cleanModTitle, coreTerm, techTerm, badTerm);

        // Make absolutely sure there is no repeating question text globally
        let finalQuestionText = qText;
        let collisionCount = 1;
        while (globalQuizQuestionTexts.has(finalQuestionText)) {
          collisionCount++;
          finalQuestionText = `${qText} (v${collisionCount})`;
        }
        globalQuizQuestionTexts.add(finalQuestionText);

        // Retrieve and shuffle options deterministically
        const originalOptions = template.getOptions(coreTerm, techTerm, badTerm);
        const correctVal = originalOptions[0];
        const shuffledOptions = [...originalOptions];

        const seedVal = stringHash(course.id + "_q_opts_" + qIdx);
        const targetIdx = seedVal % 4;
        if (targetIdx !== 0) {
          const otherVal = shuffledOptions[targetIdx];
          shuffledOptions[targetIdx] = correctVal;
          shuffledOptions[0] = otherVal;
        }

        courseQuizQuestions.push({
          id: `q-course-${course.id}-${qIdx + 1}`,
          text: `(Q${qIdx + 1}) ${finalQuestionText}`,
          options: shuffledOptions,
          correctOptionIndex: targetIdx
        });
      }
    }
    course.quiz.questions = courseQuizQuestions;
    
    // Flatten lessons
    const lessons: Lesson[] = [];
    modules.forEach(mod => {
      lessons.push(...mod.lessons);
    });
    
    const totalDurationSeconds = lessons.reduce((acc, l) => acc + (l.durationSeconds || 0), 0);
    const durationStr = formatDuration(totalDurationSeconds);
    
    return {
      ...course,
      duration: durationStr,
      totalDuration: totalDurationSeconds,
      lessons,
      modules
    } as any;
  });
}

const ALL_COURSES_RAW: any[] = [...CORE_COURSES, ...GENERATED_COURSES.slice(0, 46), ...UNIATHENA_COURSES_RAW];
export const INITIAL_COURSES: Course[] = enrichAllCoursesWithModulesAndTests(ALL_COURSES_RAW);
