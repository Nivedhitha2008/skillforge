/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestQuestion } from './testGenerator';

export const UIUX_MODULE_QUESTIONS: Record<string, TestQuestion[]> = {
  "Design Fundamentals & Human Factors": [
    {
      id: "c_uiux_m1_q1",
      question: "What does the term \"UX\" stand for in product design?",
      options: {
        A: "User Xenon",
        B: "User Experience",
        C: "Unique X-factor",
        D: "Universal System"
      },
      correct: "B",
      explanation: "Correct option: B. User Experience is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m1_q2",
      question: "Which design principle refers to the perceived and actual properties of an object that determine how it could possibly be used?",
      options: {
        A: "Affordance",
        B: "Consistency",
        C: "Contrast",
        D: "Proximity"
      },
      correct: "A",
      explanation: "Correct option: A. Affordance is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m1_q3",
      question: "What does Jakob's Law state about user behavior?",
      options: {
        A: "Users prefer systems that have no color.",
        B: "Users spend most of their time on other sites, so they prefer yours to work the same way.",
        C: "Users only read the top-left corner of a webpage.",
        D: "Users remember only the first and last items in a list."
      },
      correct: "B",
      explanation: "Correct option: B. Users spend most of their time on other sites, so they prefer yours to work the same way. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m1_q4",
      question: "According to Fitts's Law, what two factors affect the time required to rapidly move to a target?",
      options: {
        A: "Color and contrast",
        B: "Distance to and size of the target",
        C: "Animation speed and screen resolution",
        D: "Font size and line spacing"
      },
      correct: "B",
      explanation: "Correct option: B. Distance to and size of the target is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m1_q5",
      question: "What is the primary focus of \"Human Factors\" in design?",
      options: {
        A: "Minimizing the cost of the software license",
        B: "Understanding human capabilities and limitations to design safer, more effective products",
        C: "Making sure the system can run on old computers",
        D: "Forcing users to learn complex commands"
      },
      correct: "B",
      explanation: "Correct option: B. Understanding human capabilities and limitations to design safer, more effective products is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m1_q6",
      question: "Which Gestalt principle states that objects close to each other tend to be grouped together?",
      options: {
        A: "Similarity",
        B: "Continuity",
        C: "Proximity",
        D: "Closure"
      },
      correct: "C",
      explanation: "Correct option: C. Proximity is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m1_q7",
      question: "What is cognitive load?",
      options: {
        A: "The physical weight of a laptop or mobile device",
        B: "The total amount of mental effort being used in the working memory",
        C: "The network download speed of a web application",
        D: "The number of pixels on a screen"
      },
      correct: "B",
      explanation: "Correct option: B. The total amount of mental effort being used in the working memory is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m1_q8",
      question: "Which of these is a classic example of user-centered design?",
      options: {
        A: "Designing an app based solely on what the CEO likes",
        B: "Testing a product with real users and iterating based on their feedback",
        C: "Copying a competitor's code exactly without changes",
        D: "Disabling user feedback loops to save time"
      },
      correct: "B",
      explanation: "Correct option: B. Testing a product with real users and iterating based on their feedback is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m1_q9",
      question: "What does Hick’s Law state?",
      options: {
        A: "The time it takes to make a decision increases with the number and complexity of choices.",
        B: "Simple designs are always cheaper to produce.",
        C: "Users read in an F-shaped pattern on mobile phones.",
        D: "High contrast reduces eye strain by 50%."
      },
      correct: "A",
      explanation: "Correct option: A. The time it takes to make a decision increases with the number and complexity of choices. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m1_q10",
      question: "What is a \"mental model\" in UX design?",
      options: {
        A: "A 3D CAD drawing of a physical product layout",
        B: "What the user believes or understands about how a system works",
        C: "The internal architecture diagram of a database",
        D: "A framework for calculating designer salaries"
      },
      correct: "B",
      explanation: "Correct option: B. What the user believes or understands about how a system works is the accurate answer based on industry best practices."
    },
  ],
  "User Research Methods & Interviews": [
    {
      id: "c_uiux_m2_q1",
      question: "What type of research is used to understand the \"why\" behind user behaviors through non-numerical insights?",
      options: {
        A: "Quantitative research",
        B: "Qualitative research",
        C: "Statistical research",
        D: "A/B testing data analysis"
      },
      correct: "B",
      explanation: "Correct option: B. Qualitative research is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m2_q2",
      question: "What is the main goal of conducting user interviews?",
      options: {
        A: "To sell a subscription package to the interviewee",
        B: "To gather first-hand insights into users' needs, experiences, and pain points",
        C: "To test if the code has bugs",
        D: "To argue with users about their preferences"
      },
      correct: "B",
      explanation: "Correct option: B. To gather first-hand insights into users' needs, experiences, and pain points is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m2_q3",
      question: "Which of the following is an example of a leading question that should be avoided in user interviews?",
      options: {
        A: "\"Can you walk me through how you normally book a flight?\"",
        B: "\"Don't you think this blue button looks much better than the red one?\"",
        C: "\"What challenges do you face when tracking your progress?\"",
        D: "\"How do you feel when using this feature?\""
      },
      correct: "B",
      explanation: "Correct option: B. \"Don't you think this blue button looks much better than the red one?\" is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m2_q4",
      question: "What is a \"User Persona\" in UX design?",
      options: {
        A: "An exact biography of the project manager",
        B: "A semi-fictional representation of your ideal customer based on real data and research",
        C: "A system user profile in a database configuration file",
        D: "An actor hired to test the application interface"
      },
      correct: "B",
      explanation: "Correct option: B. A semi-fictional representation of your ideal customer based on real data and research is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m2_q5",
      question: "What is the difference between attitudinal and behavioral research?",
      options: {
        A: "Attitudinal is what people say; behavioral is what people do.",
        B: "",
        C: "There is no difference between them.",
        D: "Attitudinal uses automated scripts; behavioral requires physical hardware."
      },
      correct: "A",
      explanation: "Correct option: A. Attitudinal is what people say; behavioral is what people do. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m2_q6",
      question: "What is user empathy mapping?",
      options: {
        A: "A geographic map showing where users live",
        B: "A visual tool used to articulate what a product team knows about their typical user (Says, Thinks, Does, Feels)",
        C: "A layout planning sheet for a server farm",
        D: "A chart that lists developer tasks and sprint deadlines"
      },
      correct: "B",
      explanation: "Correct option: B. A visual tool used to articulate what a product team knows about their typical user (Says, Thinks, Does, Feels) is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m2_q7",
      question: "Which research method involves watching users interact with a product in their natural environment without intervention?",
      options: {
        A: "Surveying",
        B: "Focus groups",
        C: "Contextual observation / Ethnographic research",
        D: "Quantitative analytics tracking"
      },
      correct: "C",
      explanation: "Correct option: C. Contextual observation / Ethnographic research is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m2_q8",
      question: "When should user research ideally begin in a product development lifecycle?",
      options: {
        A: "Right before the final marketing launch",
        B: "After the entire backend database is completed",
        C: "At the very beginning, during the discovery phase",
        D: "Only when users submit complaints or support tickets"
      },
      correct: "C",
      explanation: "Correct option: C. At the very beginning, during the discovery phase is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m2_q9",
      question: "What is a major disadvantage of relying solely on closed-ended surveys?",
      options: {
        A: "They take too long to analyze automatically.",
        B: "They don't provide deep contextual insight into the user's motivations or reasoning.",
        C: "They are impossible to distribute online.",
        D: "They force users to write essays."
      },
      correct: "B",
      explanation: "Correct option: B. They don't provide deep contextual insight into the user's motivations or reasoning. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m2_q10",
      question: "What does \"triangulation\" mean in user research?",
      options: {
        A: "Designing an interface using only triangles",
        B: "Using multiple research methods to validate findings and reduce bias",
        C: "Gathering data from exactly three users",
        D: "Dividing the design team into three separate groups"
      },
      correct: "B",
      explanation: "Correct option: B. Using multiple research methods to validate findings and reduce bias is the accurate answer based on industry best practices."
    },
  ],
  "Information Architecture & Sitemap Logic": [
    {
      id: "c_uiux_m3_q1",
      question: "What is the primary purpose of Information Architecture (IA)?",
      options: {
        A: "Designing high-fidelity 3D illustrations",
        B: "Organizing, structuring, and labeling content effectively so users can find what they need",
        C: "Building database relationships with foreign keys",
        D: "Writing clean CSS stylesheets"
      },
      correct: "B",
      explanation: "Correct option: B. Organizing, structuring, and labeling content effectively so users can find what they need is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m3_q2",
      question: "What user research technique is commonly used to discover how users categorize information for a menu structure?",
      options: {
        A: "Card sorting",
        B: "Tree testing only for layouts",
        C: "Eye-tracking matrices",
        D: "Stress testing"
      },
      correct: "A",
      explanation: "Correct option: A. Card sorting is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m3_q3",
      question: "What is a sitemap in UX design?",
      options: {
        A: "A literal geographical map showing user login locations",
        B: "A visual diagram showing the hierarchical structure and navigation paths of a website or app",
        C: "An XML file used exclusively by search engine crawlers",
        D: "A chart representing database tables"
      },
      correct: "B",
      explanation: "Correct option: B. A visual diagram showing the hierarchical structure and navigation paths of a website or app is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m3_q4",
      question: "In a hierarchical information architecture, what is the top-level page called?",
      options: {
        A: "The child page",
        B: "The deep link node",
        C: "The home page / root layer",
        D: "The terminal node"
      },
      correct: "C",
      explanation: "Correct option: C. The home page / root layer is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m3_q5",
      question: "Which navigation element is a trail of text links that shows the user’s current location within a site hierarchy?",
      options: {
        A: "Hamburger menu",
        B: "Floating action button",
        C: "Breadcrumbs",
        D: "Footer column"
      },
      correct: "C",
      explanation: "Correct option: C. Breadcrumbs is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m3_q6",
      question: "What is \"open card sorting\"?",
      options: {
        A: "Users organize cards into predefined categories created by the designer.",
        B: "Users organize cards into categories they create and name themselves.",
        C: "Users discard cards they dislike.",
        D: "Designers arrange code components on a Kanban board."
      },
      correct: "B",
      explanation: "Correct option: B. Users organize cards into categories they create and name themselves. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m3_q7",
      question: "What does \"findability\" mean in IA?",
      options: {
        A: "How easy it is for search engines to index a site",
        B: "How easily a user can locate a specific piece of content or feature within the application",
        C: "The speed of a database query return",
        D: "Finding a bug in a visual design component"
      },
      correct: "B",
      explanation: "Correct option: B. How easily a user can locate a specific piece of content or feature within the application is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m3_q8",
      question: "Which IA structure organizes content in a strict step-by-step sequence, like a checkout process or wizard?",
      options: {
        A: "Hierarchical structure",
        B: "Sequential / Linear structure",
        C: "Matrix structure",
        D: "Database network schema"
      },
      correct: "B",
      explanation: "Correct option: B. Sequential / Linear structure is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m3_q9",
      question: "What error happens when a sitemap has too many items at a single level of a menu, violating cognitive limits?",
      options: {
        A: "Deep nested routing error",
        B: "Over-categorization exhaustion",
        C: "Choice overload / Poor categorization depth",
        D: "Broken link mismatch"
      },
      correct: "C",
      explanation: "Correct option: C. Choice overload / Poor categorization depth is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m3_q10",
      question: "What is \"tree testing\" used to evaluate?",
      options: {
        A: "The performance of a server deployment",
        B: "The visual hierarchy of font sizes",
        C: "The navigability and structure of an information architecture hierarchy",
        D: "The color contrast of backgrounds"
      },
      correct: "C",
      explanation: "Correct option: C. The navigability and structure of an information architecture hierarchy is the accurate answer based on industry best practices."
    },
  ],
  "Wireframing & Low-Fidelity Layouts": [
    {
      id: "c_uiux_m4_q1",
      question: "What is a wireframe?",
      options: {
        A: "A high-fidelity prototype with completed visual styles and colors",
        B: "A low-fidelity, basic layout blueprint used to outline structure and functional elements",
        C: "A structural support system for hardware server racks",
        D: "A line drawing used in promotional marketing campaigns"
      },
      correct: "B",
      explanation: "Correct option: B. A low-fidelity, basic layout blueprint used to outline structure and functional elements is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m4_q2",
      question: "What is the main benefit of creating low-fidelity wireframes before coding?",
      options: {
        A: "They are ready to deploy to production immediately.",
        B: "They allow teams to iterate and validate layout concepts quickly with minimal time investment.",
        C: "They include exact imagery and brand fonts.",
        D: "They replace the need for writing user stories."
      },
      correct: "B",
      explanation: "Correct option: B. They allow teams to iterate and validate layout concepts quickly with minimal time investment. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m4_q3",
      question: "Why are colors typically omitted or limited in a standard low-fidelity wireframe?",
      options: {
        A: "Modern screens cannot render colors in wireframes.",
        B: "To keep stakeholder focus on layout, structure, and functionality rather than visual aesthetics.",
        C: "Color makes wireframes look unprofessional.",
        D: "Designers do not know the color palette yet."
      },
      correct: "B",
      explanation: "Correct option: B. To keep stakeholder focus on layout, structure, and functionality rather than visual aesthetics. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m4_q4",
      question: "What does an \"X\" inside a placeholder rectangle typically signify in a wireframe?",
      options: {
        A: "A button that closes the window",
        B: "An image placeholder",
        C: "A broken element or bug",
        D: "A secret text field"
      },
      correct: "B",
      explanation: "Correct option: B. An image placeholder is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m4_q5",
      question: "What tool or medium is perfectly sufficient for creating initial low-fidelity concepts?",
      options: {
        A: "Paper and a pencil",
        B: "Advanced WebGL rendering engines",
        C: "Production HTML and CSS editors",
        D: "Final graphic asset packages"
      },
      correct: "A",
      explanation: "Correct option: A. Paper and a pencil is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m4_q6",
      question: "What is a \"low-fidelity\" prototype?",
      options: {
        A: "A complete app with fully functioning APIs",
        B: "A interactive model using wireframes or paper sketches to test core workflows simply",
        C: "A system with low resolution or pixelated screens",
        D: "An unoptimized database query structure"
      },
      correct: "B",
      explanation: "Correct option: B. A interactive model using wireframes or paper sketches to test core workflows simply is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m4_q7",
      question: "Which of the following should be included in a functional wireframe layout?",
      options: {
        A: "Final marketing copywriting",
        B: "High-resolution product images",
        C: "Structural layout of content, buttons, and input placeholders",
        D: "Hex codes for specific brand colors"
      },
      correct: "C",
      explanation: "Correct option: C. Structural layout of content, buttons, and input placeholders is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m4_q8",
      question: "What is the danger of skipping the wireframing phase entirely?",
      options: {
        A: "The app will never run on mobile devices.",
        B: "You risk spending significant time designing or coding a layout that doesn't meet user goals.",
        C: "CSS files will automatically become corrupted.",
        D: "Designers will lose their software licenses."
      },
      correct: "B",
      explanation: "Correct option: B. You risk spending significant time designing or coding a layout that doesn't meet user goals. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m4_q9",
      question: "What does \"UI scaffolding\" refer to in low-fidelity layout planning?",
      options: {
        A: "Setting up cloud hosting instances",
        B: "Establishing the baseline grid, headers, footers, and structural components of an interface",
        C: "Writing automated security unit tests",
        D: "Organizing client feedback meetings"
      },
      correct: "B",
      explanation: "Correct option: B. Establishing the baseline grid, headers, footers, and structural components of an interface is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m4_q10",
      question: "When presenting low-fidelity wireframes to stakeholders, what should you ask feedback on?",
      options: {
        A: "The specific shades of grey used",
        B: "The layout flow, navigation logic, and feature placement",
        C: "The typography and tracking spacing",
        D: "The photographic choices"
      },
      correct: "B",
      explanation: "Correct option: B. The layout flow, navigation logic, and feature placement is the accurate answer based on industry best practices."
    },
  ],
  "Prototyping & Interactive User Flows": [
    {
      id: "c_uiux_m5_q1",
      question: "What is an interactive prototype?",
      options: {
        A: "A static screenshot of a completed web page",
        B: "A clickable model of a product that simulates real user interactions and flows",
        C: "A backend server routine that loops over data entries",
        D: "A video showing a product demonstration"
      },
      correct: "B",
      explanation: "Correct option: B. A clickable model of a product that simulates real user interactions and flows is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m5_q2",
      question: "What is a \"user flow\" in interaction design?",
      options: {
        A: "The path a user takes through an application to complete a specific task",
        B: "",
        C: "The rate of new registrations per minute",
        D: "The physical path of a user walking into a store"
      },
      correct: "A",
      explanation: "Correct option: A. The path a user takes through an application to complete a specific task is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m5_q3",
      question: "What is the primary purpose of prototyping?",
      options: {
        A: "To generate production-ready code modules",
        B: "To test ideas, explore interactions, and discover usability flaws before building the final product",
        C: "To replace the system documentation manuals",
        D: "To encrypt user account credentials safely"
      },
      correct: "B",
      explanation: "Correct option: B. To test ideas, explore interactions, and discover usability flaws before building the final product is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m5_q4",
      question: "What type of fidelity is a prototype that looks and operates very close to the final production application?",
      options: {
        A: "Low-fidelity",
        B: "High-fidelity",
        C: "Schematic fidelity",
        D: "Abstract fidelity"
      },
      correct: "B",
      explanation: "Correct option: B. High-fidelity is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m5_q5",
      question: "What does a \"hotspot\" mean in a prototyping tool context?",
      options: {
        A: "A dangerous feature that causes app crashes",
        B: "An interactive area on a screen that triggers an action or transition when clicked",
        C: "A metric indicating high traffic on a server node",
        D: "A specific Wi-Fi connection interface"
      },
      correct: "B",
      explanation: "Correct option: B. An interactive area on a screen that triggers an action or transition when clicked is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m5_q6",
      question: "Which transition type animates a new screen sliding horizontally over the current screen?",
      options: {
        A: "Dissolve",
        B: "Push / Slide in",
        C: "Instant jump",
        D: "Smart zoom"
      },
      correct: "B",
      explanation: "Correct option: B. Push / Slide in is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m5_q7",
      question: "Why is user flow mapping crucial before designing screens?",
      options: {
        A: "It ensures every user action has a clear logic and destination, reducing dead ends.",
        B: "It automatically generates the visual color palette.",
        C: "It allows servers to run with less memory overhead.",
        D: "It prevents users from leaving the website."
      },
      correct: "A",
      explanation: "Correct option: A. It ensures every user action has a clear logic and destination, reducing dead ends. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m5_q8",
      question: "What is \"micro-interaction\"?",
      options: {
        A: "A small, subtle animation or response centered around a single granular task, like a button changing state on hover.",
        B: "A conversation between two users on a forum chat",
        C: "A tiny database query that processes numbers",
        D: "A very short user research session lasting 10 seconds"
      },
      correct: "A",
      explanation: "Correct option: A. A small, subtle animation or response centered around a single granular task, like a button changing state on hover. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m5_q9",
      question: "Which feature in modern prototyping software allows automatic animation of matching elements across screens?",
      options: {
        A: "Static crossfade",
        B: "Smart Animate / Auto-transition",
        C: "Absolute coordinate mapping",
        D: "Vector asset export"
      },
      correct: "B",
      explanation: "Correct option: B. Smart Animate / Auto-transition is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m5_q10",
      question: "What is a major risk of testing a flow with a completely static PDF mock-up instead of a prototype?",
      options: {
        A: "The file size will be too massive.",
        B: "Users cannot easily imagine interactive behaviors, leads to unrealistic feedback.",
        C: "It will cause system security warnings.",
        D: "PDFs do not support vector shapes."
      },
      correct: "B",
      explanation: "Correct option: B. Users cannot easily imagine interactive behaviors, leads to unrealistic feedback. is the accurate answer based on industry best practices."
    },
  ],
  "Visual Design Principles & Systems": [
    {
      id: "c_uiux_m6_q1",
      question: "What is a \"Design System\"?",
      options: {
        A: "A collection of reusable components, standards, and guidelines that teams use to build consistent digital products",
        B: "A specific design methodology used only by startup founders",
        C: "A set of hardware tools for printing physical posters",
        D: "The folder structure of a backend code project"
      },
      correct: "A",
      explanation: "Correct option: A. A collection of reusable components, standards, and guidelines that teams use to build consistent digital products is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m6_q2",
      question: "Which visual design principle uses differences in size, weight, and layout to guide the viewer’s eye across a page in order of importance?",
      options: {
        A: "Repetition",
        B: "Visual Hierarchy",
        C: "Symmetry",
        D: "Isolation"
      },
      correct: "B",
      explanation: "Correct option: B. Visual Hierarchy is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m6_q3",
      question: "What does \"negative space\" (or white space) accomplish in an interface layout?",
      options: {
        A: "It indicates a design error where content failed to load.",
        B: "It gives design elements room to breathe, improving legibility and focus.",
        C: "It makes the website look incomplete.",
        D: "It increases the page loading latency significantly."
      },
      correct: "B",
      explanation: "Correct option: B. It gives design elements room to breathe, improving legibility and focus. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m6_q4",
      question: "What is the rule of thirds in visual layout composition?",
      options: {
        A: "Dividing an image or screen into a 3x3 grid to place key elements along intersections",
        B: "Limiting a project to exactly three colors",
        C: "Hiring three separate design agencies",
        D: "Breaking every task into three distinct coding hours"
      },
      correct: "A",
      explanation: "Correct option: A. Dividing an image or screen into a 3x3 grid to place key elements along intersections is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m6_q5",
      question: "What is the primary purpose of using a grid system in UI layouts?",
      options: {
        A: "To prevent copy-pasting of source text",
        B: "To establish alignment, structure, and consistency across different screen responsive breakpoints",
        C: "To force all images to be perfect squares",
        D: "To reduce the rendering load on graphics cards"
      },
      correct: "B",
      explanation: "Correct option: B. To establish alignment, structure, and consistency across different screen responsive breakpoints is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m6_q6",
      question: "Which principle is achieved when visual elements are repeated throughout a design to tie pieces together?",
      options: {
        A: "Contrast",
        B: "Variety",
        C: "Consistency / Unity",
        D: "Balance"
      },
      correct: "C",
      explanation: "Correct option: C. Consistency / Unity is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m6_q7",
      question: "What is a \"UI Component\" in a design system?",
      options: {
        A: "A standalone database table definition",
        B: "A modular, reusable element of an interface like a button, input field, or card block",
        C: "A specific team member in the design department",
        D: "A third-party software license"
      },
      correct: "B",
      explanation: "Correct option: B. A modular, reusable element of an interface like a button, input field, or card block is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m6_q8",
      question: "What does \"visual balance\" mean?",
      options: {
        A: "Ensuring an equal amount of text and code lines exists",
        B: "The distribution of visual weight of elements, making a layout feel stable (symmetrical or asymmetrical)",
        C: "Forcing every asset to weigh under 100kb",
        D: "Splitting the UI design into exactly half light and half dark colors"
      },
      correct: "B",
      explanation: "Correct option: B. The distribution of visual weight of elements, making a layout feel stable (symmetrical or asymmetrical) is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m6_q9",
      question: "What is the main benefit of maintaining a consistent visual system?",
      options: {
        A: "Users don't have to relearn how elements work on every new page, reducing friction.",
        B: "The product automatically ranks higher on search engines.",
        C: "It makes the application load 10x faster without optimization.",
        D: "It prevents the need to write documentation files."
      },
      correct: "A",
      explanation: "Correct option: A. Users don't have to relearn how elements work on every new page, reducing friction. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m6_q10",
      question: "What element defines states like Default, Hover, Focused, Disabled, and Active?",
      options: {
        A: "Information Architecture branches",
        B: "Interactive UI Components",
        C: "Low-fidelity sketch frames",
        D: "Quantitative user metrics"
      },
      correct: "B",
      explanation: "Correct option: B. Interactive UI Components is the accurate answer based on industry best practices."
    },
  ],
  "Typography, Scale & Font Pairings": [
    {
      id: "c_uiux_m7_q1",
      question: "What is the difference between Serif and Sans-Serif fonts?",
      options: {
        A: "Serif fonts have decorative strokes or feet at the ends of letters; Sans-Serif fonts do not.",
        B: "Sans-Serif fonts are only used in printed books.",
        C: "Serif fonts do not support capital letters.",
        D: "There is no difference, they are synonyms."
      },
      correct: "A",
      explanation: "Correct option: A. Serif fonts have decorative strokes or feet at the ends of letters; Sans-Serif fonts do not. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m7_q2",
      question: "What is \"leading\" (line-height) in web typography?",
      options: {
        A: "The spacing between individual letters in a word",
        B: "The vertical space between baselines of text lines",
        C: "The first font selected in a CSS declaration list",
        D: "The speed at which text renders on screen"
      },
      correct: "B",
      explanation: "Correct option: B. The vertical space between baselines of text lines is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m7_q3",
      question: "What is \"kerning\"?",
      options: {
        A: "The thickness or weight of a font stroke",
        B: "Adjusting the space between specific pairs of individual characters",
        C: "The maximum line length of a paragraph block",
        D: "The process of converting text to curves"
      },
      correct: "B",
      explanation: "Correct option: B. Adjusting the space between specific pairs of individual characters is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m7_q4",
      question: "Why is a type scale important in UI design?",
      options: {
        A: "It tracks the exact pixel length of letters.",
        B: "It establishes a clear, proportional hierarchy for text sizes (e.g., headings down to body copy) using a mathematical ratio.",
        C: "It forces all text to fit inside a single button.",
        D: "It converts custom fonts into system standard types."
      },
      correct: "B",
      explanation: "Correct option: B. It establishes a clear, proportional hierarchy for text sizes (e.g., headings down to body copy) using a mathematical ratio. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m7_q5",
      question: "What is generally considered a safe, readable baseline body font size for desktop screen displays?",
      options: {
        A: "8px",
        B: "16px",
        C: "48px",
        D: "4px"
      },
      correct: "B",
      explanation: "Correct option: B. 16px is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m7_q6",
      question: "What is a common best practice when pairing fonts in a single interface?",
      options: {
        A: "Use 5 to 7 radically different decorative fonts on every screen.",
        B: "Limit to 1 or 2 complementary typefaces to preserve visual clarity and minimize load times.",
        C: "Never use any font besides Arial or Times New Roman.",
        D: "Force all font sizes to match across headers and paragraphs."
      },
      correct: "B",
      explanation: "Correct option: B. Limit to 1 or 2 complementary typefaces to preserve visual clarity and minimize load times. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m7_q7",
      question: "What typography problem occurs when a text block line length is too long (e.g., across an entire wide desktop monitor)?",
      options: {
        A: "The font changes color automatically.",
        B: "It becomes difficult for the reader’s eye to track from the end of one line to the beginning of the next.",
        C: "The web page stops scrolling vertically.",
        D: "The letters get pixelated."
      },
      correct: "B",
      explanation: "Correct option: B. It becomes difficult for the reader’s eye to track from the end of one line to the beginning of the next. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m7_q8",
      question: "What does \"tracking\" mean in typography adjustments?",
      options: {
        A: "Recording what words a user looks at during research",
        B: "Adjusting the uniform spacing across a whole range of text or an entire paragraph line",
        C: "Moving a text block to a different layout column",
        D: "The search ranking optimization of text keywords"
      },
      correct: "B",
      explanation: "Correct option: B. Adjusting the uniform spacing across a whole range of text or an entire paragraph line is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m7_q9",
      question: "Which type of font style is best suited for complex, long-form reading text blocks on standard digital screens?",
      options: {
        A: "Highly decorative script fonts",
        B: "Clean, highly legible Sans-Serif or optimized Serif text fonts",
        C: "All-capitalized compressed fonts",
        D: "Fixed-width block matrix symbols"
      },
      correct: "B",
      explanation: "Correct option: B. Clean, highly legible Sans-Serif or optimized Serif text fonts is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m7_q10",
      question: "What is a \"fallback font\" in web stylesheets?",
      options: {
        A: "A backup font used if the primary custom web font fails to load correctly on the user's device",
        B: "A design style used when an app crashes completely",
        C: "A light version of a heavy display font block",
        D: "A font family used only for footers"
      },
      correct: "A",
      explanation: "Correct option: A. A backup font used if the primary custom web font fails to load correctly on the user's device is the accurate answer based on industry best practices."
    },
  ],
  "Color Theory, Contrast & Accessibility": [
    {
      id: "c_uiux_m8_q1",
      question: "What framework provides standard guidelines for ensuring web content is accessible to people with disabilities?",
      options: {
        A: "GDPR Matrix",
        B: "WCAG (Web Content Accessibility Guidelines)",
        C: "Agile Scrum Manifesto",
        D: "Docker Layer Protocols"
      },
      correct: "B",
      explanation: "Correct option: B. WCAG (Web Content Accessibility Guidelines) is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m8_q2",
      question: "According to WCAG 2.1 AA standards, what is the minimum contrast ratio required for normal body text against its background?",
      options: {
        A: "1:1",
        B: "4.5:1",
        C: "20:1",
        D: "2:1"
      },
      correct: "B",
      explanation: "Correct option: B. 4.5:1 is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m8_q3",
      question: "Why should color never be the *only* visual cue used to convey critical information (e.g., an error or success state)?",
      options: {
        A: "Because colors change depending on room lighting.",
        B: "To ensure colorblind or visually impaired users can still understand the status through icons or descriptive text labels.",
        C: "Because color requires more server bandwidth to process.",
        D: "It is forbidden by Python syntax rules."
      },
      correct: "B",
      explanation: "Correct option: B. To ensure colorblind or visually impaired users can still understand the status through icons or descriptive text labels. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m8_q4",
      question: "What is a monochromatic color palette?",
      options: {
        A: "A theme created using various shades, tints, and tones of a single base color hue",
        B: "A layout using every color on the color wheel equally",
        C: "A combination of neon green and bright pink only",
        D: "An interface with no fill values at all"
      },
      correct: "A",
      explanation: "Correct option: A. A theme created using various shades, tints, and tones of a single base color hue is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m8_q5",
      question: "What do complementary colors look like on a standard color wheel?",
      options: {
        A: "They sit right next to each other.",
        B: "They are directly opposite each other.",
        C: "They form an equilateral triangle in the center.",
        D: "They do not exist on the same chart."
      },
      correct: "B",
      explanation: "Correct option: B. They are directly opposite each other. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m8_q6",
      question: "What does \"accessibility\" (a11y) mean in digital product design?",
      options: {
        A: "Making sure the application can be accessed without a password login",
        B: "Designing products so that they can be used by everyone, regardless of their physical or cognitive abilities",
        C: "Providing global mirror links for faster download",
        D: "Translating code comments into multiple languages"
      },
      correct: "B",
      explanation: "Correct option: B. Designing products so that they can be used by everyone, regardless of their physical or cognitive abilities is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m8_q7",
      question: "Which color property defines the purity or intensity of a color hue?",
      options: {
        A: "Value",
        B: "Saturation / Chroma",
        C: "Temperature",
        D: "Opacity percentage"
      },
      correct: "B",
      explanation: "Correct option: B. Saturation / Chroma is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m8_q8",
      question: "What tool helps a designer verify that a text color is readable over an image or solid background color?",
      options: {
        A: "A sitemap logic map",
        B: "A color contrast checker tool",
        C: "A card sorting tracker grid",
        D: "A network package sniffer"
      },
      correct: "B",
      explanation: "Correct option: B. A color contrast checker tool is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m8_q9",
      question: "In UI design color schemes, what does the \"60-30-10 rule\" generally suggest?",
      options: {
        A: "60% dominant base color, 30% secondary structural color, and 10% accent color for call-to-actions",
        B: "60 pixels margin, 30 pixels padding, and 10 points border thickness",
        C: "60 minutes testing, 30 minutes coding, and 10 minutes deploying",
        D: "60 users surveyed, 30 users interviewed, and 10 users retained"
      },
      correct: "A",
      explanation: "Correct option: A. 60% dominant base color, 30% secondary structural color, and 10% accent color for call-to-actions is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m8_q10",
      question: "What dark patterns should be avoided regarding accessibility?",
      options: {
        A: "Using descriptive alt tags on descriptive images",
        B: "Low contrast text or hidden check boxes that trick users into signing up for things",
        C: "Providing keyboard tab navigation highlights",
        D: "Using large touch target areas for mobile click spaces"
      },
      correct: "B",
      explanation: "Correct option: B. Low contrast text or hidden check boxes that trick users into signing up for things is the accurate answer based on industry best practices."
    },
  ],
  "Usability Testing & Iterative Analysis": [
    {
      id: "c_uiux_m9_q1",
      question: "What is usability testing?",
      options: {
        A: "Testing if a database can handle 10,000 requests per minute",
        B: "Evaluating a product by testing it directly with representative users to see how easily they use it",
        C: "Running a syntax linter on code scripts",
        D: "Measuring the voltage profile of a physical computer"
      },
      correct: "B",
      explanation: "Correct option: B. Evaluating a product by testing it directly with representative users to see how easily they use it is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m9_q2",
      question: "What is the difference between moderated and unmoderated usability testing?",
      options: {
        A: "Moderated testing has a facilitator guiding the session; unmoderated testing has users complete tasks on their own via an automated tool.",
        B: "Moderated testing is only for security flaws; unmoderated testing is for layouts.",
        C: "Moderated testing takes months; unmoderated takes exactly 10 seconds.",
        D: "Moderated requires writing code; unmoderated requires paper cutouts."
      },
      correct: "A",
      explanation: "Correct option: A. Moderated testing has a facilitator guiding the session; unmoderated testing has users complete tasks on their own via an automated tool. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m9_q3",
      question: "During a usability test, what technique involves asking the user to say out loud what they are thinking and feeling as they navigate?",
      options: {
        A: "Card taxonomy recall",
        B: "Think-Aloud Protocol",
        C: "Structured interview playback",
        D: "Post-test questionnaire math"
      },
      correct: "B",
      explanation: "Correct option: B. Think-Aloud Protocol is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m9_q4",
      question: "How many users are typically recommended for a single round of qualitative usability testing to uncover around 80% of major usability issues?",
      options: {
        A: "1,000 to 5,000 users",
        B: "5 users",
        C: "Exactly 0 users (rely on guidelines only)",
        D: "200 users minimum"
      },
      correct: "B",
      explanation: "Correct option: B. 5 users is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m9_q5",
      question: "What metric measures the percentage of users who successfully complete a specific given task in a usability study?",
      options: {
        A: "Error frequency index",
        B: "Task Success Rate / Completion Rate",
        C: "Time on page latency",
        D: "Bounce coefficient metric"
      },
      correct: "B",
      explanation: "Correct option: B. Task Success Rate / Completion Rate is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m9_q6",
      question: "What is a \"usability flaw\" or \"friction point\"?",
      options: {
        A: "A line of code that contains a capitalization mistake",
        B: "An interface obstacle that slows down, confuses, or prevents a user from finishing a task",
        C: "A hardware failure on a client machine",
        D: "A pricing disagreement with a project customer"
      },
      correct: "B",
      explanation: "Correct option: B. An interface obstacle that slows down, confuses, or prevents a user from finishing a task is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m9_q7",
      question: "What is the goal of iterative analysis in product design?",
      options: {
        A: "Designing everything perfectly on the first attempt without changes",
        B: "Continuously analyzing user feedback and tests to step-by-step improve a product layout over multiple versions",
        C: "Running a loop function to delete old user accounts",
        D: "Printing weekly performance charts for the management"
      },
      correct: "B",
      explanation: "Correct option: B. Continuously analyzing user feedback and tests to step-by-step improve a product layout over multiple versions is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m9_q8",
      question: "What does \"System Usability Scale\" (SUS) measure?",
      options: {
        A: "The processing throughput score of an application architecture",
        B: "A reliable, 10-item questionnaire scale used to evaluate global perceived system usability",
        C: "The visual contrast ratio of headers",
        D: "The security compliance level of a project"
      },
      correct: "B",
      explanation: "Correct option: B. A reliable, 10-item questionnaire scale used to evaluate global perceived system usability is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m9_q9",
      question: "Why is it bad practice to defend or explain your design during a live usability testing session when a user gets confused?",
      options: {
        A: "It consumes too much CPU power.",
        B: "It biases the test result because real users won't have the designer there to help them when using the app at home.",
        C: "It violates copyright terms.",
        D: "It makes the test too long to record."
      },
      correct: "B",
      explanation: "Correct option: B. It biases the test result because real users won't have the designer there to help them when using the app at home. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m9_q10",
      question: "What does an A/B test involve?",
      options: {
        A: "Deleting half of your code base to test speed",
        B: "Comparing two versions of a single web page or element against each other to see which performs better",
        C: "Hiring two separate design managers to compete",
        D: "Testing an app exclusively on Apple devices"
      },
      correct: "B",
      explanation: "Correct option: B. Comparing two versions of a single web page or element against each other to see which performs better is the accurate answer based on industry best practices."
    },
  ],
  "Developer Handoff & Assets Packaging": [
    {
      id: "c_uiux_m10_q1",
      question: "What is the purpose of a \"developer handoff\" phase in a product lifecycle?",
      options: {
        A: "Deleting the design files so developers can start over from scratch",
        B: "Providing developers with all visual assets, design specs, measurements, and design tokens needed to implement the UI accurately",
        C: "Writing backend business layer validation logic algorithms",
        D: "Transferring ownership of server hardware machines"
      },
      correct: "B",
      explanation: "Correct option: B. Providing developers with all visual assets, design specs, measurements, and design tokens needed to implement the UI accurately is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m10_q2",
      question: "What is an asset export in UI design tools?",
      options: {
        A: "Moving a user data profile record to an external spreadsheet file",
        B: "Saving visual graphics, icons, and pictures as files (PNG, SVG, JPG) that can be imported into code",
        C: "Compiling custom fonts into software formats",
        D: "Backing up system configuration code scripts"
      },
      correct: "B",
      explanation: "Correct option: B. Saving visual graphics, icons, and pictures as files (PNG, SVG, JPG) that can be imported into code is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m10_q3",
      question: "Why is the SVG format highly preferred over PNG for user interface icons?",
      options: {
        A: "SVGs contain a smaller file compression layer than black and white text.",
        B: "SVGs are vector-based, meaning they scale infinitely to any screen resolution without losing crispness or quality.",
        C: "SVGs are encrypted by default.",
        D: "SVGs cannot be edited by developers."
      },
      correct: "B",
      explanation: "Correct option: B. SVGs are vector-based, meaning they scale infinitely to any screen resolution without losing crispness or quality. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m10_q4",
      question: "What are \"Design Tokens\"?",
      options: {
        A: "Security keys used to access API gateways securely",
        B: "Centralized style values (like specific color hex codes, spacing sizes, or font definitions) stored as data constants to maintain consistency across design and code",
        C: "Physical reward cards given out to the product team",
        D: "Variables used to track database pagination counts"
      },
      correct: "B",
      explanation: "Correct option: B. Centralized style values (like specific color hex codes, spacing sizes, or font definitions) stored as data constants to maintain consistency across design and code is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m10_q5",
      question: "What document or workspace shows a live mapping of all components, color styles, and text scales used across a project?",
      options: {
        A: "A sitemap index list",
        B: "A design system / style guide handoff spec sheet",
        C: "A database entity relationship diagram",
        D: "A deployment automation pipeline log"
      },
      correct: "B",
      explanation: "Correct option: B. A design system / style guide handoff spec sheet is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m10_q6",
      question: "What element should be explicitly defined for developers when handing off form input field specifications?",
      options: {
        A: "The physical dimensions of the client computer monitor",
        B: "The different interactive states (Default, Focus, Active, Error, Disabled) and placeholder behaviors",
        C: "The complete list of registered app users",
        D: "The server memory cache invalidation strategy"
      },
      correct: "B",
      explanation: "Correct option: B. The different interactive states (Default, Focus, Active, Error, Disabled) and placeholder behaviors is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m10_q7",
      question: "What information does a modern inspect panel in tools like Figma or Adobe XD provide to front-end developers?",
      options: {
        A: "Code comments written in Python scripts",
        B: "Core layout measurements, spacing values, margins, and CSS snippets",
        C: "Database index key constraints",
        D: "Real-time server connection bandwidth logs"
      },
      correct: "B",
      explanation: "Correct option: B. Core layout measurements, spacing values, margins, and CSS snippets is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m10_q8",
      question: "What is the danger of not documenting hover states or loading states prior to handoff?",
      options: {
        A: "The database layer will fail to return query arrays.",
        B: "Developers are forced to guess interactive states, which leads to visual inconsistencies or poor UX in production.",
        C: "The browser will throw a severe compilation exception.",
        D: "The server will reject connection handshakes."
      },
      correct: "B",
      explanation: "Correct option: B. Developers are forced to guess interactive states, which leads to visual inconsistencies or poor UX in production. is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m10_q9",
      question: "What does the term \"redlining\" mean historically in design specifications handoff?",
      options: {
        A: "Marking layout blueprints with explicit dimensions, padding spaces, and alignment values in red marker lines",
        B: "Deleting non-performing software features completely",
        C: "Testing when a system crashes due to high traffic spikes",
        D: "Denying access permissions to unauthorized users"
      },
      correct: "A",
      explanation: "Correct option: A. Marking layout blueprints with explicit dimensions, padding spaces, and alignment values in red marker lines is the accurate answer based on industry best practices."
    },
    {
      id: "c_uiux_m10_q10",
      question: "What is a \"design QA\" step post-development?",
      options: {
        A: "Designers auditing the built coded product against the original design specs to catch visual or interactive bugs before release",
        B: "Writing security unit tests for data connections",
        C: "Interviewing users about their life story profiles",
        D: "Buying new computers for the product quality assurance team"
      },
      correct: "A",
      explanation: "Correct option: A. Designers auditing the built coded product against the original design specs to catch visual or interactive bugs before release is the accurate answer based on industry best practices."
    },
  ],
};
