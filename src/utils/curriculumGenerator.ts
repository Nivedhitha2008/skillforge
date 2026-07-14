/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Lesson, Module, Question, Quiz } from '../types';
import { courseContent } from '../data/courseContent';

// Deterministic seed-based pseudo-random number generator
function stringHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// Map of explicit course titles to their specified module lists
export const COURSE_MODULES_MAP: Record<string, string[]> = {
  "Python for Beginners": [
    "Getting Started",
    "Core Logic",
    "Data Structures",
    "Functions & Modules",
    "File Handling & Errors",
    "Mini Projects"
  ],
  "Full-Stack Web Development": [
    "Internet & Web Fundamentals",
    "HTML5 Fundamentals",
    "CSS3 Fundamentals",
    "Responsive Web Design",
    "JavaScript Fundamentals",
    "Advanced JavaScript",
    "DOM & Browser APIs",
    "Git & GitHub",
    "React.js Frameworks",
    "Node.js & Express API Engines"
  ],
  "Artificial Intelligence & Machine Learning": [
    "AI Foundations & Core Paradigms",
    "Python for AI & Numerical Libraries",
    "Linear Algebra & Matrix Calculus",
    "Probability, Statistics & Estimations",
    "Data Preprocessing & Vectorization",
    "Supervised Learning Algorithms",
    "Unsupervised Learning & Clustering",
    "Deep Learning & Backpropagation Loops",
    "Natural Language Processing Models",
    "Computer Vision & Spatial Filters",
    "Reinforcement Learning Systems"
  ],
  "Introduction to UI/UX Design": [
    "Design Fundamentals & Human Factors",
    "User Research Methods & Interviews",
    "Information Architecture & Sitemap Logic",
    "Wireframing & Low-Fidelity Layouts",
    "Prototyping & Interactive User Flows",
    "Visual Design Principles & Systems",
    "Typography, Scale & Font Pairings",
    "Color Theory, Contrast & Accessibility",
    "Usability Testing & Iterative Analysis",
    "Developer Handoff & Assets Packaging"
  ],
  "Cybersecurity Fundamentals": [
    "Security Basics & Threat Landscapes",
    "Networking Security & Packet Filtering",
    "Cryptography, Ciphers & Hash Trees",
    "Authentication Schemes & Identity Management",
    "Operating System Hardening & Controls",
    "Web Application Security & Session Guarding",
    "Incident Response & Forensics Mechanics",
    "Cloud Infrastructure Security & VPC Isolation",
    "Risk Management Frameworks & Audits",
    "Compliance, GDPR & Standards Matrices"
  ],
  "Docker Containerization in Depth": [
    "Virtualization vs. Containerization Foundations",
    "Docker Engine Architecture & Registries",
    "Layered Image Construction & Dockerfiles",
    "Container Lifecycles & State Transitions",
    "Durable Storage via Mounts and Volumes",
    "Virtual Networking and Multi-Container Links",
    "Docker Compose Orchestration Engines",
    "Image Registries, Push/Pull & Access Rules",
    "Container Security, Rootless & Limits",
    "Container Performance Optimization & Tuning"
  ],
  "Kubernetes Orchestration & Scaling": [
    "Orchestration Needs & Kubernetes Systems",
    "Control Planes & Worker Node Architecture",
    "Pod Scheduling & Container Runtimes",
    "Controllers, Deployments & Replicas",
    "Services Networking & DNS Routing",
    "State Invariance, ConfigMaps & Secrets",
    "Persistent Volumes & Storage Claims",
    "Ingress Controllers & SSL Handshakes",
    "Node Scheduling Constraints & Affinity",
    "Horizontal & Vertical Pod Autoscaling",
    "Cluster Security & Access Control Lists"
  ],
  "Strategic CI/CD with GitLab & Jenkins": [
    "DevOps Culture & Lifecycle Pipelines",
    "Git Hooks & Branching Protocols",
    "GitLab Runner Architecture & Pipelines",
    "Jenkins Master-Agent Infrastructure",
    "Pipeline-as-Code & Declarative Groovy",
    "Integrated Testing & Code Coverage",
    "Binary Artifacts, Versioning & Stores",
    "Deployment Strategies (Blue-Green, Canary)",
    "Infrastructure Automation Hooks",
    "Secret Management inside Pipeline Contexts"
  ],
  "AWS Cloud Solutions Architect masterclass": [
    "Global Infrastructure, Regions & Zones",
    "Identity & Access Management (IAM)",
    "Elastic Compute Cloud (EC2) Runtimes",
    "Virtual Private Cloud (VPC) Subnetting",
    "Simple Storage Service (S3) Buckets",
    "Relational Databases (RDS) & High-Availability",
    "Serverless Compute via AWS Lambda",
    "Elastic Container Orchestration (ECS/EKS)",
    "Infrastructure-as-Code via CloudFormation",
    "Well-Architected Framework Assessment"
  ],
  "AWS Cloud Solutions Architect Masterclass": [
    "Global Infrastructure, Regions & Zones",
    "Identity & Access Management (IAM)",
    "Elastic Compute Cloud (EC2) Runtimes",
    "Virtual Private Cloud (VPC) Subnetting",
    "Simple Storage Service (S3) Buckets",
    "Relational Databases (RDS) & High-Availability",
    "Serverless Compute via AWS Lambda",
    "Elastic Container Orchestration (ECS/EKS)",
    "Infrastructure-as-Code via CloudFormation",
    "Well-Architected Framework Assessment"
  ],
  "Google Cloud Platform Professional Guide": [
    "GCP Global Networks & Console Interfaces",
    "IAM Policies, Service Accounts & Roles",
    "Compute Engine VM Provisioning",
    "Object Storage via Google Cloud Storage",
    "VPC Networks, Firewalls & Subnet Allocation",
    "Managed SQL Databases via Cloud SQL",
    "Kubernetes Orchestration via GKE Engine",
    "Event-Driven Serverless via Cloud Functions",
    "Enterprise Data Warehousing with BigQuery",
    "Google Cloud Stackdriver Logging & Monitoring",
    "Security Command Center & Policy Enforcement"
  ],
  "Azure Developer Solutions Toolkit": [
    "Azure Resource Groups & Subscriptions",
    "Azure Active Directory & RBAC Security",
    "Virtual Machine Scale Sets & Networking",
    "Blob Storage & File Share Connections",
    "App Service Environments & Web Deployments",
    "Serverless Event Handling via Azure Functions",
    "Kubernetes Orchestration on AKS Clusters",
    "Azure SQL Managed Instances & Clusters",
    "Application Insights & Resource Health Monitor",
    "Azure DevOps Repos, Pipelines & Boards"
  ],
  "Infrastructure-as-Code with Terraform": [
    "Declarative Infrastructure & HCL Language",
    "Providers, Resources & Data Sources",
    "Terraform State Files & Remote Lockings",
    "Variable Declarations & Input Validations",
    "Modularizing Infrastructure with Terraform Modules",
    "Dynamic Blocks & Interpolation Functions",
    "Plan, Apply & Destroy Lifecycles",
    "Multi-Environment Workspace Management",
    "State Migration & Import of Legacy Resources",
    "Enterprise Workspaces & Governance Policies"
  ],
  "Systems Programming with Modern Rust": [
    "Rust Compiler & Cargo Dependency Manager",
    "Variables, Basic Types & Functional Syntax",
    "Ownership, Borrowing & Lifetimes Core",
    "Structs, Enums & Pattern Matching",
    "Generic Programming, Traits & Bounds",
    "Memory Management, Pointers & Smart Boxes",
    "Safe Concurrency, Threads & Message Passing",
    "Asynchronous Runtimes with Tokio Engine",
    "Foreign Function Interfaces (FFI) & Unsafe Rust",
    "Unit Testing, Benchmarking & Compiler Checks"
  ],
  "Building Microservices with Go (Golang)": [
    "Go Syntax, Tooling & Workspace Modularity",
    "Types, Structs, Slices & Basic Logic",
    "Functions, Pointers & Interface Protocols",
    "Goroutines, Channels & Concurrent Execution",
    "Writing HTTP Engines with standard net/http",
    "JSON Marshaling, Parsing & Routing Trees",
    "Middleware Chains, Logging & Panic Recovery",
    "gRPC Implementations & Protobuf Contracts",
    "Database Connection Pooling with SQL drivers",
    "Dockerizing Go Binaries & Optimizing Runtimes",
    "Distributed Tracing & Health Endpoint Checks"
  ],
  "NestJS Backend Enterprise Architecture": [
    "NestJS CLI, App Modularity & Dependency Injection",
    "Controllers, Route Decorators & Payload Parsing",
    "Providers, Services & Singleton Handlers",
    "Input Validation via Class-Validator Pipes",
    "Exception Filters & Custom Global Errors",
    "Database Connectivity using TypeORM Engines",
    "Authentication Guards, JWTs & Passport Strategies",
    "Interceptors, Logging & Dynamic Contexts",
    "Microservices & Event-Driven Message Brokers",
    "Testing Modules, Mocks & End-to-End Suites",
    "Swaggers Docs Generation & API Versions"
  ],
  "Django Web Framework Advanced Design": [
    "Django Projects, Apps & Request-Response Cycles",
    "Object Relational Mapper (ORM) & Migrations",
    "Class-Based Views & Template Engine Renders",
    "Form Processing, Validations & CSRF Guards",
    "Django REST Framework (DRF) Serializers",
    "Authentication, Token Signings & Custom Users",
    "Queryset Optimization, Prefetching & Joins",
    "Caching backends, Redis Configs & Middlewares",
    "Celery Distributed Task Queues & Workers",
    "Secure Deployments with WSGI/ASGI Engines"
  ],
  "FastAPI High-Performance APIs": [
    "ASGI Standards, FastAPI & Uvicorn Runtimes",
    "Pydantic Data Parsing & Input Schema Typing",
    "Async-Await Programming & Event Loop Operations",
    "Query and Path Parameter Declarations",
    "Dependency Injection System & Global Guards",
    "SQLAlchemy Integration & Async Session Pools",
    "OAuth2 Password Flow & JWT Auth Implementations",
    "High-Performance File Uploads & Stream Engines",
    "Router modularization via APIRouter instances",
    "Testing APIs with HTTPX & PyTest Suites"
  ],
  "Spring Boot Microservices in Production": [
    "Java Enterprise, Maven & Spring Initializer",
    "Spring Core, Beans & Dependency Injection",
    "Spring MVC Controllers & REST Interfaces",
    "Spring Data JPA & Hibernate Repository Models",
    "Service Discovery via Netflix Eureka Server",
    "Gateway Routing via Spring Cloud Gateway",
    "Distributed Config Servers & State Syncs",
    "Resiliences via Resilience4j Circuit Breakers",
    "Messaging Integration via Spring AMQP/Kafka",
    "Spring Boot Actuator Monitoring Endpoints",
    "Containerizing Spring Boot Apps for K8s"
  ],
  "SQL Database Queries & Performance Tuning": [
    "Relational Theory & SQL Language Basics",
    "Table DDL Schemas & Data Constraints",
    "Advanced SELECT Queries, Joins & Subqueries",
    "Groupings, Aggregations & Analytical Window Functions",
    "Database Indexes, B-Trees & Hash Lists",
    "Query Execution Plans, EXPLAIN & Analytics",
    "Transactions, ACID Compliance & Locks",
    "Stored Procedures, Functions & Trigger Functions",
    "Database Partitioning & Sharding Tactics",
    "Database Connection Pools & Client Tuning"
  ],
  "GraphQL & Apollo Server Integrations": [
    "GraphQL Schema Definition Language (SDL)",
    "Type Systems: Objects, Queries, Mutations",
    "Resolvers, Context Arguments & Executions",
    "Apollo Server Setup & Express Integrations",
    "Optimizing GraphQL Queries & Dataloader Caches",
    "Apollo Client Configuration & Local States",
    "Advanced Queries, Variables & Page Fractions",
    "Real-time Data Synced with GraphQL Subscriptions",
    "GraphQL Security, Query Depth & Complexity Limits",
    "Federated GraphQL Schema Architectures"
  ],
  "SolidJS Reactivity and UI Composition": [
    "Fine-Grained Reactivity vs. Virtual DOM",
    "SolidJS Setup, JSX & Reactive Signals",
    "Derived States & Core Memoization Blocks",
    "Reactive Effects & DOM Interaction Hooks",
    "Control Flow Elements (For, Show, Index, Switch)",
    "Nested Component Composition & Prop Handling",
    "Global State Management via Solid Stores",
    "Context Providers & Shared Reactive Scopes",
    "Suspense, Resource Fetching & API Routes",
    "Server-Side Rendering (SSR) & Hydration Flows"
  ],
  "Vue.js 3 Progressive Web Framework": [
    "Vue CLI, Vite & Modular App Structures",
    "Single File Components (SFC) & Composition API",
    "Dynamic Reactive Ref & Reactive State Handlers",
    "Computed Properties & Side-Effect Watchers",
    "Directive Syntax (v-if, v-for, v-model, v-bind)",
    "Component Communications (Props, Custom Events)",
    "Global State management via Pinia Stores",
    "Dynamic Routing Engines via Vue Router",
    "Transition Classes & Visual Animation Hooks",
    "Modular Composables & Shared Utility Code"
  ],
  "Svelte & SvelteKit Core Blueprints": [
    "Compiled UI Frameworks vs. Run-time Libs",
    "Component Variables & Reactive Assignments",
    "HTML Template Blocks (Each, If, Await)",
    "Custom Event Dispatches & Component Props",
    "Writable, Readable & Derived Svelte Stores",
    "Element Transitions & Motion Engine Tweens",
    "SvelteKit Directory Routing & Pages",
    "Page Loaders, Layouts & Data Bindings",
    "Form Actions & API Endpoint Implementations",
    "Prerendering, SSR & Static Site Generators (SSG)",
    "SvelteKit Adapters & Edge Cloud Deployments"
  ],
  "Next.js 15 Full-Stack Router Patterns": [
    "Next.js App Router & File-System Routing",
    "Server Components vs. Client Component Boundaries",
    "Layouts, Templates & Dynamic Route Segments",
    "Data Fetching with Fetch API & Request Deduplication",
    "Dynamic Rendering, Caching & Revalidations",
    "Server Actions, Form Status & Mutation Hooks",
    "Route Handlers & Custom API Endpoint Routing",
    "Middleware Routing, URL Redirects & Headers",
    "Image Optimization, Script Tags & Font Modules",
    "Compiling, Static Generation & Vercel Deployments"
  ],
  "Nuxt.js Server-Side-Rendered Apps": [
    "Nuxt Project Structure & Auto-Import Mechanics",
    "Directory-Based Routing & Pages",
    "Custom Layouts, Components & Page Templates",
    "Server Engine (Nitro) & Routing APIs",
    "State Management with useState Composables",
    "Nuxt Middleware & Access Control Guards",
    "Asynchronous Data Fetching (useFetch, useAsyncData)",
    "SEO Optimization, Head Headers & Meta Tags",
    "Nuxt Modules Ecosystem & Plugins",
    "Building, Static Exporting & Deploying Nuxt"
  ],
  "Redis Cache Clusters & Memory Storage": [
    "In-Memory Storage Theory & Redis Engine",
    "Core Data Types: Strings, Lists, Sets",
    "Redis Persistence (RDB & AOF Engine Modes)",
    "Cache Eviction Policies & TTL Expiry",
    "Redis Replication & Sentinel High Availability",
    "Sharded Redis Clusters & Hash Slots",
    "Atomic Transactions & Lua Script Execution",
    "Redis Pub/Sub Architecture & Stream Queues",
    "Real-world API Caching Protocols",
    "Redis Security, Authentication & Commands Limits"
  ],
  "React Native Mobile System Engineering": [
    "React Native Framework & Metro Bundler",
    "Core Native Components vs. Standard Web Tags",
    "Mobile Layouts via Flexbox & Native Styling",
    "Navigation Implementations via React Navigation",
    "Global Application State & Storage Bridges",
    "Native APIs (Camera, Geolocation, Storage)",
    "Performance Tuning, FlatLists & Image Cache",
    "Custom Native Modules & JSI Bridge Layers",
    "Testing Mobile Apps & Detox End-to-End Suites",
    "App Store Compilation & Deployment Pipes"
  ],
  "Flutter Cross-Platform Architecture": [
    "Dart Programming, Compiler & Runtimes",
    "Flutter Engine, Widgets & Rendering Pipelines",
    "Stateless & Stateful Widget Lifecycles",
    "Responsive Layouts, Rows & Columns",
    "Navigation routes, Arguments & Navigator 2.0",
    "State Management via Provider, Riverpod or Bloc",
    "Network Integrations with Http & Dio Clients",
    "Database Persistence via SQLite & Hive Engines",
    "Flutter Animations, Tweens & Custom Painters",
    "Native Platforms Channels & Store Publishing"
  ],
  "Swift Practical iOS App Engineering": [
    "Swift Language, Compiler & Xcode IDE",
    "Variable Types, Control Flow & Optionals",
    "Structs, Classes, Protocols & Extensions",
    "SwiftUI Layouts, View Composers & Modifiers",
    "State, Binding & Observable State Objects",
    "SwiftUI Navigation, Lists & Forms",
    "Asynchronous Operations, Swift Concurrency",
    "REST API Consumptions, Codable Structures",
    "CoreData & SwiftData Persistent Engine Stores",
    "Test-Driven Development, App Store Connect"
  ],
  "Kotlin Modern Android App Tooling": [
    "Kotlin Syntax, Variables, null-safety",
    "Jetpack Compose Layouts & Declarative UI",
    "States, Recompositions & Remember Hooks",
    "Android Architecture Components (ViewModel)",
    "Jetpack Navigation Routing between Composables",
    "Retrofit Networking & JSON Parsing Engines",
    "Coroutines, Flow API & Asynchronous Streams",
    "Room SQL Database Persistence Layers",
    "Dependency Injection via Hilt/Dagger",
    "Play Store Guidelines & Bundle Compilation"
  ],
  "WebAssembly High Performance Modules": [
    "WebAssembly (Wasm) Theory & Assembly Formats",
    "Compiling Languages (C, C++, Rust) to Wasm",
    "WebAssembly Binary & Text Format (WAT)",
    "Loading, Compiling & Instantiating Wasm",
    "Wasm Linear Memory & Data Sharing Protocols",
    "Interfacing Wasm with JS & Browser DOM",
    "Threading, SIMD & Performance Operations",
    "Security Sandbox Models & Core Isolations",
    "Emscripten toolchain & Compiler Settings",
    "WebAssembly System Interface (WASI) Engines"
  ],
  "Solidity & Web3 Smart Contracts Core": [
    "Blockchain Paradigms & Ethereum Virtual Machine",
    "Solidity Contracts, State Variables & Types",
    "Functions, Visibility Modifiers & Returns",
    "Structs, Arrays, Mappings & Struct Structures",
    "Error Handling: Require, Assert, Revert",
    "Smart Contract Security & Reentrancy Audits",
    "ERC-20 Token and ERC-721 NFT Design Patterns",
    "Hardhat & Foundry Development Frameworks",
    "Testing Smart Contracts & Mock Testing Libraries",
    "Deploying Contracts & Gas Limit Optimization"
  ],
  "TensorFlow & Keras Neural Network Models": [
    "Computational Graphs & TensorFlow Engine",
    "Tensors, Operations & Mathematical Gradients",
    "Keras Sequential API and Custom Layers",
    "Loss Functions & Optimization Algorithms",
    "Underfitting, Overfitting & Regularizations",
    "Convolutional Neural Networks (CNN) for Images",
    "Recurrent Neural Networks (RNN) & LSTM Layers",
    "Transfer Learning & Custom Feature Extractor",
    "Custom Training Loops, GradientTape API",
    "Saving, Loading & Exporting TF Models",
    "TensorFlow Serving & API Model Inferences"
  ],
  "PyTorch Deep Learning Foundations": [
    "PyTorch Dynamic Graphs & Tensor Mechanics",
    "Autograd Engines & Backpropagation Maths",
    "nn.Module Base Class & Layer Definitions",
    "Optimizers, Loss Models & Weight Updates",
    "Custom Datasets, DataLoaders & Processing",
    "Building CNN Architectures in PyTorch",
    "Sequence Learning with Recurrent Layers",
    "Model Evaluations, Metric Metrics & Save/Loads",
    "Mixed Precision Training, Distributed GPU",
    "PyTorch Model Deployment via TorchScript"
  ],
  "Prompt Engineering & Prompt Core Patterns": [
    "Large Language Model Topologies & Limits",
    "System vs. User Instructions and Context Setting",
    "Few-Shot Learning & Exemplar Design Patterns",
    "Chain of Thought & Multi-Step Reasoning Prompts",
    "Self-Consistency, Output Format Forcing (JSON)",
    "Prompt Injections, Jailbreaks & Sanitizations",
    "Dynamic Prompt Templates, LangChain Runtimes",
    "Programmatic Evaluations of Prompt Quality",
    "Prompt Version Control & CI/CD Testing",
    "Enterprise Prompt Safety Guidelines & Guardrails"
  ],
  "Vector Databases & Enterprise RAG Systems": [
    "Retrieval-Augmented Generation (RAG) Architecture",
    "Text Embeddings and Dense Semantic Vectors",
    "Distance Metrics (Cosine, L2, Inner Product)",
    "Vector DB Engines: Pinecone, Qdrant, Chroma",
    "Document Chunking & Parsing Strategies",
    "Indexing Topologies, HNSW & IVF Math Indexes",
    "Multi-Query & Context Expansion Retrievers",
    "Hybrid Search (BM25 + Semantic Embeddings)",
    "Re-ranking Search Outputs via Cohere Rerankers",
    "Evaluative Benchmarks (Ragas, TruLens Metrics)",
    "Real-world Enterprise RAG Pipeline Deployments"
  ],
  "Tableau Data Visualization for Teams": [
    "Data Connections, Joins & Blends in Tableau",
    "Dimensions vs. Measures & Visual Marks",
    "Core Visual Charts (Bar, Line, Scatter, Maps)",
    "Data Calculations & Logical Formulas",
    "Level of Detail (LOD) Expressions & Sub-Queries",
    "Interactive Filters, Parameters & Sets",
    "Dashboard Design Principles & Mobile Layouts",
    "Storytelling, Analytical Insights & Tooltips",
    "Tableau Server Collaboration & Access Security",
    "Automated Data Refreshes & API Connectors"
  ],
  "Pandas and NumPy Analytics Workshop": [
    "Python Review for Scientific Computations",
    "NumPy N-Dimensional Arrays & Vectors",
    "Broad-casting Arrays & Core Indexing Maths",
    "Pandas Series, DataFrames & Core Data Types",
    "Data Parsing, Cleaning & Handling Nulls",
    "Indexing, Slicing & Selecting DataFrame Records",
    "Grouping, Aggregating & Transforming Tables",
    "Joining, Merging & Concatenating DataFrames",
    "Time Series Data Analysis & Window Calculations",
    "Optimizing Pandas Performance, Vectorizations"
  ],
  "Apache Spark Large-Scale Data Warehouses": [
    "Big Data Architectures, Spark Core vs. MapReduce",
    "Spark Driver, Executors & Cluster Managers",
    "Resilient Distributed Datasets (RDD) Actions",
    "Spark DataFrames & Catalyst Query Optimizer",
    "Writing Spark SQL Queries & Schema Tables",
    "Spark Transformations: Narrow vs. Wide Shuffles",
    "Spark Streaming & Real-Time Event Handlers",
    "Performance Tuning: Caching & Broadcast Joins",
    "Machine Learning Pipeling with Spark MLlib",
    "Cluster Deployment (YARN, K8s, Standalone)"
  ],
  "Hadoop Distributed Map-Reduce Principles": [
    "Big Data Distributed File Storage Theory",
    "Hadoop Distributed File System (HDFS) Nodes",
    "MapReduce Programmatic Paradigm & Math Logic",
    "Write Map, Shuffle, Sort, Reduce Functions",
    "YARN Distributed Compute Resource Coordinator",
    "Apache Hive Data Warehouses & HiveQL Tables",
    "Apache Pig Scripts & Latent Flow Computations",
    "Apache HBase NoSQL Columns & Storage Layers",
    "Sqoop & Flume Data Ingress / Egress Pipes",
    "Hadoop Cluster Security, Kerberos Protocols"
  ],
  "Figma Collaborative Wireframing Mastery": [
    "Vector Interfaces & Figma Core Architecture",
    "Frames, Groups & Layer Organizing Layouts",
    "Designing with Constraints & Grid Systems",
    "Dynamic Component Designs & Variational Sets",
    "Auto Layout Foundations & Dynamic Padding",
    "Prototyping Transitions & Smart Animate Engine",
    "Building Collaborative Shared Design Systems",
    "Shared Library Publishing & Team Collaborations",
    "Developer Handoff Tools, Specs & Code Exports",
    "Figma Plugins & Accessibility Audit Frameworks"
  ],
  "Cognitive Heuristics & UX Research Methods": [
    "Human Cognition & Psychological Interaction Rules",
    "Jakob Nielsen’s 10 Usability Heuristic Audits",
    "Quantitative vs. Qualitative UX Research Models",
    "Structuring User Persona Profiles & Journeys",
    "Card Sorting & Information Architecture Labs",
    "Usability Testing Protocols & Task Sheets",
    "Heatmaps, Click-tracking & Funnel Analysis",
    "Reporting Audits & Formatting Actionable Tickets",
    "Ethical Conduct in UX Research & Consent",
    "Integrating UX Metrics with Product Analytics"
  ],
  "Accessibility and WCAG Standards for Web": [
    "Digital Inclusion Foundations & Legal Context",
    "WCAG 2.2 Principles: POUR (Perceivable, Operable, Understandable, Robust)",
    "Contrast Ratios & Visual Accessibility Rules",
    "Keyboard-Only Navigation & Visual Focus States",
    "Semantic HTML structures & Page Outlines",
    "ARIA Roles, Attributes & Live Region States",
    "Screen Reader Compatibility Tests (NVDA, VoiceOver)",
    "Form Accessibility, Errors & Explicit Labels",
    "Auditing Accessibility with Automated Tooling (Lighthouse, Axe)",
    "Enterprise Compliance, VPATs & Continuous Testing"
  ],
  "Interaction Design & CSS Motion Graphics": [
    "Microinteractions, Feedback Loops & Triggers",
    "Core Animation Principles (Timing, Easing, Squash)",
    "CSS Transitions, Property Targetings, Delay Rules",
    "CSS 2D & 3D Transform Matrices",
    "CSS Keyframes Animations & Infinite Loops",
    "Interactive SVG Vectors & Stroke Animations",
    "Performance Auditing, GPU Rendering Composites",
    "Reduced Motion Preference Media Queries",
    "Multi-State Interface Layout Transitions",
    "Debugging Animations with Browser Timelines"
  ],
  "Brand Identity Design Systems Workshop": [
    "Brand Core Definitions, Mission & Voice Scales",
    "Logo Geometry, Clear-zones & Scaling Logic",
    "Brand Color Schemes, Swatch Pools, CMYK/RGB",
    "Font Pairing Schemes & Dynamic Type Scales",
    "Brand Imagery, Illustration & Icon Guides",
    "Design Token Mapping, Variables & Configs",
    "Designing Reusable Component Libraries",
    "Standard Styling Code, CSS Variables Systems",
    "Brand Guideline Portals & Dynamic Documentations",
    "Brand Audit Governance, Version Changes"
  ],
  "Penetration Testing & Red Team Operations": [
    "Pentesting Methodology & Code of Ethics",
    "OSINT & Active Network Reconnaissance",
    "Port Scanning & Vulnerability Mapping",
    "Core Exploitation Techniques & Payloads",
    "Post-Exploitation Actions, Pivots & States",
    "Privilege Escalation on Linux & Windows Nodes",
    "Persistence Tactics, Backdoors & Roots",
    "Compiling Executive Red Team Reports",
    "Red Team Tactics vs. Pentesting Rules",
    "MITRE ATT&CK Framework Mapping"
  ],
  "Applied Cryptography and Private PKI Systems": [
    "Cryptographic Core Axioms & Shannon's Theory",
    "Symmetric Ciphers: AES, DES & Block Modes",
    "Asymmetric Algorithms: RSA, ECC Protocols",
    "Hash Functions: SHA-2, SHA-3, Collisions",
    "Digital Signatures & HMAC Authentication",
    "Certificate Authorities & Public Key Infra (PKI)",
    "TLS/SSL Handshakes & Key Agreements",
    "Secure Key Storage & Hardware Security Modules (HSM)",
    "Common Cryptography Flaps & Protocol Attacks",
    "Enterprise Private PKI Management & Audits"
  ],
  "Enterprise Firewalls & Network Isolation": [
    "Network Security Basics, TCP/IP Layer Controls",
    "Firewall Topologies & Packet Filtering Math",
    "Statefully Tracking Firewalls & Context Rules",
    "Rule Management, Ordering & Shadowing Audits",
    "Subnet Segmentations & Security Zones",
    "Demilitarized Zone (DMZ) Routing Pipelines",
    "Virtual Private Networks (VPN), IPSec & SSL",
    "Intrusion Detection & Prevention (IDS/IPS)",
    "Zero Trust Network Access (ZTNA) Architecture",
    "Monitoring Logs & Troubleshooting Firewalls"
  ],
  "Automated DevSecOps Pipeline Integrations": [
    "Shift-Left Security & DevSecOps Topologies",
    "Static Application Security Testing (SAST) Integrations",
    "Dynamic Application Security Testing (DAST) Runs",
    "Software Composition Analysis (SCA) & CVE Scans",
    "Container Image Security Scanning Pipelines",
    "Secrets Management inside DevSecOps Runners",
    "Compliance Audits, Policy-as-Code Engines",
    "Securing Pipeline Runners & Execution Tasks",
    "Vulnerability Management Portals (DefectDojo)",
    "Continuous Security Audits & Compliance"
  ],
  "Ethical Hacking Tools and Port Scans": [
    "Legal Frameworks, Penetration Scoping & Ethics",
    "Network Scanning Basics & Target Detections",
    "TCP/UDP Connection States & Port Flags",
    "Nmap Command Arguments & Engine Scripts",
    "Vulnerability Scanning Engines (Nessus, OpenVAS)",
    "Web Vulnerability Audits (ZAP, Burp Suite)",
    "Wireless Network Analysis & Air-crack Suites",
    "Social Engineering Frameworks & Email Phishing",
    "Documentation standards for Ethical Hackers",
    "Ethics Audits, Client Communications & Rules"
  ],
  "Securing APIs against OWASP Top 10 Risks": [
    "Modern API Topologies & Ingress Gateways",
    "Broken Object Level Authorization (BOLA/IDOR)",
    "Broken User Authentication & JWT Hacks",
    "Excessive Data Exposure & Payload Filters",
    "Rate Limiting, DOS Prevention & Ingress Controls",
    "Broken Function Level Authorizations (BFLA)",
    "Mass Assignment & Input Sanitization Policies",
    "Security Misconfigurations & CORS Guards",
    "SQL/NoSQL Injections & Parameterized Queries",
    "Insufficient Logging, Monitoring & Active Auditing"
  ]
};

// Generates 5 standard topics for a module
export const MODULE_TOPICS = [
  "Introduction",
  "Core Concepts",
  "Architecture/Components",
  "Best Practices",
  "Summary"
];

// Helper to get formal, academic masterclass analogies for different domains
export function getFormalAnalogyForDomain(domain: string, specificTitle: string): string {
  if (domain === "Python" || domain === "JavaScript") {
    return `Let us model the concept of **Variables and Memory Allocation** using the traditional paradigm of an archival catalog:
- **The Operational Challenge:** A busy archive receives hundreds of historical documents daily. If archivists simply pile documents onto tables, retrieving any specific record later becomes an intractable problem.
- **The Academic Solution:** The head archivist assigns a standardized index card containing a unique name (the **Variable Identifier**) pointing to a specific shelf coordinate (the **Memory Address**).
- **The Execution Flow:** When a document is needed, the system does not scan the entire building. It queries the index catalog, instantly identifies the bound label, and accesses the precise shelf. This is the exact mechanism behind computer variables and physical RAM registers. It represents a transition from chaotic storage to structured, deterministic reference pointers.`;
  } else if (domain === "React" || domain === "WebDesign" || domain === "UIUX") {
    return `Let us model **Modular UI and Component Composition** using the architectural paradigm of modular construction:
- **The Operational Challenge:** Constructing a massive skyscraper by pouring a single, contiguous block of concrete for the entire structure is catastrophic. Any minor structural crack requires demolishing the entire building.
- **The Academic Solution:** Engineers design the building using pre-fabricated, standardized structural components (the **Components**)—such as uniform steel columns, modular window units, and repetitive floor panels.
- **The Execution Flow:** Each modular unit is designed, tested, and polished in isolation. If a specific window seal fails or requires upgrade, the maintenance crew replaces that single localized module without compromising the building's structural integrity. This is the core thesis of modern web applications: we compose the interface from isolated, highly cohesive visual nodes (buttons, inputs, layouts) to achieve infinite scalability and maintainability.`;
  } else if (domain === "NodeExpress" || domain === "Security") {
    return `Let us model **API Gateways, Authentication, and Session Security** using the paradigm of a high-security research laboratory:
- **The Operational Challenge:** Allowing researchers, guests, and third-party vendors to wander freely through specialized chemical rooms leads to intellectual theft, chemical spills, and complete system compromise.
- **The Academic Solution:** The facility establishes a singular entry vestibule manned by a security officer (the **API Gateway / Router**) who enforces strict entry protocols (the **Authentication Middlewares**).
- **The Execution Flow:** To enter, individuals must present a cryptographic badge (the **JWT / Session Token**). The officer inspects the badge against a real-time registry (the **Authorization Policy**). Only upon validation is the researcher granted access to the specific resources requested. This structure decouples internal resource rooms from direct public contact, protecting the integrity of the core assets (the **Databases**).`;
  } else if (domain === "SQLDatabase") {
    return `Let us model **Relational Normalization and Schema Integrity** using the organizational paradigm of a national registrar's office:
- **The Operational Challenge:** If the registrar records a citizen's full name, address, parental history, and biometric details on every single transaction ledger (marriage certificates, land deeds, driving licenses), the registry suffers from extreme redundancy, storage waste, and data divergence.
- **The Academic Solution:** The registrar designs a normalized relational database schema with dedicated books: a 'Citizens Book' and a separate 'Transactions Book', mapped via a unique Identification Number (the **Primary and Foreign Key**).
- **The Execution Flow:** Instead of repeating descriptive text across books, the 'Transactions Book' simply records the Citizen's Identification Number. To compile a full report, the clerk executes a relational join. This design guarantees referential integrity, eliminates storage waste, and ensures that a single address update automatically propagates across all derived records.`;
  } else if (domain === "DevOps") {
    return `Let us model **Containerization and Orchestration** using the global shipping container revolution:
- **The Operational Challenge:** Prior to the 1950s, cargo was loaded loosely onto ships. Sacks of flour, crates of apples, and barrels of oil were mixed together. If a storm occurred, items leaked, crashed, spoiled, and required custom, manual handling at every port.
- **The Academic Solution:** The shipping industry standardized on the steel intermodal container (the **Docker Container**).
- **The Execution Flow:** A container provides a sealed, isolated environment with standardized external dimensions, regardless of whether it holds sensitive medical gear or raw iron. The ship's crane (the **Container Runtime**) and the terminal manager (the **Orchestration Layer / Kubernetes**) handle every container identically. This separation of concerns allows software packages to run with perfect environmental consistency across development laptops, testing environments, and production cloud clusters.`;
  } else if (domain === "AI") {
    return `Let us model **Machine Learning and Neural Optimization** using the academic training of a wine sommelier:
- **The Operational Challenge:** Writing a static computer program with thousands of rigid "if/else" rules to classify complex, subtle flavor compounds is impossible. Nature contains too many variables and micro-variations.
- **The Academic Solution:** Instead of hard-coding rules, we train an adaptive model (the **Neural Network**) using a supervised curriculum of labeled samples.
- **The Execution Flow:** We present the trainee with hundreds of verified wines, detailing their acidity, sugar, and tannin levels (the **Feature Vectors**). The trainee makes a prediction, compares it against the true label, and calculates their margin of error (the **Loss Function**). By systematically adjusting their internal sensory weights (via **Backpropagation and Gradient Descent**), the sommelier refines their pattern recognition capability, enabling them to classify unseen wines with mathematical precision.`;
  } else if (domain === "Business") {
    return `Let us model **Strategic Corporate Management and Capital Allocation** using the optimization paradigm of agricultural crop rotation:
- **The Operational Challenge:** A farmer with limited land, water, and seed capital cannot afford to plant expensive, high-risk exotic crops across their entire acreage. A single unseasonal frost or pest infestation would result in complete bankruptcy.
- **The Academic Solution:** The farmer conducts a thorough environmental assessment (the **SWOT / PESTEL analysis**) and divides the land into strategic sectors (the **Product/Service Portfolio**).
- **The Execution Flow:** Capital and resources are allocated proportionally: a robust, high-yield base crop ensures survival (the 'Cash Cow'), while a small, isolated experimental plot tests innovative new seed varieties (the 'Star'). This disciplined framework mitigates systemic risk, optimizes resource yields, and guarantees long-term sustainability.`;
  } else {
    return `Let us model this system concept using the timeless paradigm of classical cartography and navigation:
- **The Operational Challenge:** Navigating a ship across a vast, uncharted ocean without maps or consistent compass bearings results in inevitable drift, resource depletion, and shipwreck.
- **The Academic Solution:** The navigator implements a coordinate system, tracks planetary movements, and maintains a meticulous navigation log (the **System Logs & Architecture Map**).
- **The Execution Flow:** By breaking down the voyage into verified checkpoints, monitoring wind currents (the system inputs), and adjusting the rudder dynamically (the processing logic), the crew maintains a steady course to their destination. This systematic approach forms the bedrock of all advanced engineering disciplines: we map the terrain, establish predictable pathways, and continually audit our progress to ensure success.`;
  }
}

export function getUltraSimpleExplanation(domain: string, specificTitle: string, courseTitle: string): string {
  return `### 🎓 Professor's Masterclass Lecture: Foundational Principles

Welcome to this formal lecture on **${specificTitle}**, an essential module of the **${courseTitle}** curriculum. As your academic mentor, my goal is to guide you to absolute conceptual and practical mastery. We will dissect this subject from its primary axioms, ensuring you build a robust intellectual foundation that supports advanced, real-world execution.

---

#### I. The Core Theoretical Model
To truly master **${specificTitle}**, we must strip away superficial complexity and examine how this concept operates at a foundational level. At its core, this topic addresses a fundamental challenge: how to organize, govern, and protect resources to prevent systemic inefficiency and chaos.

Let us analyze this concept through a formal academic analogy:
${getFormalAnalogyForDomain(domain, specificTitle)}

---

#### II. Systematic Operational Breakdown
To implement this concept successfully in production, we break down its execution into three distinct, deterministic phases:
1. **The Ingestion Phase (Input):** We define strict boundaries, schemas, and entry criteria for incoming data or directives to ensure complete system predictability.
2. **The Processing Phase (Deterministic Logic):** We apply formalized operational rules and algorithms, insulated by robust error-handling boundaries, to transform these inputs without causing regression.
3. **The Materialization Phase (Output):** We output a highly optimized, verified, and secure result that integrates seamlessly with broader enterprise systems.

---

#### III. Strategic Importance in Enterprise Environments
As aspiring masters of this field, you must understand why superficial implementations are insufficient. In high-performance enterprise architectures:
- **Computational Efficiency:** Sub-optimal, messy logic increases resource consumption, resulting in high cloud hosting fees and hardware degradation. Clean, structured designs minimize latency and overhead.
- **Systemic Security & Auditing:** Just as an institution secures its physical treasury behind vaults and access logs, we enforce strict security boundaries to protect data integrity and system state.
- **Scale-Invariant Design:** Building decoupled, modular systems allows your architectures to scale seamlessly to handle millions of simultaneous global operations without service interruption.

---

#### IV. Analytical Practice & Self-Assessment
To reinforce your comprehension of these principles, consider this quick mental diagnostic:
*   *Scenario:* A high-traffic system expects a massive spike in requests. 
*   *Design Dilemma:* Do you eagerly initialize and allocate expensive system resources for every potential client in advance, or do you lazy-load and instantiate these objects on-demand only when requested?
*   *Theoretical Insight:* An expert designer utilizes **On-Demand Instantiation** (lazy loading) to conserve memory and preserve CPU bandwidth. This simple principle of resource conservation is the bedrock of advanced systems design.

---
`;
}

// Generates high-fidelity markdown content for a topic explaining it from the absolute basics
// Generates a highly realistic, customized production-grade blueprint code block or structural spreadsheet schema
function generateDetailedCodeSnippet(specificTitle: string, moduleTitle: string, courseTitle: string, lang: string): string {
  const cleanTitle = specificTitle.replace(/[^a-zA-Z0-9 ]/g, "");
  const varName = cleanTitle.toLowerCase().replace(/ /g, "_");
  const camelName = cleanTitle.replace(/(?:^\w|[A-Z]|\b\w)/g, (letter, index) => {
    return index === 0 ? letter.toLowerCase() : letter.toUpperCase();
  }).replace(/\s+/g, '');

  if (lang === "python") {
    return `\`\`\`python
# ==============================================================================
# Production-Grade Implementation: ${specificTitle}
# Syllabus Module: ${moduleTitle}
# Course Program: ${courseTitle}
# ==============================================================================

import logging
import time
from typing import Dict, Any, Optional

# Set up strict enterprise logging handlers
logging.basicConfig(level=logging.INFO, format='%(asctime)s [%(levelname)s] %(message)s')
logger = logging.getLogger(__name__)

class ${camelName}Service:
    """
    Manages operational boundary layers and state transitions for
    the '${specificTitle}' subsystem.
    """
    def __init__(self, config: Optional[Dict[str, Any]] = None) -> None:
        self.config = config or {}
        self.is_initialized = True
        self.execution_history = []
        logger.info(f"Initialized ${camelName}Service under ${moduleTitle} context.")

    def execute_operation(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        """
        Processes transaction inputs under strict validation and error guards.
        """
        if not self.is_initialized:
            raise RuntimeError("${specificTitle} subsystem is currently uninitialized or inactive.")

        # Step 1: Ingestion & Input Verification
        logger.info("Ingesting operational payload...")
        transaction_id = payload.get("transaction_id")
        if not transaction_id:
            logger.warning("Transaction ID is missing; generating dynamic fallback.")
            transaction_id = f"TX-{int(time.time())}"

        # Step 2: Processing Core Logic
        start_time = time.perf_counter()
        try:
            execution_state = {
                "transaction_id": transaction_id,
                "status": "PROCESSING",
                "timestamp": time.time(),
                "scope": "${moduleTitle}"
            }
            self.execution_history.append(execution_state)
            
            # Simulate processing execution latency
            time.sleep(0.05) 
            duration = time.perf_counter() - start_time
            
            # Step 3: Materialization of finalized output
            result = {
                "status": "SUCCESS",
                "message": f"Successfully processed '${specificTitle}' operations.",
                "execution_metrics": {
                    "duration_seconds": duration,
                    "records_modified": len(self.execution_history),
                    "subsystem_scope": "${moduleTitle}"
                },
                "data": payload.get("data", {})
            }
            logger.info(f"Successfully committed operation {transaction_id} in {duration:.4f}s.")
            return result

        except Exception as e:
            logger.error(f"Catastrophic failure in ${camelName}Service operational pipeline: {str(e)}")
            return {
                "status": "FAILURE",
                "error": str(e),
                "transaction_id": transaction_id
            }

# Instantiation & Demonstration Run
if __name__ == "__main__":
    service = ${camelName}Service(config={"environment": "production"})
    test_payload = {
        "transaction_id": "TX-99812",
        "data": {"key": "value", "context": "${specificTitle}"}
    }
    response = service.execute_operation(test_payload)
    print("Execution Pipeline Response:", response)
\`\`\``;
  }

  if (lang === "jsx" || lang === "tsx") {
    return `\`\`\`tsx
// ==============================================================================
// React Custom Architecture: ${specificTitle}
// Syllabus Module: ${moduleTitle}
// Course Program: ${courseTitle}
// ==============================================================================

import React, { useState, useEffect, useCallback, useMemo } from 'react';

interface SubsystemState {
  transactionId: string;
  status: 'IDLE' | 'PROCESSING' | 'SUCCESS' | 'ERROR';
  historyCount: number;
}

export const ${camelName}Controller: React.FC = () => {
  const [state, setState] = useState<SubsystemState>({
    transactionId: '',
    status: 'IDLE',
    historyCount: 0
  });
  const [logs, setLogs] = useState<string[]>([]);

  const config = useMemo(() => ({
    scope: '${moduleTitle}',
    endpoint: '/api/v1/${varName}',
    retryCount: 3
  }), []);

  const pushLog = useCallback((message: string) => {
    setLogs(prev => [\`[\${new Date().toLocaleTimeString()}] \${message}\`, ...prev.slice(0, 4)]);
  }, []);

  const triggerOperation = useCallback(async (dataPayload: any) => {
    setState(prev => ({ ...prev, status: 'PROCESSING', transactionId: \`TX-\${Math.floor(Math.random() * 10000)}\` }));
    pushLog(\`Initializing operation sequence for ${specificTitle}...\\n\`);

    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setState(prev => ({
        ...prev,
        status: 'SUCCESS',
        historyCount: prev.historyCount + 1
      }));
      pushLog(\`Successfully committed operations for '${specificTitle}'.\`);
    } catch (error: any) {
      setState(prev => ({ ...prev, status: 'ERROR' }));
      pushLog(\`Fatal operational exception: \${error.message}\`);
    }
  }, [pushLog]);

  return (
    <div className="p-6 border-2 border-slate-900 bg-[#FAF9F6] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">
        ${specificTitle} Controller Box
      </h3>
      <p className="text-xs text-slate-500 font-mono mt-1">
        Module Scope: {config.scope} • Mode: Interactive React Sandbox
      </p>

      <div className="mt-4 p-4 border border-dashed border-slate-300 bg-white">
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
          <div className="p-2 border">
            <span className="block text-slate-400">STATUS</span>
            <span className="font-bold text-indigo-700">{state.status}</span>
          </div>
          <div className="p-2 border">
            <span className="block text-slate-400">ACTIVE ID</span>
            <span className="font-bold">{state.transactionId || 'N/A'}</span>
          </div>
          <div className="p-2 border">
            <span className="block text-slate-400">RECORD COUNT</span>
            <span className="font-bold">{state.historyCount}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={() => triggerOperation({ action: 'SANDBOX_DEMO' })}
          className="bg-indigo-600 text-white border-2 border-slate-900 px-4 py-2 text-xs font-black uppercase cursor-pointer hover:bg-indigo-700 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          Execute ${camelName}
        </button>
      </div>

      <div className="mt-4">
        <span className="text-[10px] font-bold text-slate-400 font-mono">CONSOLE LOGS</span>
        <div className="p-2 bg-slate-900 text-emerald-400 font-mono text-[10px] rounded mt-1 space-y-1">
          {logs.length === 0 ? <li>System is standing by. Ready for execution.</li> : logs.map((log, i) => <li key={i}>{log}</li>)}
        </div>
      </div>
    </div>
  );
};
\`\`\``;
  }

  if (lang === "sql") {
    return `\`\`\`sql
-- ==============================================================================
-- Relational Database Architecture: ${specificTitle}
-- Syllabus Module: ${moduleTitle}
-- Course Program: ${courseTitle}
-- ==============================================================================

-- 1. Create an isolated namespace schema
CREATE SCHEMA IF NOT EXISTS ${varName}_schema;

-- 2. Define high-integrity parent data records table
CREATE TABLE ${varName}_schema.parent_records (
    record_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    record_title VARCHAR(255) NOT NULL,
    module_scope VARCHAR(100) DEFAULT '${moduleTitle}',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Define detail relational child transaction details table
CREATE TABLE ${varName}_schema.transaction_details (
    detail_id SERIAL PRIMARY KEY,
    record_id UUID NOT NULL REFERENCES ${varName}_schema.parent_records(record_id) ON DELETE CASCADE,
    transaction_code VARCHAR(50) UNIQUE NOT NULL,
    payload_metric JSONB,
    processing_duration NUMERIC(8,4) CHECK (processing_duration >= 0),
    status VARCHAR(20) DEFAULT 'INITIAL' CHECK (status IN ('INITIAL', 'PROCESSING', 'COMMITTED', 'FAILED')),
    last_modified TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Establish highly performant indices
CREATE INDEX idx_trans_record_id ON ${varName}_schema.transaction_details(record_id);
CREATE INDEX idx_trans_payload_gin ON ${varName}_schema.transaction_details USING GIN (payload_metric);

-- 5. Trigger updates automatically for timezone parameters
CREATE OR REPLACE FUNCTION ${varName}_schema.update_last_modified_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.last_modified = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_trans_timestamp
    BEFORE UPDATE ON ${varName}_schema.transaction_details
    FOR EACH ROW
    EXECUTE FUNCTION ${varName}_schema.update_last_modified_timestamp();
\`\`\``;
  }

  return `\`\`\`javascript
// ==============================================================================
// Architectural Framework Schema: ${specificTitle}
// Syllabus Module: ${moduleTitle}
// Course Program: ${courseTitle}
// ==============================================================================

/**
 * Enterprise Service Layer representing the operational mechanics
 * of the '${specificTitle}' system.
 */
class ${camelName}Pipeline {
  constructor(options = {}) {
    this.scope = "${moduleTitle}";
    this.program = "${courseTitle}";
    this.metrics = { processed: 0, exceptions: 0 };
    this.debug = options.debug || false;
  }

  async initialize() {
    if (this.debug) {
      console.log(\`[${camelName}Pipeline] Bootstrapping operational boundaries...\`);
    }
    return true;
  }

  async processTask(taskId, dataPayload = {}) {
    const startTime = Date.now();
    
    if (!taskId) {
      this.metrics.exceptions++;
      throw new Error("Validation Failed: Task Identifier must be defined.");
    }

    try {
      const resultState = {
        taskId,
        scope: this.scope,
        processedAt: new Date().toISOString(),
        payload: { ...dataPayload, refTopic: "${specificTitle}" }
      };

      this.metrics.processed++;
      const latency = Date.now() - startTime;

      return {
        status: "COMMITTED",
        latencyMs: latency,
        metadata: {
          subsystem: "${specificTitle}",
          module: this.scope,
          cumulativeCount: this.metrics.processed
        },
        payload: resultState
      };
    } catch (error) {
      this.metrics.exceptions++;
      console.error(\`[${camelName}Pipeline] Critical failure:\`, error);
      return {
        status: "TERMINATED",
        error: error.message,
        taskId
      };
    }
  }
}

// Instantiate and demonstrate operational pipeline flow
const pipeline = new ${camelName}Pipeline({ debug: true });
pipeline.initialize().then(() => {
  pipeline.processTask("TASK-4002", { inputVal: "Axiomatic Core Structure" })
    .then(response => console.log("Final Pipeline Execution Trace:", response));
});
\`\`\``;
}

// State-of-the-art textbook-level 1000+ words chapter generator
function generateTextbookLesson(
  courseTitle: string,
  moduleTitle: string,
  specificTitle: string,
  lessonIndex: number
): string {
  const titleLower = (courseTitle + " " + moduleTitle + " " + specificTitle).toLowerCase();
  let domain = "General";
  let lang = "javascript";
  if (titleLower.includes("python")) {
    domain = "Python";
    lang = "python";
  } else if (titleLower.includes("react")) {
    domain = "React";
    lang = "jsx";
  } else if (titleLower.includes("node") || titleLower.includes("express")) {
    domain = "NodeExpress";
    lang = "javascript";
  } else if (titleLower.includes("javascript") || titleLower.includes(" js") || titleLower.startsWith("js ")) {
    domain = "JavaScript";
    lang = "javascript";
  } else if (titleLower.includes("html") || titleLower.includes("css") || titleLower.includes("tailwind") || titleLower.includes("web design")) {
    domain = "WebDesign";
    lang = "html";
  } else if (titleLower.includes("database") || titleLower.includes("mongodb") || titleLower.includes("sql") || titleLower.includes("postgres") || titleLower.includes("drizzle") || titleLower.includes("mongoose")) {
    domain = "SQLDatabase";
    lang = "sql";
  } else if (titleLower.includes("security") || titleLower.includes("auth") || titleLower.includes("crypt") || titleLower.includes("owasp") || titleLower.includes("cyber")) {
    domain = "Security";
    lang = "javascript";
  } else if (titleLower.includes("devops") || titleLower.includes("docker") || titleLower.includes("kubernetes") || titleLower.includes("ci/cd") || titleLower.includes("deployment")) {
    domain = "DevOps";
    lang = "bash";
  } else if (titleLower.includes("ui") || titleLower.includes("ux") || titleLower.includes("design")) {
    domain = "UIUX";
    lang = "css";
  } else if (titleLower.includes("ai") || titleLower.includes("machine learning") || titleLower.includes("neural") || titleLower.includes("deep learning") || titleLower.includes("model")) {
    domain = "AI";
    lang = "python";
  } else if (titleLower.includes("diploma") || titleLower.includes("business") || titleLower.includes("management") || titleLower.includes("leadership") || titleLower.includes("finance") || titleLower.includes("strategy") || titleLower.includes("marketing") || titleLower.includes("operational")) {
    domain = "Business";
    lang = "text";
  }

  // Set up Domain Terms Dictionary for rich, specific content
  const domainDict: Record<string, { core: string; arch: string; best: string; mistake1: string; mistake2: string; checklist: string }> = {
    Python: {
      core: "dynamic memory reference tracking, standard namespace isolation rules, and reference counting-based automatic garbage collection",
      arch: "CPython runtime interpreter stacks, compiled bytecode mechanics, Abstract Syntax Trees (AST) modeling, and Global Interpreter Lock (GIL) execution guards",
      best: "adhering closely to PEP 8 syntactic requirements, organizing files with virtual environments, and avoiding mutable default arguments",
      mistake1: "Declaring mutable objects as default arguments in python methods, causing state leaks across multiple function executions.",
      mistake2: "Assuming multi-threading bypasses CPython's Global Interpreter Lock (GIL) for CPU-bound tasks, which halts background performance.",
      checklist: "Encapsulate clean python code classes, leverage list comprehensions, and monitor garbage collections."
    },
    React: {
      core: "the Virtual DOM reconciliation diffing algorithm, declarative rendering paradigms, and unidirectional state data-flows",
      arch: "Fiber architecture execution nodes, synthetic browser event delegation layers, component hooks registers, and context propagation paths",
      best: "limiting redundant re-renders with structural pure components, stabilizing hook dependencies, and encapsulating custom hooks",
      mistake1: "Omitting necessary values or callbacks in useEffect dependency arrays, producing stale closures and unpredictable state values.",
      mistake2: "Directly mutating React state properties rather than invoking scheduled setState triggers, which breaks the layout rendering flow.",
      checklist: "Separate presentation components, handle dynamic states safely, and memoize expensive calculations via useMemo."
    },
    NodeExpress: {
      core: "single-threaded event loop execution, non-blocking asynchronous event loops, and libuv multi-threaded background worker pools",
      arch: "composable middleware stacks, incoming requests validation routes, CORS policies preflight checks, and RESTful routing systems",
      best: "wrapping asynchronous handlers in global error wrappers, isolating server environments, and utilizing cluster modules",
      mistake1: "Running CPU-heavy synchronous blocking operations on the primary thread, preventing all secondary network connections.",
      mistake2: "Allowing raw uncaught route exceptions to leak stack trace details to API clients, creating security and privilege escalations.",
      checklist: "Enforce strict middleware chains, validate JSON payloads, and monitor event loop latency metrics."
    },
    JavaScript: {
      core: "lexical scoping closures, prototype-chain object models, and event loop microtask execution queues",
      arch: "the JIT-compiling V8 runtime registers, execution call stack frames, global namespaces, and ES module path trees",
      best: "scoping local variables with block-scoped constants, ensuring object properties are immutable, and standardizing error catches",
      mistake1: "Creating global memory leaks by leaving dangling timers or event listeners pointing to obsolete DOM nodes.",
      mistake2: "Failing to check for prototype pollution when parsing user-submitted raw nested objects directly into structural collections.",
      checklist: "Understand closure scope rules, asynchronous microtask priority order, and standard module import maps."
    },
    WebDesign: {
      core: "semantic HTML5 layout tag trees, CSS selector cascade priorities, browser box-model dimension equations, and responsive viewport variables",
      arch: "layout reflow and render paint lifecycles, flexbox alignment axes, CSS grid coordinate systems, and typography font scales",
      best: "guaranteeing high contrast ratios for text accessibility, incorporating clean media queries, and keeping stylesheet files highly structured",
      mistake1: "Hardcoding fixed pixel widths on major containers, causing layout components to spill off small mobile screen frames.",
      mistake2: "Neglecting standard keyboard accessibility states and outline focus classes, rendering layouts unusable for screen readers.",
      checklist: "Verify responsive breakpoints, maintain semantic tag hierarchies, and design scalable Tailwind theme colors."
    },
    SQLDatabase: {
      core: "ACID transactions guarantees, normal form normalization rules, database cost planner stats, and table relationship mapping",
      arch: "foreign key check constraints, index B-Tree search indexes, database connection pool size limits, and audit change logs",
      best: "indexing frequently searched filter columns, parameterized queries to halt SQL injection, and executing schema migration plans",
      mistake1: "Running N+1 query patterns in backend loops rather than writing a single efficient SQL query incorporating JOIN filters.",
      mistake2: "Allowing database table normal forms to become overly de-nominated, causing heavy data anomalies and duplicate records.",
      checklist: "Map foreign keys cleanly, inspect queries execution plans, and maintain robust backup transaction histories."
    },
    Security: {
      core: "role-based access controls, cryptographic password hashing salts, JWT signature authentications, and secure cookies",
      arch: "SSL/TLS cryptographic handshakes, cross-origin content policies, secure proxy gateways, and OWASP top 10 secure coding guides",
      best: "sanitizing all incoming inputs, serving authorization tokens over HttpOnly cookies, and applying strict zero-trust parameters",
      mistake1: "Storing plaintext database passwords or API private keys within code repository files instead of using process environment inputs.",
      mistake2: "Relying on client-side state parameters for security access clearances rather than running strict validation checks on the server.",
      checklist: "Encrypt user credentials with strong hashes, enforce CORS header specifications, and audit authentication tokens."
    },
    DevOps: {
      core: "intermodal system container namespaces, automated CI/CD pipeline triggers, declarative infrastructure states, and load balancers",
      arch: "Docker daemon isolation runtimes, Kubernetes ingress routers, automatic server health-checks, and aggregated monitoring logs",
      best: "writing multi-stage small Docker files, pinning precise dependency lock versions, and automating rollback triggers on failure",
      mistake1: "Running containerized software as the system root user, allowing attackers to escape namespaces and hijack the host.",
      mistake2: "Configuring pipeline builders without automated unit tests, leading to unstable software slipping straight to production targets.",
      checklist: "Compose optimized multi-stage Dockerfiles, design pipeline failure alarms, and manage environment variables securely."
    },
    UIUX: {
      core: "user-centric cognitive design heuristics, visual hierarchy scales, wireframe design testing, and interface consistency models",
      arch: "usability feedback loop metrics, micro-motion interaction feedback, standard design system typography, and layout spacing",
      best: "prioritizing natural scanning and reading layouts, enlarging mobile touch interaction targets, and isolating action elements",
      mistake1: "Overwhelming users with complex nested navigation panels and wordy instructions, leading to high bounce metrics.",
      mistake2: "Prioritizing heavy visual animations and large image assets over real-time rendering speeds on low-bandwidth devices.",
      checklist: "Draft clear visual path guidelines, test touch targets on small mobile viewports, and maintain negative space margins."
    },
    AI: {
      core: "supervised cost minimization loops, gradient descent algorithms, matrix transformation algebra, and validation dataset partitions",
      arch: "neural network backpropagation processes, statistical loss functions, model optimization hyperparameters, and inference APIs",
      best: "auditing model performance on clean unseen test files, engineering robust features, and tracking active feature drift metrics",
      mistake1: "Overfitting machine learning models on highly limited datasets, making parameters useless when handling real-world operations.",
      mistake2: "Feeding raw dirty strings with missing fields into regression layers, triggering the Garbage-In-Garbage-Out trap.",
      checklist: "Preprocess datasets with clean normalization curves, validate training curves, and monitor deployed API performance."
    },
    Business: {
      core: "sustainable competitive brand advantages, the STP framework (Segmentation, Target, Positioning), and strategic SWOT evaluation matrixes",
      arch: "operational value chains, critical path schedule dependency tracks, financial Net Present Value (NPV) plans, and capital budgets",
      best: "balancing customer acquisition cost with lifetime yields, maintaining healthy asset liquidity, and executing PESTEL reviews",
      mistake1: "Scaling product marketing budgets before verifying unit economics, leading to high capital burn rates and solvency risk.",
      mistake2: "Failing to tie daily operational tasks with high-level corporate roadmap metrics, causing team misalignments.",
      checklist: "Calculate customer acquisition metrics, plan corporate capital budgets, and verify operational critical paths."
    },
    General: {
      core: "modular separation of concerns, deterministic execution pipelines, isolated state configurations, and decoupled interfaces",
      arch: "input data ingestion parsers, algorithmic transformation loops, output serialization pipelines, and global error boundaries",
      best: "writing self-documenting code methods, minimizing memory allocations, and creating secure, isolated exception bounds",
      mistake1: "Creating massive monolithic scripts using global variables, producing fragile systems that are impossible to test.",
      mistake2: "Failing to implement error boundaries and validation checks, causing the system to crash hard when given malformed input.",
      checklist: "Enforce strict modular abstraction borders, validate all boundaries inputs, and handle execution exceptions safely."
    }
  };

  const domainData = domainDict[domain] || domainDict.General;
  const codeSnippet = generateDetailedCodeSnippet(specificTitle, moduleTitle, courseTitle, lang);

  const notesMarkdown = `
## I. Theoretical Foundations of ${specificTitle}

Within the academic framework of the **${courseTitle}** curriculum, the study of **${specificTitle}** represents a fundamental milestone. It is positioned at the intersection of structural design and runtime optimization within the **${moduleTitle}** module. To truly understand this concept, we must first recognize that modern systems are not merely sequences of instructions; they are dynamic ecosystems where state, memory, and computing resources must be continuously governed. By studying **${specificTitle}**, scholars and engineers transition from naive, unoptimized implementations to deterministic, industrial-grade architecture.

At its theoretical core, **${specificTitle}** addresses the critical challenge of managing ${domain === "Business" ? "organizational resources, strategic alignment, and operational constraints" : "execution states, memory allocations, and asynchronous pipelines"}. In the context of **${moduleTitle}**, this requires a deep understanding of ${domainData.core}. Without these foundational pillars, systems suffer from severe latency spikes, unstable race conditions, or unmanageable operational friction.

Furthermore, a deep investigation of **${specificTitle}** reveals its high synergy with other parts of the **${courseTitle}** syllabus. By establishing a rigorous mathematical or logical boundary around these components, we prevent the "happy-path" fallacy—the dangerous assumption that external systems, networks, or partners will always respond instantly and without error. Instead, we model our architectures as resilient state-machines, preparing our processes to scale gracefully to support thousands of parallel actions while maintaining flawless data and structural integrity.

---

## II. Conceptual Modeling & Analogies for ${specificTitle}

To demystify the abstract mechanics of **${specificTitle}**, let us analyze its behavior through a sophisticated and traditional academic analogy. 

${
  domain === "Python" ? "Imagine a highly coordinated archive registrar. Instead of letting files accumulate in random piles across the office (which wastes search time and space), the registrar assigns a unique serial index card pointing to a specific physical shelf coordinate. This catalog makes finding records incredibly fast and eliminates clutter." :
  domain === "React" ? "Imagine a modern modular construction process. Instead of pouring a single, giant, contiguous block of concrete for the entire building—where any minor crack requires complete demolition—engineers assemble the structure using pre-fabricated, standardized structural components that can be individually repaired or replaced." :
  domain === "NodeExpress" ? "Imagine a high-security checkpoint system. Every passenger must pass through a strict sequence of specialized security gates. One officer checks the ticket, another scans the baggage, and a third stamps the passport. If any check fails, the passenger is intercepted on the spot, protecting the flight." :
  domain === "JavaScript" ? "Imagine a busy restaurant kitchen dispatch center. The head chef sits at a main counter, coordinating orders waiting in the pantry. Instead of allowing all cooks to run to the stove simultaneously, the chef maintains a strict queue, calling each cook one-by-one as space becomes available." :
  domain === "WebDesign" ? "Imagine an architectural blueprint for a premium museum. The structural framing and walls establish the physical space and routes, while the paint, typography, and light fixtures control the human atmosphere and accessibility, ensuring a beautiful, balanced, and functional journey." :
  domain === "SQLDatabase" ? "Imagine a national record registrar's office. To prevent redundant entries, the registrar separates citizens' details from their transactions. Instead of copying a citizen's full biographic file onto every deed or license, they record a unique ID number, linking the registries together." :
  domain === "Security" ? "Imagine a secure bank vault system. To access secure safe-deposit boxes, customers must show physical ID to receive an electronic, cryptographically signed key card. This card grants direct access only to their assigned box while blocking access to other secure treasuries." :
  domain === "DevOps" ? "Imagine the global shipping container revolution. Sacks of flour, crates of apples, and barrels of oil are no longer thrown loosely into a ship's hold. Instead, they are packed into standardized steel intermodal containers, allowing identical cranes and trucks to transport them seamlessly anywhere." :
  domain === "UIUX" ? "Imagine designing a luxury automobile dashboard. The physical dial placement, color contrast, and texture represent the visual interface, while the natural ease of shifting gears, reaching the brake pedal, and feeling safe represent the overall user experience." :
  domain === "AI" ? "Imagine the rigorous training of a professional coffee sommelier. Instead of learning thousands of rigid, hand-written rules for bean classification, the trainee is presented with hundreds of labeled historical coffee samples to refine their pattern recognition." :
  domain === "Business" ? "Imagine the strategic coordination of agricultural crop rotation. A disciplined farmer divides their land into strategic sectors, balancing a low-risk, high-yield base crop that ensures survival against a small, experimental plot testing innovative new seeds." :
  "Imagine a master builder constructing a grand brick archway. Each stone is carefully shaped, numbered, and locked into position. The individual stone is helpless on its own, but when combined within a modular arch, they support immense operational loads without collapsing."
}

Analyzing this analogy deconstructs the inner workings of **${specificTitle}** with perfect clarity. The raw inputs represent the ${domain === "Business" ? "strategic resources or capital reserves" : "incoming payloads or initial state parameters"}. The processing engine acts as the ${domain === "Business" ? "portfolio manager or executive decision-maker" : "runtime compiler, rendering loop, or middleware chain"}, executing deterministic rules to transform these resources. Finally, the output represents the ${domain === "Business" ? "sustainable competitive advantage or market positioning" : "secure database state, rendered visual node, or optimized memory register"}. By separating these concerns, we ensure that any failure in one localized component does not compromise the entire ecosystem, maintaining complete operational stability.

---

## III. Low-Level Mechanics of ${specificTitle}

Beneath the high-level abstractions of **${specificTitle}**, a series of meticulous low-level operations occur at runtime to guarantee execution safety. Upon initiation within the **${moduleTitle}** environment, the system instantiates an isolated ${domain === "Business" ? "governance framework and allocation register" : "execution context and memory boundary"}. This step is crucial because it protects local states from global pollution and ensures that all subsequent transformations are completely predictable. The thread pool or allocation manager reserves the precise capacity required, mitigating the risk of memory leaks or resource exhaustion before any operational logic is even run.

During the active execution phase, the system operates on the input through a ${domain === "Business" ? "formal STP (Segmentation, Targeting, Positioning) and value-chain review" : "deterministic processing loop and asynchronous state-machine"}. In technical architectures, this involves ${domainData.arch}. This sequence is structured as a non-blocking, fail-fast mechanism; if any minor assertion is violated, the pipeline terminates immediately, returning a detailed error boundary trace rather than executing corrupted operations.

Finally, during the materialization and completion phase, the system commits the updated state to persistent storage or returns the finalized payload to the calling client. In **${courseTitle}**, this phase is audited via ${domain === "Business" ? "performance KPIs, financial balance audits, and feedback surveys" : "system telemetry logs, transaction completion receipts, and memory reclamation passes"}. By cleanly closing all open descriptors, database handles, or operational windows, we restore the runtime environment to its baseline state, leaving it fully optimized and primed for subsequent requests.

---

## IV. Practical Blueprint & Architectural Schema for ${specificTitle}

To bridge theory with direct practice, we examine a production-ready, fully commented architectural blueprint designed for high-concurrency environments. This code illustrates how a master of **${courseTitle}** translates the concepts of **${specificTitle}** into highly reliable and scalable processes. Note how each line is designed for maximum clarity, strict type assertions, and robust error trapping:

${codeSnippet}

This implementation demonstrates several key principles that are mandatory in professional development: first, the strict validation of all inputs at the boundary; second, the use of explicit try/catch blocks to trap and log exceptional states gracefully; and third, the clean return of standardized, immutable results. By incorporating this level of craftsmanship, your designs will withstand chaotic operational conditions without failing.

---

## V. Production Considerations & Mitigation Strategies for ${specificTitle}

When scaling **${specificTitle}** to handle enterprise-level volumes—whether that represents millions of microservice API calls or multi-million dollar corporate assets—performance tuning becomes paramount. A common mistake in **${moduleTitle}** is failing to plan for scaling bottlenecks. In high-traffic environments, we mitigate this by implementing ${
  domain === "Business" ? "strategic capital reserve buffers, strict SLA agreements, and diversified supply chains" :
  "connection pooling, distributed caching strategies, and memory optimization profiles"
}. This ensures that our systems can withstand massive spikes in volume without degradation or structural collapse.

Security and state mutation must also be aggressively protected. In the context of **${specificTitle}**, we must always enforce a zero-trust model. This means validating all credentials, sanitizing inputs to prevent injection attacks, and ensuring that any state changes are completely audit-logged. If a system failure does occur, our architectures should fail gracefully—meaning they return safe, user-friendly fallback results to the client while logging detailed cryptographic traces for developers to diagnose the issue in isolation.

Additionally, we must balance resource utilization with execution speed. By choosing modern, lightweight packages, and avoiding bloated dependencies, we keep our operational footprint small. This not only reduces hosting or production costs, but also improves runtime speed, making our applications incredibly fast and responsive for end-users, regardless of their device or location.

---

## VI. Critical Pitfalls & Common Anti-Patterns to Sidestep in ${specificTitle}

The first major pitfall in **${specificTitle}** is **The Naive Boundary Implementation**. ${domainData.mistake1} Beginners frequently write code or design strategies that assume everything will work perfectly under ideal conditions. This leads to spaghetti structures with no try-catch protections or fallback modes, resulting in catastrophic production failures the moment a network connection drops or a client submits malformed data. Always design your boundaries to expect, trap, and recover from failures.

The second critical anti-pattern is **Premature Optimization & Architectural Over-Engineering**. While performance is crucial, introducing complex multi-layered caching, unnecessary queues, or excessive abstraction folders before identifying actual bottleneck metrics makes the system incredibly difficult to read, maintain, and debug. A true master of **${courseTitle}** prioritizes simple, clean, and modular code first, adding performance enhancements only when supported by real-time profiling metrics.

The third common mistake is **State Pollution and Unchecked Mutability**. ${domainData.mistake2} When private variables, local scopes, or sensitive data are exposed to global manipulation, unexpected side-effects accumulate rapidly. This results in intermittent, hard-to-reproduce bugs where one user's action accidentally corrupts another's state. To sidestep this, always use strict immutable constants, local namespaces, and encapsulated state-managers to keep your execution pipelines safe and secure.

---

## VII. Self-Assessment & Synthesis Checklist for ${specificTitle}

To solidify your understanding of **${specificTitle}** within the **${moduleTitle}** syllabus, analyze this real-world diagnostic scenario: Imagine an enterprise system experiencing a 500% surge in concurrent traffic, causing database locks and resource exhaustion in this specific module. Based on the principles learned, would you immediately scale up your database hardware (vertical scaling), or would you introduce a decoupled queue and lazy-load resource instantiation to protect the system's operational threshold? Think about how resource conservation and boundary insulation play a role here.

Before moving to the next unit of **${courseTitle}**, verify that you can confidently demonstrate these high-priority competencies:
- **State Isolation**: ${domainData.checklist}
- **Error Resiliency**: You have structured comprehensive error-trapping pipelines that handle unexpected failures gracefully without crashing.
- **Domain Competence**: You can articulate how **${specificTitle}** directly impacts performance, security, and scalability metrics in production environments.
`;

  return `---
title: "${specificTitle}"
module: "${moduleTitle}"
course: "${courseTitle}"
---

# Lesson ${lessonIndex}: ${specificTitle}

${notesMarkdown}
`;
}

export function getTopicsForModule(moduleName: string): { topicA: string; topicB: string } {
  // Trim any prefix like "Module 1: " or "Chapter 1: "
  const cleanName = moduleName.replace(/^(module|chapter|part|unit)\s*\d+[:\-–—\s]*/i, "").trim();

  let topicA = "";
  let topicB = "";

  if (cleanName.includes(" vs. ")) {
    const parts = cleanName.split(" vs. ");
    topicA = parts[0].trim();
    topicB = parts[1].trim();
  } else if (cleanName.includes(" & ")) {
    const parts = cleanName.split(" & ");
    topicA = parts[0].trim();
    topicB = parts[1].trim();
  } else if (cleanName.includes(" and ")) {
    const parts = cleanName.split(" and ");
    topicA = parts[0].trim();
    topicB = parts[1].trim();
  } else if (cleanName.includes(" / ")) {
    const parts = cleanName.split(" / ");
    topicA = parts[0].trim();
    topicB = parts[1].trim();
  } else if (cleanName.includes(", ")) {
    const parts = cleanName.split(/,|\s+&\s+/);
    topicA = parts[0].trim();
    topicB = parts.slice(1).join(" & ").trim();
  } else {
    topicA = `Foundations of ${cleanName}`;
    topicB = `Working with ${cleanName}`;
  }

  return { topicA, topicB };
}

export function getCategoryPair(topic: string, courseTitle: string): number {
  const normTopic = topic.toLowerCase();
  const normCourse = courseTitle.toLowerCase();

  // 1. Design & Visualization
  if (
    normTopic.includes("ui") ||
    normTopic.includes("ux") ||
    normTopic.includes("design") ||
    normTopic.includes("wireframe") ||
    normTopic.includes("figma") ||
    normTopic.includes("canvas") ||
    normTopic.includes("graphic") ||
    normTopic.includes("visual") ||
    normTopic.includes("accessibility") ||
    normTopic.includes("wcag") ||
    normTopic.includes("layout") ||
    normTopic.includes("color") ||
    normTopic.includes("font") ||
    normTopic.includes("motion")
  ) {
    return 1;
  }

  // 8. Business & Management Strategy
  if (
    normCourse.includes("executive diploma") ||
    normCourse.includes("management") ||
    normCourse.includes("business") ||
    normCourse.includes("entrepreneurship") ||
    normCourse.includes("strategy") ||
    normCourse.includes("marketing") ||
    normCourse.includes("leadership") ||
    normCourse.includes("emotional intelligence") ||
    normTopic.includes("strategy") ||
    normTopic.includes("management") ||
    normTopic.includes("governance") ||
    normTopic.includes("human capital") ||
    normTopic.includes("operations") ||
    normTopic.includes("capital") ||
    normTopic.includes("finance") ||
    normTopic.includes("ethics")
  ) {
    return 8;
  }

  // 5. Security & Threat Mitigation
  if (
    normTopic.includes("security") ||
    normTopic.includes("cyber") ||
    normTopic.includes("auth") ||
    normTopic.includes("hack") ||
    normTopic.includes("owasp") ||
    normTopic.includes("threat") ||
    normTopic.includes("cryptography") ||
    normTopic.includes("firewall") ||
    normTopic.includes("encryption") ||
    normTopic.includes("vulnerability") ||
    normTopic.includes("pentest")
  ) {
    return 5;
  }

  // 4. Data Modeling & Storage
  if (
    normTopic.includes("database") ||
    normTopic.includes("sql") ||
    normTopic.includes("schema") ||
    normTopic.includes("postgres") ||
    normTopic.includes("nosql") ||
    normTopic.includes("cassandra") ||
    normTopic.includes("redis") ||
    normTopic.includes("mongo") ||
    normTopic.includes("query") ||
    normTopic.includes("data structure")
  ) {
    return 4;
  }

  // 9. Algorithms & Machine Learning
  if (
    normTopic.includes("algorithm") ||
    normTopic.includes("machine learning") ||
    normTopic.includes("ai") ||
    normTopic.includes("neural") ||
    normTopic.includes("model") ||
    normTopic.includes("deep learning") ||
    normTopic.includes("mllib") ||
    normTopic.includes("regression") ||
    normTopic.includes("bayes")
  ) {
    return 9;
  }

  // 7. Testing, Quality & Automation
  if (
    normTopic.includes("test") ||
    normTopic.includes("qa") ||
    normTopic.includes("debug") ||
    normTopic.includes("audit") ||
    normTopic.includes("pipeline") ||
    normTopic.includes("ci/cd")
  ) {
    return 7;
  }

  // 6. Architecture & Operations
  if (
    normTopic.includes("architecture") ||
    normTopic.includes("infrastructure") ||
    normTopic.includes("cloud") ||
    normTopic.includes("deployment") ||
    normTopic.includes("container") ||
    normTopic.includes("docker") ||
    normTopic.includes("kubernetes") ||
    normTopic.includes("scale") ||
    normTopic.includes("monitoring") ||
    normTopic.includes("cluster") ||
    normTopic.includes("server")
  ) {
    return 6;
  }

  // 2. Programming Syntax & Fundamentals
  if (
    normTopic.includes("syntax") ||
    normTopic.includes("variable") ||
    normTopic.includes("function") ||
    normTopic.includes("loop") ||
    normTopic.includes("class") ||
    normTopic.includes("object") ||
    normTopic.includes("module") ||
    normTopic.includes("type") ||
    normTopic.includes("operator") ||
    normTopic.includes("mechanic")
  ) {
    return 2;
  }

  // Default to 3. Core Concepts & Foundations
  return 3;
}

export function getSubtopicsForTopic(topic: string, categoryId: number): { subtopic1: string; subtopic2: string } {
  let subtopic1 = "";
  let subtopic2 = "";

  switch (categoryId) {
    case 1:
      subtopic1 = `Principles of ${topic}`;
      subtopic2 = `Applying ${topic}`;
      break;
    case 2:
      subtopic1 = `Syntax & Mechanics of ${topic}`;
      subtopic2 = `Building & Debugging with ${topic}`;
      break;
    case 3:
      subtopic1 = `Core Concepts & Terminology of ${topic}`;
      subtopic2 = `Practical Application of ${topic}`;
      break;
    case 4:
      subtopic1 = `Modeling & Structuring ${topic}`;
      subtopic2 = `Querying & Tuning ${topic}`;
      break;
    case 5:
      subtopic1 = `Threat Model & Core Principles of ${topic}`;
      subtopic2 = `Implementing & Auditing ${topic}`;
      break;
    case 6:
      subtopic1 = `Architecture & Setup of ${topic}`;
      subtopic2 = `Operating & Scaling ${topic}`;
      break;
    case 7:
      subtopic1 = `Strategy & Tooling for ${topic}`;
      subtopic2 = `Executing & Debugging ${topic}`;
      break;
    case 8:
      subtopic1 = `Frameworks & Theory of ${topic}`;
      subtopic2 = `Applying ${topic}`;
      break;
    case 9:
      subtopic1 = `Theory Behind ${topic}`;
      subtopic2 = `Implementing & Evaluating ${topic}`;
      break;
    default:
      subtopic1 = `Core Concepts & Terminology of ${topic}`;
      subtopic2 = `Practical Application of ${topic}`;
  }

  return { subtopic1, subtopic2 };
}

export function getSubSubtopicsForSubtopic(
  subtopic: string,
  isFirstSubtopic: boolean,
  categoryId: number,
  baseTopic: string
): { subSubtopic1: string; subSubtopic2: string } {
  // Deterministic seed based on subtopic title and baseTopic
  const seed = stringHash(subtopic + " " + baseTopic + " " + (isFirstSubtopic ? "first" : "second"));
  
  // Clean up the subtopic name to make it flow beautifully in sentences
  const cleanSub = subtopic.trim();

  // We'll define a robust mapping of templates for each category
  let templates1: string[] = [];
  let templates2: string[] = [];

  switch (categoryId) {
    case 1: // UI/UX & Web Design
      templates1 = [
        `Visual Hierarchy and Composition Principles for ${cleanSub}`,
        `User Cognitive Load and Spatial Alignment in ${cleanSub}`,
        `Design System Tokenization and Layout Scales for ${cleanSub}`,
        `Accessibility Architecture and Contrast Optimization of ${cleanSub}`,
        `Symmetric Balance and Modern Screen Grid Rules in ${cleanSub}`,
        `Interactive Ergonomics and Visual Affordance of ${cleanSub}`,
        `Visual Weight Distribution and Focal Point Mechanics in ${cleanSub}`,
        `Responsive Design Metaphors and Screen Real-Estate Rules of ${cleanSub}`
      ];
      templates2 = [
        `Responsive Fluid Breakpoints and Layout Execution of ${cleanSub}`,
        `High-Fidelity Interaction Prototyping and State Feedback for ${cleanSub}`,
        `Usability Calibration and Click-Path Validation of ${cleanSub}`,
        `Dynamic UI Component Assembly and Transition Styling in ${cleanSub}`,
        `Touch Target Sizing and Mobile Gesture Navigation for ${cleanSub}`,
        `Style Guide Package Compilation and Asset Delivery for ${cleanSub}`,
        `User Testing Lab Configurations and Observational Metrics for ${cleanSub}`,
        `Component Spec Handoff and CSS Token Extraction of ${cleanSub}`
      ];
      break;

    case 2: // Programming Languages & Syntax
      templates1 = [
        `Syntactic Foundations and Declarative Grammar of ${cleanSub}`,
        `Structural Semantics and Type Safety Rules in ${cleanSub}`,
        `Memory Allocation and Stack Register Rules of ${cleanSub}`,
        `Lexical Scoping and Variable Binding Protocols of ${cleanSub}`,
        `AST Parsing and Compiler Pass Optimization for ${cleanSub}`,
        `Type System Constraints and Algebraic Data Structures in ${cleanSub}`,
        `Reference Evaluation Lifecycles and Address Offsets of ${cleanSub}`,
        `Mathematical Operator Precedence and Logic Trees of ${cleanSub}`
      ];
      templates2 = [
        `Asynchronous Flow Scheduling and Heap Reference Resolution in ${cleanSub}`,
        `Runtime Exception Boundaries and Deterministic Panic Recovery for ${cleanSub}`,
        `Call Stack Trace Inspection and Profiling Diagnostics in ${cleanSub}`,
        `Thread Safety Patterns and Concurrent Memory Pools for ${cleanSub}`,
        `Boundary Condition Validations and Modular Code Isolation in ${cleanSub}`,
        `Algorithmic Complexity Calibration and Cache-Friendly Processing of ${cleanSub}`,
        `Memory Leak Diagnosis and Garbage Collection Tuning for ${cleanSub}`,
        `Unit Test Assertion Pipelines and Structural Mocking of ${cleanSub}`
      ];
      break;

    case 3: // General Software Engineering Concepts
      templates1 = [
        `Interface Segregation and High Cohesion Boundaries of ${cleanSub}`,
        `Structural Decoupling and Component Dependency Rules in ${cleanSub}`,
        `SOLID Architecture and Domain Modeling of ${cleanSub}`,
        `Behavioral Design Patterns and Messaging Interfaces for ${cleanSub}`,
        `Contract-Driven Design and API Specification Patterns of ${cleanSub}`,
        `Systemic Complexity Management and Layered Abstraction for ${cleanSub}`,
        `Architectural Boundaries and Software Concern Separation in ${cleanSub}`,
        `Service-Oriented Decoupling and Facade Design Protocols of ${cleanSub}`
      ];
      templates2 = [
        `Modular Code Assembly and Object Factory Orchestration for ${cleanSub}`,
        `State Persistence Syncs and Dynamic Proxy Handling of ${cleanSub}`,
        `Legacy Refactoring Boundaries and Integration Adapter Design in ${cleanSub}`,
        `Dependency Injector Lifecycles and Singleton Orchestration for ${cleanSub}`,
        `Defensive Programming Guards and Boundary Sanitization for ${cleanSub}`,
        `Event-Driven Observer Triggers and Reactive Message Dispatching of ${cleanSub}`,
        `Continuous Integration Hooks and Automated Build Packaging of ${cleanSub}`,
        `Automated Linting Gates and Strict Static Analysis Checks of ${cleanSub}`
      ];
      break;

    case 4: // Databases, SQL & Storage
      templates1 = [
        `Relational Schema Normalization and Referential Integrity for ${cleanSub}`,
        `Storage Page Layouts and Physical Row Alignment in ${cleanSub}`,
        `ACID Transaction Isolation Levels and Concurrency Limits of ${cleanSub}`,
        `Entity-Relationship Mapping and Table Attribute Constraints in ${cleanSub}`,
        `Distributed Hash Rings and Partition Key Allocation for ${cleanSub}`,
        `Analytical Schema Modeling and Star-Schema Dimensions of ${cleanSub}`,
        `Metadata Cataloging and Columnar Data Compression for ${cleanSub}`,
        `Concurrency Locking Tables and Read-Commited States in ${cleanSub}`
      ];
      templates2 = [
        `B-Tree Indexing Strategies and Query Execution Path Optimization for ${cleanSub}`,
        `Connection Pool Configuration and Transaction Locking Workflows in ${cleanSub}`,
        `Advanced Query Joining and EXPLAIN Plan Analysis for ${cleanSub}`,
        `Bulk Write Batching and WAL Flush Optimization of ${cleanSub}`,
        `Orphan Row Prevention and Cascading Triggers for ${cleanSub}`,
        `Cache Eviction Policies and Read-replica Synchronizations of ${cleanSub}`,
        `Index Rebuilding Mechanics and Storage Vacuuming Routines for ${cleanSub}`,
        `Ad-hoc Query Profiling and Row-Level Locking Audits of ${cleanSub}`
      ];
      break;

    case 5: // Security, Hacking & Authentication
      templates1 = [
        `Threat Vector Analysis and Attack Surface Profiling of ${cleanSub}`,
        `Cryptographic Integrity Proofs and Cipher Block Chaining for ${cleanSub}`,
        `Identity Access Federation and Claim-based Authorization of ${cleanSub}`,
        `Vulnerability Classification and OWASP Exploit Mechanics in ${cleanSub}`,
        `Network Ingress Attack Models and Protocol Flaws behind ${cleanSub}`,
        `Zero-Trust Boundary Modeling and Microsegmentation Rules for ${cleanSub}`,
        `Security Policy Matrices and Principle of Least Privilege in ${cleanSub}`,
        `Cryptographic Key Exchange and Asymmetric Handshakes of ${cleanSub}`
      ];
      templates2 = [
        `Password Salt and Cryptographic Key Derivation Workflows for ${cleanSub}`,
        `Secure Header Injectors and XSS Defense Guards for ${cleanSub}`,
        `JWT Payload Cryptographic Signing and Expiry Validation in ${cleanSub}`,
        `Direct Object Reference Checking and Auth Filter Interceptors of ${cleanSub}`,
        `Dynamic Penetration Testing and Automated Vulnerability Auditing of ${cleanSub}`,
        `Incident Response Logging and Real-Time Intrusion Alerts for ${cleanSub}`,
        `Access Log Auditing and Cryptographic Hash Tree Verifications in ${cleanSub}`,
        `Vulnerability Disclosure Protocols and Patch Deployment Pipelines for ${cleanSub}`
      ];
      break;

    case 6: // DevOps, Containerization & Infrastructure
      templates1 = [
        `Declarative Infrastructure Topology and State Tracking for ${cleanSub}`,
        `Layered Storage Architecture and Overlay File Systems in ${cleanSub}`,
        `Virtual Network Subnetting and Traffic Routing Policies of ${cleanSub}`,
        `Control Plane Architecture and Resource Scheduler Rules for ${cleanSub}`,
        `Immutable Artifact Versioning and Registries Storage of ${cleanSub}`,
        `Service Mesh Proxies and Mutual TLS Handshake Logic in ${cleanSub}`,
        `VPC Isolation Architecture and Multi-Tenant Bastion Setup of ${cleanSub}`,
        `Config Drift Detection and Versioned State Backends for ${cleanSub}`
      ];
      templates2 = [
        `Multi-Stage Container Compiling and Image Shrinking for ${cleanSub}`,
        `Continuous Pipeline Execution and Agent Orchestration of ${cleanSub}`,
        `Liveness Probe Configuration and Self-Healing Deployments for ${cleanSub}`,
        `Secure Secret Injector Mounts and Keyring Access Controls in ${cleanSub}`,
        `Horizontal Pod Autoscaling and Load Balancer Routing of ${cleanSub}`,
        `Dynamic Metric Monitoring and Log Aggregate Alerts for ${cleanSub}`,
        `Ephemeral Volumes Cleanup and Storage Driver Tuning of ${cleanSub}`,
        `Automated Blue-Green Switches and Canary Traffic Weighting for ${cleanSub}`
      ];
      break;

    case 7: // QA, Testing & Validation
      templates1 = [
        `Boundary Value Analysis and Test Matrix Coverage for ${cleanSub}`,
        `Mocking Interfaces and State Stub Isolations of ${cleanSub}`,
        `Regression Protection Strategies and Test Suite Outlining for ${cleanSub}`,
        `Integration Boundary Assertions and Contract Verification of ${cleanSub}`,
        `E2E Testing Simulation Paths and Browser Driver Logic behind ${cleanSub}`,
        `Equivalence Partitioning and Edge Case Identification in ${cleanSub}`,
        `Behavior-Driven Specifications and Gherkin Syntax Frameworks for ${cleanSub}`,
        `Test Coverage Math Metrics and Code Branch Tracing rules of ${cleanSub}`
      ];
      templates2 = [
        `Deterministic Test Suite Compiling and Fast Assert Executions for ${cleanSub}`,
        `Flaky Test Diagnosis and Intermittent Timing Resolution of ${cleanSub}`,
        `Code Coverage Reporting and Quality Gate Threshold Enforcement for ${cleanSub}`,
        `Dynamic Test Database Seeding and State Cleanup Routines in ${cleanSub}`,
        `Automated CI Pipeline Test Runners and XML Report Output of ${cleanSub}`,
        `Mock Server Routing and Network Latency Simulation for ${cleanSub}`,
        `Mutation Testing Frameworks and Fault Injection Testing of ${cleanSub}`,
        `Visual Regression Capture and Snapshot Assertions for ${cleanSub}`
      ];
      break;

    case 8: // Business, Strategy & Management
      templates1 = [
        `Competitive Forces Analysis and SWOT Strategy Formulation for ${cleanSub}`,
        `Operational Capital Modeling and NPV Discounting Rules behind ${cleanSub}`,
        `Stakeholder Matrix Mapping and Organizational Governance of ${cleanSub}`,
        `Market Sizing Segmentation and User Persona Alignment for ${cleanSub}`,
        `Product Portfolio Optimization and Life Cycle Planning of ${cleanSub}`,
        `Corporate Risk Compliance and Operational Safeguard Matrices in ${cleanSub}`,
        `Organizational Value Chains and Core Competency Audits of ${cleanSub}`,
        `Strategic Growth Models and Product-Market Fit Formulas for ${cleanSub}`
      ];
      templates2 = [
        `Agile Roadmapping Velocity and Milestone Progress Tracking of ${cleanSub}`,
        `Customer Retention Feedback Loops and Churn Analytics for ${cleanSub}`,
        `Resource Allocation Calendars and KPI Metric Instrumentation for ${cleanSub}`,
        `Minimum Viable Product Scoping and Pilot Market Launches for ${cleanSub}`,
        `Operational Expense Forecasting and ROI Calibration of ${cleanSub}`,
        `Change Management Communication and Organizational Integration of ${cleanSub}`,
        `Cross-Functional Alignment Workshops and OKR Progress Scans for ${cleanSub}`,
        `Post-Mortem Strategy Assessments and Iterative Operational Adjustments of ${cleanSub}`
      ];
      break;

    case 9: // Math, ML, AI & Algorithms
      templates1 = [
        `Matrix Transformations and Linear Vector Projections in ${cleanSub}`,
        `Gradient Descent Calculus and Cost Function Optimization of ${cleanSub}`,
        `Probability Distribution Matrices and Statistical Estimation for ${cleanSub}`,
        `Computational Graphs and Backpropagation Equations behind ${cleanSub}`,
        `Sparse Vector Embeddings and Dense Semantic Distances of ${cleanSub}`,
        `Loss Function Mathematics and Convergence Limits in ${cleanSub}`,
        `Eigenvalues, Eigenvectors and Spectral Decompositions of ${cleanSub}`,
        `Bayesian Inference Logic and Conditional Density Formulas for ${cleanSub}`
      ];
      templates2 = [
        `Supervised Model Training Pipelines and Vector Parsing in ${cleanSub}`,
        `Precision-Recall Tuning and F1-Score Evaluations for ${cleanSub}`,
        `Data Feature Scaling and Homogeneous Value Normalization of ${cleanSub}`,
        `Cross-Validation K-Fold Partitions and Overfitting Mitigation for ${cleanSub}`,
        `Model Graph Serialization and High-Performance API Inference of ${cleanSub}`,
        `Hyperparameter Grid Search and Latency Profiling of ${cleanSub}`,
        `Confusion Matrix Computations and ROC Curve Plots for ${cleanSub}`,
        `Feature Selection Metrics and Dimensionality Reduction Runs of ${cleanSub}`
      ];
      break;

    default: // Fallback general
      templates1 = [
        `Foundational Taxonomy and Taxonomy Definitions of ${cleanSub}`,
        `Underlying Structural Paradigms and Mental Models behind ${cleanSub}`,
        `Boundary Isolation Rules and Core Structural Constraints of ${cleanSub}`,
        `Strategic Context Settings and Scoped Assumptions of ${cleanSub}`
      ];
      templates2 = [
        `Hands-on Pipeline Assemblies and Operational Execution of ${cleanSub}`,
        `Troubleshooting Operational Failures and Diagnostic Logs for ${cleanSub}`,
        `Verifying Execution Correctness and Output Quality Gates in ${cleanSub}`,
        `Performance Profile Tuning and Scale Calibration of ${cleanSub}`
      ];
      break;
  }

  // Fallback if empty arrays
  if (templates1.length === 0) {
    templates1 = [`Foundational principles and concepts of ${cleanSub}`];
  }
  if (templates2.length === 0) {
    templates2 = [`Practical implementation and operational workflows for ${cleanSub}`];
  }

  // Select templates deterministically based on seed
  const idx1 = seed % templates1.length;
  const idx2 = (seed + 1) % templates2.length;

  const subSubtopic1 = templates1[idx1];
  const subSubtopic2 = templates2[idx2];

  return { subSubtopic1, subSubtopic2 };
}

export function generateProfessorLesson(
  courseTitle: string,
  moduleTitle: string,
  baseTopic: string,
  subtopic: string,
  subSubtopic1: string,
  subSubtopic2: string,
  lessonIndex: number,
  categoryId: number
): string {
  let introduction = "";
  let section1 = "";
  let section2 = "";
  let codeSnippet = "";
  let pitfalls = "";
  let reviewChecklist = "";

  switch (categoryId) {
    case 1: // UI/UX & Web Design
      introduction = `In the realm of design and front-end architecture, **${subtopic}** plays an essential role. Rather than just making interfaces look attractive, we study this concept to understand visual hierarchy, user cognitive load, and human-computer interaction (HCI). By centering our structural choices around the core principles of **${baseTopic}**, we ensure that our digital products are highly intuitive, accessible, and enjoyable for users of all abilities. As designers and frontend developers, we must treat layout and user flows as structural blueprints that directly affect user behavior and task completion rates.`;
      section1 = `To master the fundamentals of this domain, we must first address the theoretical core of **${subSubtopic1}**. This involves defining consistent spacing scales (using REM or pixel-grid systems), specifying responsive fluid layouts (like CSS Flexbox and Grid structures), and choosing appropriate typographic pairings that maintain high contrast. By laying down clear visual boundaries and consistent design tokens at the beginning of our workflow, we ensure that the entire visual interface remains cohesive as it scales across mobile, tablet, and desktop viewports. We also dive deep into the emotional resonance of colors, font tracking, and typographic rhythm to establish a solid hierarchy that guides a student's reading flow naturally.`;
      section2 = `Moving from theory to practice, we examine **${subSubtopic2}**. Here, we perform interactive design tests, run contrast-ratio checks (conforming to WCAG AA and AAA guidelines), and build prototyping feedback loops to validate our assumptions. We study real-world user interactions to refine responsive margins, button hit-targets (ensuring a minimum size of 44x44 pixels for touch screens), and transition states. This iterative methodology helps us bridge the gap between static design layouts and dynamic, stateful user experiences. We gather usability data to make micro-adjustments, ensuring that interactive controls respond with immediate, satisfying, and accessible feedback.`;
      codeSnippet = `/* UI Component Layout Example */
.card-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  padding: 2rem;
  background-color: var(--color-bg-paper);
  border: 2px solid var(--color-border-primary);
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.card-container:hover {
  transform: translateY(-4px);
}`;
      pitfalls = `*   **Ignoring Spacing Consistency**: Relying on arbitrary, ad-hoc margins and paddings instead of adhering to a strict 4px or 8px grid scale. This makes layouts look disorganized and inconsistent.
*   **Insufficient Contrast & Legibility**: Choosing decorative, thin typefaces or low-contrast colors (like light grey text on a white background) that violate accessibility standards and make reading difficult.
*   **Excessive Visual Noise**: Adding unrequested decorative borders, unnecessary animations, or cluttered elements that distract from the primary user tasks and increase cognitive friction.`;
      reviewChecklist = `*   **Maintain Responsive Fluidity**: Ensure the layout scales gracefully from narrow screens to wide monitors.
*   **Prioritize Hierarchy**: Guide the user's eye naturally from dominant headings to supporting elements using clear size, weight, and color differences.
*   **Validate Accessibility**: Keep text readable and make interactive targets easy to select for all users.`;
      break;

    case 2: // Programming Languages & Syntax
      introduction = `Understanding **${subtopic}** is a major milestone for any developer. Within the broader context of **${baseTopic}**, this concept defines how instructions are parsed, compiled, or executed by the runtime machine. When we write code, we must look beyond basic syntax rules and analyze how our statements affect memory stacks, execution threads, and abstract syntax trees (ASTs) so that we can build robust, highly efficient software. Writing code is not merely typing instructions; it is orchestrating computational hardware to solve complex, real-world equations deterministically.`;
      section1 = `Our initial focus centers on **${subSubtopic1}**. This requires a clear mental model of how variables are initialized, how execution scopes are managed, and how memory limits are respected. We learn to declare clear types, structure scope blocks tightly to prevent variable leakage, and write clean, expressive statements that compiler/interpreter engines can optimize effectively. Proper structure at this phase prevents standard syntax confusion and establishes a safe sandbox for our logic. We examine how low-level register storage, garbage collection flags, and binary compilation paths operate behind the scenes to affect execution speed.`;
      section2 = `Next, we transition to **${subSubtopic2}**. This means writing working, hands-on code blocks, understanding execution pathways, and building standard error boundaries (like try-catch exceptions or result wrappers). We examine the stack vs heap memory management, investigate closures or reference-passing behaviors, and learn to write modular functions with clean input parameters and deterministic output values. Understanding these mechanics makes debugging logical errors much faster, allowing us to proactively guard against memory issues, stack overflows, and buffer underruns.`;
      codeSnippet = `// Dynamic Syntax & Scope Example
function processItem(rawInput) {
  if (!rawInput || typeof rawInput !== 'object') {
    throw new TypeError("Input must be a valid, non-null object");
  }
  
  // Scoped execution logic
  try {
    const processedValue = Object.freeze({ ...rawInput, processedAt: Date.now() });
    return { success: true, data: processedValue };
  } catch (error) {
    console.error("Execution failed during transformation:", error.message);
    return { success: false, error: error.message };
  }
}`;
      pitfalls = `*   **Global State Contamination**: Allowing variables to leak outside their local scope, leading to unexpected side-effects and difficult-to-trace bugs.
*   **Silent Error Suppression**: Catching exceptions and doing nothing with them, which hides bugs and makes system diagnostics nearly impossible.
*   **Implicit Type Assumptions**: Relying on loose, dynamic type conversions without validating boundary inputs, leading to unexpected runtime type exceptions.`;
      reviewChecklist = `*   **Enforce Strict Scoping**: Declare variables using block-scoped constructs to minimize unintended side-effects.
*   **Implement Error Boundaries**: Always protect sensitive execution blocks with clear exception handling.
*   **Write Clean, Dry Code**: Avoid duplicating identical code sequences; instead, abstract them into testable functions.`;
      break;

    case 3: // General Software Engineering Concepts
      introduction = `In modern systems design, **${subtopic}** is a core structural pillar. When constructing complex systems with **${baseTopic}**, we cannot afford to write unstructured, highly coupled code. Instead, we must apply rigorous architectural principles like SOLID, decoupling, and high cohesion. This guarantees that as the codebase grows, it remains easily maintainable, easily testable, and highly resilient to changing business requirements. Great engineering is about managing complexity and making code understandable for teams of diverse skill levels.`;
      section1 = `We begin by analyzing **${subSubtopic1}**. This area covers the structural design guidelines, interface definitions, and architectural boundaries that isolate separate software concerns. We learn to define clear API contracts, establish modular barriers, and configure correct dependency directions. Setting these guidelines up-front prevents our software from degenerating into a chaotic 'spaghetti code' structure over time. We emphasize the Single Responsibility Principle and the Liskov Substitution Principle to guarantee clean component replacement.`;
      section2 = `Next, we explore **${subSubtopic2}**. This represents the real-world implementation of our architectural patterns. We construct clean classes or functional modules, integrate design patterns (such as Factory, Observer, or Strategy), and build stable interaction channels. By focusing on loose coupling and single responsibilities, we ensure that developers can modify individual modules without triggering unexpected cascading failures throughout the application. We walk through dependency injection frameworks and automated mocking suites to verify interface integrity under load.`;
      codeSnippet = `// Clean Architecture / Modular Structure Example
export interface DataService<T> {
  fetchById(id: string): Promise<T>;
  save(item: T): Promise<void>;
}

export class UserManager {
  constructor(private service: DataService<{ id: string; name: string }>) {}

  async activateUser(userId: string): Promise<void> {
    const user = await this.service.fetchById(userId);
    console.log(\`Activating user: \${user.name}\`);
    await this.service.save({ ...user, active: true });
  }
}`;
      pitfalls = `*   **The Big Ball of Mud**: Coupling different modules tightly together, so that making a small edit in one file breaks unrelated features across the system.
*   **Premature Over-Engineering**: Creating a massive network of abstract classes, interfaces, and design patterns before any actual complexity warrants it.
*   **Leaky Abstractions**: Exposing internal module mechanics to consumer services, allowing internal changes to break external clients.`;
      reviewChecklist = `*   **Ensure Single Responsibility**: Design each module to do exactly one job and do it exceptionally well.
*   **Program to Interfaces**: Depend on stable abstractions rather than unstable, concrete implementations.
*   **Keep Code Readable**: Prioritize standard, human-readable variable and function names over clever, cryptic shortcuts.`;
      break;

    case 4: // Databases, SQL & Storage
      introduction = `Data integrity is the foundation of trustworthy applications, which is why **${subtopic}** is so critical. Within the context of **${baseTopic}**, we study how to design clean relational structures, write high-performance queries, and manage transactional safety. Our goal is to ensure that every read is blazingly fast and every write is completely safe, adhering to the fundamental rules of data consistency. In an enterprise system, a database is the ultimate source of truth, and its layout dictates the scalability limits of the entire application.`;
      section1 = `We start our curriculum with **${subSubtopic1}**. This covers database schema normalization, table relationships (one-to-one, one-to-many, many-to-many), and defining primary/foreign key constraints. We learn how to select correct column data types, set appropriate default rules, and design efficient tables that represent real-world entities accurately without redundant duplication. We study 1NF, 2NF, and 3NF forms to systematically strip out write anomalies and ensure schema purity.`;
      section2 = `We then move to **${subSubtopic2}**. This focuses on writing efficient queries and database commands. We learn to analyze query execution plans, configure proper indexes (such as B-Tree, Hash, or GIN indexes), and structure joint operations to avoid expensive full table scans. By learning to optimize database interactions, we keep database response times short even as the volume of records grows into the millions. We practice transaction control commands (COMMIT, ROLLBACK) and adjust isolation levels to balance locking latency with data safety.`;
      codeSnippet = `-- Structured Schema & Indexed Query Example
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  full_name VARCHAR(100) NOT NULL
);

-- Crucial index for fast joint lookups
CREATE INDEX idx_profiles_user_id ON user_profiles(user_id);`;
      pitfalls = `*   **The N+1 Query Antipattern**: Fetching parent rows individually, then running a separate query for each child row. This creates massive database round-trip overhead.
*   **Missing Foreign Key Indexes**: Forgetting to add indexes on foreign keys, which causes severe performance bottlenecks during relational joins.
*   **Over-Indexing Write-Heavy Tables**: Adding indexes on every single column, which drastically slows down standard insert and update statements.`;
      reviewChecklist = `*   **Enforce Referential Integrity**: Always use foreign key constraints to prevent orphan rows and data corruption.
*   **Use Prepared Statements**: Parameterize all queries to prevent SQL Injection vulnerability.
*   **Index Wisely**: Add indexes on columns that are frequently used in WHERE, JOIN, or ORDER BY clauses.`;
      break;

    case 5: // Security, Hacking & Authentication
      introduction = `In our modern connected world, security cannot be an afterthought. This is why **${subtopic}** is an absolute requirement for software professionals. By understanding how attackers think and applying the core principles of **${baseTopic}**, we can proactively defend our networks, shield sensitive database records, and protect our users' private identities from malicious exploits. Securing a system is an active, ongoing battle that requires deep understanding of both cryptographic principles and human psychology.`;
      section1 = `We begin with **${subSubtopic1}**. This covers threat modeling, identifying common system vulnerabilities (like the OWASP Top 10), and evaluating risk levels. We learn how malicious actors intercept unencrypted network payloads, hijack insecure cookies, or bypass poorly configured access boundaries. Understanding these risks is essential to building an effective defense. We examine real-world breach case studies to trace the progression of sophisticated exploits from initial entry points to full active-directory compromise.`;
      section2 = `We then implement our defenses in **${subSubtopic2}**. This involves configuring secure identity protocols, encrypting sensitive fields, and enforcing hardened access rules. We learn to use industry standards like bcrypt for password hashing, configure JSON Web Tokens (JWT) safely, and implement role-based access control (RBAC) or attribute-based access control (ABAC). Protecting your entry points guarantees your system remains a fortress, resisting automated brute-force scripts, injection payloads, and credential-stuffing attacks.`;
      codeSnippet = `// Secure Password Hashing Example
import bcrypt from "bcrypt";

export async function secureRegisterUser(password: string) {
  if (password.length < 12) {
    throw new Error("Password is too short and vulnerable to brute-force attacks");
  }
  
  const saltRounds = 12; // High-work factor to resist GPU cracks
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;
}`;
      pitfalls = `*   **Plaintext Credentials**: Storing passwords or API keys in plaintext inside configuration files or database tables, which guarantees instant compromise upon a data breach.
*   **Insecure Direct Object References (IDOR)**: Exposing database row IDs directly in URLs without verifying whether the active user has permission to access that record.
*   **Insecure Default Settings**: Leaving development configurations, debug routes, or default administrative credentials active in production deployments.`;
      reviewChecklist = `*   **Apply Zero Trust**: Never trust external inputs; validate every parameter and re-verify permissions on every request.
*   **Encrypt in Transit & Rest**: Always use HTTPS with secure TLS configurations, and encrypt sensitive tables in the database.
*   **Sanitize All User Inputs**: Protect against Cross-Site Scripting (XSS) and injection attacks by sanitizing all incoming data.`;
      break;

    case 6: // DevOps, Containerization & Infrastructure
      introduction = `A great application is only useful if it runs reliably in production, which is where **${subtopic}** comes in. In the context of **${baseTopic}**, we study how to build automated pipelines, manage containers, and orchestrate server resources. This ensures that our code deploys seamlessly, scales to handle traffic spikes, and remains highly available 24/7. DevOps is the bridge that unites software creation with physical hosting infrastructure, removing manual friction through automation.`;
      section1 = `We start by mapping out **${subSubtopic1}**. This teaches us how to define infrastructure using code, build lightweight container blueprints (such as Dockerfiles), and configure continuous integration (CI) pipelines. We learn to isolate build environments, manage dependencies cleanly, and create reproducible build steps that eliminate the classic 'it works on my machine' headache. We study container namespaces, cgroups, and storage overlay drivers to understand how virtualization isolates runtime services.`;
      section2 = `We then progress to **${subSubtopic2}**. This covers production hosting, service health monitoring, and scaling. We learn to configure load balancers, manage environment secrets securely outside the source code, and set up real-time telemetry logs. This allows our infrastructure to heal itself automatically and alerts us before users experience any latency. We design zero-downtime rolling deployment strategies, write canary release schedules, and build feedback alerts to guarantee smooth operations.`;
      codeSnippet = `# Containerized Production Dockerfile Example
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
EXPOSE 3000
CMD ["npm", "start"]`;
      pitfalls = `*   **Hardcoding Production Secrets**: Embedding database passwords or third-party API keys directly in code or Dockerfiles, making them visible to anyone with access to the repository.
*   **Unconstrained Resource Limits**: Failing to set memory and CPU limits on containers, allowing a single runaway process to crash the entire hosting node.
*   **Missing Health Probes**: Deploying updates without configuring checks to verify if the container is healthy, resulting in traffic routing to broken application instances.`;
      reviewChecklist = `*   **Keep Images Lightweight**: Use minimal base images (like Alpine) to reduce security vulnerabilities and decrease deployment build times.
*   **Configure Declaratively**: Store all infrastructure, pipeline, and container configurations in version-controlled configuration files.
*   **Separate Config from Code**: Read all environment-specific variables from the system environment rather than baking them into the build files.`;
      break;

    case 7: // QA, Testing & Validation
      introduction = `How do you know your application actually works? That is the core question answered by **${subtopic}**. Within the framework of **${baseTopic}**, we explore the testing pyramid, write reliable automated checks, and analyze code coverage. Incorporating robust testing patterns allows us to release new features with complete confidence, knowing our changes won't break existing functionality. High-quality testing acts as a safety harness for developers, enabling rapid changes without fear.`;
      section1 = `Our curriculum begins with **${subSubtopic1}**. This focuses on planning test coverage, structuring test suites, and defining edge cases. We learn how to isolate individual functions using mocks, spies, or stubs, write clean test assertions, and structure tests so they are easy for other developers to read and maintain. We study unit-testing patterns to check individual mathematical computations and state transformations in complete isolation from external databases.`;
      section2 = `We then move on to **${subSubtopic2}**. This involves running test suites, analyzing coverage metrics, and troubleshooting failures. We learn to write integration tests that verify database queries, end-to-end tests that simulate actual browser clicks, and resolve flaky, non-deterministic test suites that slow down deployment pipelines. We also learn how to configure test environments to seed clean mock datasets and tear down transient states after every suite run.`;
      codeSnippet = `// Dynamic Automated Test Example
import { expect, test, vi } from "vitest";

function calculateDiscount(price: number, discountPercent: number) {
  if (price < 0 || discountPercent < 0) throw new RangeError("Values cannot be negative");
  return price - (price * (discountPercent / 100));
}

test("should correctly compute standard discounts within bounds", () => {
  const result = calculateDiscount(100, 15);
  expect(result).toBe(85);
});

test("should reject negative prices and throw RangeError", () => {
  expect(() => calculateDiscount(-10, 5)).toThrow(RangeError);
});`;
      pitfalls = `*   **Testing Implementation Details**: Writing tests that assert on internal variable names or private methods instead of asserting on public behaviors, making future refactoring painful.
*   **Fragile or Flaky Tests**: Writing tests that rely on external API endpoints or specific system times, causing tests to fail randomly.
*   **Low Test Coverage Misconception**: Believing 100% test coverage means 0% bugs. High coverage is helpful, but validating realistic edge cases and input ranges is much more valuable.`;
      reviewChecklist = `*   **Isolate Test Cases**: Ensure every test case runs in complete isolation without relying on state modified by preceding tests.
*   **Write Deterministic Tests**: Eliminate random data or clock times in assertions; mock external time and API responses instead.
*   **Integrate into CI**: Run the test suite automatically on every pull request to catch regression bugs early.`;
      break;

    case 8: // Business, Strategy & Management
      introduction = `To drive meaningful organizational impact, **${subtopic}** is a core competency. In the strategic context of **${baseTopic}**, we study how to coordinate resources, build financial roadmaps, and align teams with core business KPIs. This enables professionals to translate creative ideas into sustainable, high-impact business operations that deliver long-term value to all stakeholders. Great managers are systems designers who align human incentives with tactical company goals.`;
      section1 = `We begin by outlining **${subSubtopic1}**. This covers industry standard frameworks (such as SWOT, PESTEL, and Porter's Five Forces), market opportunity sizing, and mapping out user personas. We learn how to identify strategic constraints, document clear business models, and outline project scopes to ensure projects launch with maximum clarity. We study capital allocation models and risk-management criteria to evaluate whether a new initiative is worth the opportunity cost.`;
      section2 = `We then dive into **${subSubtopic2}**. This focuses on executing plans and managing change. We analyze historical case studies, track project velocity, measure Net Present Value (NPV), and build customer feedback loops. This ensures that the organization remains agile and can quickly adapt its roadmap based on shifting market trends. We study organizational communication styles and change-management methodologies to help diverse teams navigate transitions without losing momentum.`;
      codeSnippet = `[Strategic Execution Framework: \${subtopic}]
1. OPPORTUNITY SCANNING: Assess the competitive landscape and document clear market gaps.
2. STAKEHOLDER ALIGNMENT: Identify key decision-makers and define core responsibilities.
3. RESOURCE BUDGETING: Model financial expenditures and project expected return on investment (ROI).
4. ITERATIVE ADJUSTMENT: Launch pilot programs and refine strategic execution based on real customer data.`;
      pitfalls = `*   **Analysis Paralysis**: Spending months drafting perfect, complex business models before launching a pilot program to validate your assumptions.
*   **Ignoring Key Stakeholders**: Designing operational procedures without consulting the front-line teams who will actually carry out the day-to-day work.
*   **Vanity Metric Obsession**: Focusing on surface-level statistics (like website visits or newsletter signups) instead of actionable metrics (like customer acquisition cost or retention).`;
      reviewChecklist = `*   **Define Clear KPIs**: Ensure every project has measurable, realistic targets that align directly with high-level business goals.
*   **Embrace Agile Iteration**: Keep business processes flexible so teams can adapt quickly to changes in customer demands.
*   **Validate Customer Demand**: Always build minimum viable products (MVPs) to test user interest before investing massive corporate budgets.`;
      break;

    case 9: // Math, ML, AI & Algorithms
      introduction = `Modern predictive engines are powered by mathematical elegance, which makes **${subtopic}** incredibly exciting. In our study of **${baseTopic}**, we explore the foundational math (like linear algebra, calculus, and probability matrices) that makes smart machines possible. Our goal is to demystify complex algorithms and understand how computers learn, make decisions, and recognize patterns in raw data. We transition from simple heuristic rule-sets to adaptive, optimization-based neural computations.`;
      section1 = `We start with **${subSubtopic1}**. This covers mathematical theory, matrix operations, and statistics. We learn to analyze multivariate formulas, model cost functions, and clean raw datasets. Structuring our mathematical inputs correctly is vital to ensuring that downstream training pipelines are stable and mathematically sound. We break down matrix multiplication, vector dot products, and derivative chain-rules to grasp how learning weights are adjusted during optimization.`;
      section2 = `We then move to **${subSubtopic2}**. This covers training, evaluating, and fine-tuning machine learning models. We write Python code using libraries like scikit-learn, PyTorch, or NumPy, compute model performance scores (such as Precision, Recall, and F1-Score), and configure optimization routines. This ensures our models generalize beautifully to new data, preventing over-indexing on training sets and maintaining high precision on raw, unseen test profiles.`;
      codeSnippet = `# Basic Machine Learning Evaluation Example
import numpy as np

def compute_model_metrics(y_true, y_pred):
  true_positive = np.sum((y_true == 1) & (y_pred == 1))
  false_positive = np.sum((y_true == 0) & (y_pred == 1))
  false_negative = np.sum((y_true == 1) & (y_pred == 0))
  
  precision = true_positive / (true_positive + false_positive) if (true_positive + false_positive) > 0 else 0
  recall = true_positive / (true_positive + false_negative) if (true_positive + false_negative) > 0 else 0
  f1_score = 2 * (precision * recall) / (precision + recall) if (precision + recall) > 0 else 0
  
  return {"precision": precision, "recall": recall, "f1_score": f1_score}`;
      pitfalls = `*   **Overfitting the Training Data**: Training a model too long on a small dataset, so it scores 100% on training data but fails completely on real-world test inputs.
*   **Data Leakage**: Accidentally mixing information from your test dataset into your training dataset, resulting in overly optimistic evaluation metrics.
*   **Ignoring Baseline Models**: Building a massive, complex neural network before verifying if a simple linear regression or decision tree solves the problem.`;
      reviewChecklist = `*   **Normalize Your Inputs**: Scale and clean data features before training to prevent individual columns from dominating your calculations.
*   **Cross-Validate Rigorously**: Always partition your data into distinct training, validation, and testing sets to guarantee genuine accuracy.
*   **Measure Business Impact**: Translate statistical gains into human terms (e.g., measuring how much time or money the model saves your end users).`;
      break;

    default: // Fallback general
      introduction = `Developing expertise in **${subtopic}** is critical within the broader study of **${baseTopic}**. Understanding these core principles enables professionals to design smarter workflows, build higher-quality products, and solve complex problems with confidence.`;
      section1 = `We begin by looking at **${subSubtopic1}**. This covers key terminology, primary definitions, and foundational constraints. Establishing these core guidelines ensures we have a stable foundation from which to launch our practical experiments.`;
      section2 = `We then explore **${subSubtopic2}**. This represents practical execution. We build real-world workflows, examine case studies, and apply our knowledge to everyday challenges. By practicing continuously, we learn to troubleshoot failures and refine our approach.`;
      codeSnippet = `// Implementation Walkthrough: \${subtopic}
// 1. Configure boundaries and settings
// 2. Execute process securely
// 3. Log results and verify correctness`;
      pitfalls = `*   **Rushing to Implementation**: Skipping the planning phase and writing code before clearly understanding user requirements and constraints.
*   **Ignoring Edge Cases**: Designing systems that work perfectly in normal scenarios but crash during unexpected spikes or input errors.
*   **Lack of Documentation**: Building complex workflows without leaving clear notes or comments, making it difficult for others to maintain your work.`;
      reviewChecklist = `*   **Plan First**: Always spend time analyzing the problem space and outlining your strategy before writing code.
*   **Validate Boundaries**: Check all inputs and secure your system's boundaries.
*   **Iterate Continuously**: Gather feedback, measure performance, and refine your implementation over time.`;
      break;
  }

  return `To understand **${subtopic}**, let's start with an academic overview:

${introduction}

### Deep-Dive Breakdown

#### I. ${subSubtopic1}
${section1}

#### II. ${subSubtopic2}
${section2}

---

### Hands-on Blueprint & Implementation Walkthrough
Here is a professional example illustrating the mechanics of **${subtopic}** in a production context:

\`\`\`${categoryId === 4 ? 'sql' : (categoryId === 6 ? 'docker' : (categoryId === 9 ? 'python' : 'javascript'))}
${codeSnippet}
\`\`\`

---

### Critical Pitfalls & Anti-Patterns to Avoid
${pitfalls}

---

### Student Study & Notes Checklist
${reviewChecklist}`;
}

export function generateTopicContent(
  courseTitle: string,
  moduleTitle: string,
  subtopicTitle: string,
  lessonIndex: number
): string {
  const { topicA, topicB } = getTopicsForModule(moduleTitle);
  const isA = lessonIndex <= 2;
  const baseTopic = isA ? topicA : topicB;
  const categoryId = getCategoryPair(baseTopic, courseTitle);
  const isFirstSubtopic = lessonIndex % 2 === 1;
  const { subSubtopic1, subSubtopic2 } = getSubSubtopicsForSubtopic(subtopicTitle, isFirstSubtopic, categoryId, baseTopic);

  return generateProfessorLesson(courseTitle, moduleTitle, baseTopic, subtopicTitle, subSubtopic1, subSubtopic2, lessonIndex, categoryId);
}

// Legacy, disabled implementation to maintain full contiguous compatibility without parsing errors
export function legacy_generateTopicContent_disabled(
  courseTitle: string,
  moduleTitle: string,
  topicTitle: string,
  lessonIndex: number
): string {
  const specificTitle = getSpecificTopicTitle(courseTitle, moduleTitle, topicTitle, 1, lessonIndex);
  
  // Detect domain for deep specific content personalization
  const titleLower = (courseTitle + " " + moduleTitle + " " + specificTitle).toLowerCase();
  let domain = "General";
  let lang = "javascript";
  if (titleLower.includes("python")) {
    domain = "Python";
    lang = "python";
  } else if (titleLower.includes("react")) {
    domain = "React";
    lang = "jsx";
  } else if (titleLower.includes("node") || titleLower.includes("express")) {
    domain = "NodeExpress";
    lang = "javascript";
  } else if (titleLower.includes("javascript") || titleLower.includes(" js") || titleLower.startsWith("js ")) {
    domain = "JavaScript";
    lang = "javascript";
  } else if (titleLower.includes("html") || titleLower.includes("css") || titleLower.includes("tailwind") || titleLower.includes("web design")) {
    domain = "WebDesign";
    lang = "html";
  } else if (titleLower.includes("database") || titleLower.includes("mongodb") || titleLower.includes("sql") || titleLower.includes("postgres") || titleLower.includes("drizzle") || titleLower.includes("mongoose")) {
    domain = "SQLDatabase";
    lang = "sql";
  } else if (titleLower.includes("security") || titleLower.includes("auth") || titleLower.includes("crypt") || titleLower.includes("owasp") || titleLower.includes("cyber")) {
    domain = "Security";
    lang = "javascript";
  } else if (titleLower.includes("devops") || titleLower.includes("docker") || titleLower.includes("kubernetes") || titleLower.includes("ci/cd") || titleLower.includes("deployment")) {
    domain = "DevOps";
    lang = "bash";
  } else if (titleLower.includes("ui") || titleLower.includes("ux") || titleLower.includes("design")) {
    domain = "UIUX";
    lang = "css";
  } else if (titleLower.includes("ai") || titleLower.includes("machine learning") || titleLower.includes("neural") || titleLower.includes("deep learning") || titleLower.includes("model")) {
    domain = "AI";
    lang = "python";
  } else if (titleLower.includes("diploma") || titleLower.includes("business") || titleLower.includes("management") || titleLower.includes("leadership") || titleLower.includes("finance") || titleLower.includes("strategy") || titleLower.includes("marketing") || titleLower.includes("operational")) {
    domain = "Business";
    lang = "text";
  }

  let basicAnalogy = "";
  let techExplanation = "";
  let codeSnippet = "";
  let mistakes = "";
  let summaryChecklist = "";

  if (domain === "Python") {
    if (titleLower.includes("numpy") || titleLower.includes("vector")) {
      basicAnalogy = `Think of NumPy like a high-speed assembly line sorting cargo in perfectly aligned, equal-sized containers. Instead of picking up each parcel one-by-one and analyzing it (which is how Python's standard lists operate), a massive overhead magnet lifts and operates on the entire row of containers simultaneously. This unified, instant operation is what we call vectorization.`;
      techExplanation = `NumPy (Numerical Python) achieves its blistering performance by using contiguous blocks of memory and wrapping compiled C routines. Standard Python lists are arrays of pointers to scattered objects, which incurs massive cache-miss overhead. NumPy's \`ndarray\` stores elements of a single data type (homogeneous) sequentially in memory, enabling vectorization. Vectorized operations bypass Python's slow loops by delegating execution to low-level SIMD (Single Instruction, Multiple Data) processor instructions, yielding speedups of 10x to 100x on large datasets.`;
      codeSnippet = `\`\`\`python
import numpy as np

# 1. Create homogeneous numpy arrays
study_hours = np.array([2.5, 4.0, 1.5, 5.5, 3.0])
grades = np.array([65.0, 78.0, 52.0, 92.0, 70.0])

# 2. Vectorized element-wise calculation (no slow loops!)
boosted_grades = grades * 1.05
print("Boosted Grades Matrix:", boosted_grades)

# 3. Computing statistical metrics instantly
mean_hours = np.mean(study_hours)
correlation = np.corrcoef(study_hours, grades)[0, 1]
print(f"Mean Hours: {mean_hours} | Correlation Factor: {correlation:.4f}")
\`\`\``;
      mistakes = `*   **Iterating over NumPy arrays with standard loops**: Writing \`for x in array:\` in NumPy defeats the entire purpose of vectorization. It brings back Python's dynamic type checking and slow bytecode dispatch. Always use vectorized functions like \`np.sum()\`, \`np.where()\`, or element-wise operators.
*   **Creating heterogeneous arrays**: Passing arrays with mixed types (e.g. numbers and strings) forces NumPy to use the generic 'object' dtype, which stores pointers and destroys CPU caching efficiency.`;
      summaryChecklist = `*   NumPy processes large datasets in contiguous memory segments rather than scattered pointer lists.
*   Vectorization pushes loops down to compiled, hardware-accelerated C-level routines.
*   Homogeneous data types are required within an \`ndarray\` to preserve vectorized performance.`;
    } else if (titleLower.includes("pandas") || titleLower.includes("dataframe")) {
      basicAnalogy = `Think of a Pandas DataFrame like an interactive Microsoft Excel workbook on steroids, managed entirely from your code. Instead of clicking and dragging formulas across columns, Pandas lets you filter millions of rows of data, compute summaries, and handle missing entries instantly with single, clean commands.`;
      techExplanation = `Pandas is built directly on top of NumPy, utilizing the same raw contiguous memory benefits while adding rich, labeled index dimensions. A \`DataFrame\` is a two-dimensional tabular structure composed of columns, where each column is a one-dimensional \`Series\`. Pandas aligns data automatically based on index labels, letting you combine tables easily even if some indices are missing or ordered differently. Under the hood, Pandas optimizes operations by delegating calculation matrices directly to NumPy arrays.`;
      codeSnippet = `\`\`\`python
import pandas as pd

# 1. Loading data into a labeled DataFrame
raw_data = {
    'Student': ['Alex', 'Clara', 'Nathan', 'Sophia'],
    'Hours': [3.5, 4.2, 1.8, 5.0],
    'Score': [75, 88, 55, 95]
}
df = pd.DataFrame(raw_data)

# 2. Dynamic filtering and column transformations
high_achievers = df[df['Score'] >= 80]
df['Performance_Ratio'] = df['Score'] / df['Hours']

print("High Achievers:\\n", high_achievers)
print("\\nTransformed DataFrame:\\n", df)
\`\`\``;
      mistakes = `*   **Using iterative loops to modify rows**: Using standard Python \`for idx, row in df.iterrows()\` to update cell values is extremely slow on large datasets. Always use vectorized vector methods, the \`.loc[]\` indexer, or the \`.apply()\` function.
*   **Chained Indexing Assignment**: Writing \`df[df['Score'] > 80]['Status'] = 'Pass'\` causes a "SettingWithCopyWarning" because Pandas cannot guarantee whether it's updating the original data or a temporary copy. Always use \`df.loc[df['Score'] > 80, 'Status'] = 'Pass'\`.`;
      summaryChecklist = `*   Pandas DataFrames are 2D structures containing columns of labeled \`Series\` elements.
*   Pandas enforces robust alignment on label indexes, ensuring safe operations across different datasets.
*   Always favor vector indexing (\`.loc[]\`, \`.iloc[]\`) and avoid iterative row operations.`;
    } else if (titleLower.includes("oop") || titleLower.includes("class") || titleLower.includes("object")) {
      basicAnalogy = `Think of a Class like a detailed architectural blueprint for a house, and an Object as the actual physical house built from that blueprint. The blueprint specifies that every house must have a front door color and a number of windows (attributes) and a way to lock the doors (methods). But when you build houses, one can be red with 4 windows, while another is blue with 6 windows.`;
      techExplanation = `Object-Oriented Programming (OOP) in Python organizes code around objects rather than raw procedures. Python classes support full encapsulation (using underscore prefixes like \`_variable\` or \`__variable\` for name mangling), inheritance (allowing subclassing to reuse attributes), and polymorphism (letting subclasses override parent class methods). Python uses a resolution sequence called MRO (Method Resolution Order) and the C3 Linearization algorithm to safely resolve method calls in complex multiple-inheritance scenarios.`;
      codeSnippet = `\`\`\`python
class CourseMember:
    def __init__(self, name: str, email: str):
        self.name = name          # Public attribute
        self._email = email        # Protected attribute by convention

    def get_details(self) -> str:
        return f"Member: {self.name} | Contact: {self._email}"

class Student(CourseMember):
    def __init__(self, name: str, email: str, student_id: str):
        super().__init__(name, email) # Inherit parent constructors
        self.student_id = student_id
        self.__gpa = 4.0          # Private attribute (uses name mangling)

    # Overriding (Polymorphism)
    def get_details(self) -> str:
        return f"Student {self.student_id}: {self.name} | GPA: {self.__gpa}"

# Instantiating objects from subclasses
student_obj = Student("Nathan", "nathan@dev.edu", "S2026")
print(student_obj.get_details())
\`\`\``;
      mistakes = `*   **Forgetting 'self' as the first parameter**: In Python, instance methods must explicitly list \`self\` as their first argument. Forgetting this causes the interpreter to throw a \`TypeError\` during invocation because Python passes the calling instance automatically.
*   **Mutating Class-Level variables accidentally**: Declaring a mutable list directly inside the class body (not inside \`__init__\`) makes it a shared "Class Attribute" across all instances. Modifying it from one instance updates it for all others.`;
      summaryChecklist = `*   Classes define the blueprint structure, while Objects represent individual, stateful instances.
*   \`super()\` ensures appropriate initialization across inherited class structures.
*   Use self explicitly to target instance properties and private variables to encapsulate states.`;
    } else {
      basicAnalogy = `Think of Python like writing instructions in plain, everyday English. If you want a computer to remember your name, you don't need complex formulas; you simply tell it: \`name = "Alice"\`. It's like putting a label on a cardboard box. Whenever you refer to "name", the computer opens the box and reads "Alice". You don't need a degree in computing to write clear instructions here!`;
      techExplanation = `Under the hood, Python is an interpreted, high-level programming language. This means a program called the Python Interpreter reads your code line-by-line at runtime and translates it on the fly into machine instructions that your computer's CPU can understand. It manages memory automatically using an internal Garbage Collector, meaning you don't have to worry about allocating or releasing memory addresses manually. Variables in Python are actually dynamic references to objects in memory, which is why Python is "dynamically typed"—you don't have to declare whether a variable is a number, a text string, or a list beforehand.`;
      codeSnippet = `\`\`\`python
# --- Python Beginner Demonstration ---
# 1. Storing basic information (Variables)
user_name = "Alex"
user_age = 20

# 2. Making a basic decision (Control Flow)
if user_age >= 18:
    print(f"Welcome {user_name}! Access granted.")
else:
    print("Underage. Access restricted.")

# 3. Simple list and iteration (Data Structures)
skills = ["Python", "Algorithms", "Data Science"]
for skill in skills:
    print(f"Acquired skill: {skill}")
\`\`\``;
      mistakes = `*   **Indentation Errors**: Python doesn't use curly braces \`{}\` or semicolons \`;\` to define blocks of code. Instead, it relies strictly on whitespace indentation. Mixing tabs and spaces is the most common beginner mistake and will crash your program. Always configure your editor to use 4 spaces for indentation.
*   **Built-in Keyword Overrides**: Avoid using Python's built-in keyword names (like \`list\`, \`str\`, \`int\`, or \`type\`) as your own variable names, as this overrides their default behavior and causes extremely confusing bugs later.`;
      summaryChecklist = `*   Python is beginner-friendly because of its clean, readable syntax that resembles natural English.
*   The Python Interpreter executes code line-by-line, eliminating compile-time wait cycles.
*   Whitespace indentation is syntactically enforced to ensure code is clean and structured.`;
    }
  } else if (domain === "JavaScript") {
    if (titleLower.includes("promise") || titleLower.includes("async") || titleLower.includes("asynchronous")) {
      basicAnalogy = `Think of asynchronous JS like ordering food at a pager-based cafe. You place your order (trigger a network request) and receive a little buzzer pager (a Promise). Instead of standing frozen at the counter waiting for the food (blocking execution), you sit down, read a book, or chat (the Event Loop executes other tasks). When the pager flashes (the Promise resolves), you collect your hot meal.`;
      techExplanation = `JavaScript runs on a single-threaded execution thread, meaning it has one call stack. To perform long-running tasks (like fetching APIs) without freezing the browser, JS uses browser web APIs and an Event Loop. When an asynchronous operation starts, it is delegated to the environment background. Once complete, its callback is placed in the Microtask Queue (for Promises) or Macrotask Queue (for timers). The Event Loop constantly monitors the Call Stack. Once empty, it pushes the queued microtasks onto the stack to execute.`;
      codeSnippet = `\`\`\`javascript
// 1. Simulating an asynchronous database fetch
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    console.log(\`[API] Initiating fetch for user ID: \${userId}...\`);
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve({ id: userId, username: "sophia_dev", role: "admin" });
      } else {
        reject(new Error("Network connection failed!"));
      }
    }, 1500); // Wait 1.5s
  });
}

// 2. Consuming the Promise cleanly with async/await
async function runDashboardFlow() {
  try {
    const user = await fetchUserData(101);
    console.log("[Dashboard] Success, parsed data:", user);
  } catch (error) {
    console.error("[Dashboard] Encountered error:", error.message);
  }
}

runDashboardFlow();
\`\`\``;
      mistakes = `*   **Forgetting to write 'await' inside async blocks**: Skipping \`await\` when calling an asynchronous function means the code keeps running instantly. Instead of getting the resolved data, your variable stores a \`Pending Promise\` object, causing runtime exceptions.
*   **Swallowing errors with empty catch blocks**: Writing \`try {} catch (e) {}\` with no error logging makes bugs completely invisible. Always log errors or bubble them up to a global error handler.`;
      summaryChecklist = `*   JavaScript achieves non-blocking operations by running an Event Loop and Task Queues.
*   Promises represent future value states: Pending, Fulfilled (Resolved), or Rejected.
*   \`async/await\` acts as clean syntactic sugar over Promises, aligning async blocks sequentially.`;
    } else if (titleLower.includes("scope") || titleLower.includes("closure") || titleLower.includes("variable")) {
      basicAnalogy = `Think of scope like a security clearance badge in an enterprise. Employees with Level 3 Clearance (inner functions) can access Level 3 rooms, and can also walk down into Level 2 and Level 1 corridors (outer scopes). However, an employee with Level 1 clearance (global scope) cannot peek inside Level 3 or Level 2 files. A closure is like taking a snapshot of a Level 3 room and keeping it in your pocket even after the office building shuts down.`;
      techExplanation = `Scope refers to the visibility boundaries of variable identifiers within execution contexts. Modern JavaScript enforces lexical (static) scoping, meaning variable boundaries are determined at write-time based on where blocks are defined. Closures are a primary feature of JS: a function bundle paired with references to its surrounding lexical state (outer scope environment). This allows an inner function to remember and access variables from its outer enclosing function even after the outer function has finished executing and was popped from the call stack.`;
      codeSnippet = `\`\`\`javascript
function createSecureCounter(initialValue) {
  // 1. Private variable locked inside the outer lexical scope
  let currentCount = initialValue;

  // 2. Return an object of closure methods maintaining state references
  return {
    increment: function() {
      currentCount += 1;
      return currentCount;
    },
    decrement: function() {
      currentCount -= 1;
      return currentCount;
    },
    getValue: function() {
      return currentCount;
    }
  };
}

const counter = createSecureCounter(10);
console.log("Incremented:", counter.increment()); // 11
console.log("Value:", counter.getValue());        // 11 (currentCount is protected!)
\`\`\``;
      mistakes = `*   **Leaking variables using 'var' inside loops**: The outdated \`var\` keyword has no block-level scope; it is function-scoped. Declaring \`var i\` inside a standard for-loop leaks \`i\` to the entire outer function, leading to accidental state modifications. Always declare variables with block-scoped \`let\` or \`const\`.
*   **Unintentional Memory Leaks via Closures**: Holding references to huge objects inside closures that persist in global scope prevents the Garbage Collector from freeing that memory, eventually slow-crashing the browser.`;
      summaryChecklist = `*   Lexical scope dictates variable access based on static text placement during development.
*   Closures bind functions together with references to their outer scope variable environments.
*   Favor \`const\` by default, use \`let\` only for mutable values, and avoid using obsolete \`var\`.`;
    } else {
      basicAnalogy = `Think of JavaScript as the muscles and brain of a website. While HTML builds the static skeleton and CSS adds the skin and clothes, JavaScript is what makes things move, respond to clicks, and calculate values. It's like a puppet master waiting for a user to pull a string (like clicking a button) so it can perform an action in real-time.`;
      techExplanation = `JavaScript runs inside a "JavaScript Engine" (like Chrome's V8 or Safari's JavaScriptCore) directly in the user's web browser. It is single-threaded, meaning it can only do one task at a time. However, it uses an "Event Loop" and an asynchronous callback queue to handle heavy network requests, timers, and user interactions without freezing or locking up the web page. This non-blocking behavior makes it extremely fast and responsive.`;
      codeSnippet = `\`\`\`javascript
// --- JavaScript Basic Demonstration ---
// 1. Declaring values with modern block scope
const username = "Sophia";
let loginAttempts = 0;

// 2. Interactive event reaction
function handleLogin() {
  loginAttempts += 1;
  console.log(\`User \${username} clicked login. Total attempts: \${loginAttempts}\`);
}

// 3. Simple asynchronous delay (Simulating network)
setTimeout(() => {
  console.log("Database connection established successfully!");
}, 1000);
\`\`\``;
      mistakes = `*   **Using 'var' instead of 'let' or 'const'**: The old \`var\` keyword has quirky scope rules that can cause variables to leak or be modified unexpectedly. Modern JS uses \`let\` (for values that change) and \`const\` (for constants).
*   **Confusing synchronous vs asynchronous execution**: Beginners often expect slow network requests to complete instantly, leading to \`undefined\` values. Always use Promises or \`async/await\` to wait for data to load properly.`;
      summaryChecklist = `*   JavaScript adds dynamic behavior, interactivity, and logic to otherwise static web documents.
*   It is single-threaded but achieves high concurrency using a non-blocking, asynchronous Event Loop.
*   Modern development favors block-scoped declarations (\`let\` and \`const\`) and clean arrow functions.`;
    }
  } else if (domain === "React") {
    if (titleLower.includes("hook") || titleLower.includes("state") || titleLower.includes("effect") || titleLower.includes("usestate") || titleLower.includes("useeffect")) {
      basicAnalogy = `Think of state in React like a digital scoreboard at a basketball game. When a team scores a point, the referee presses a button (triggers a setter function). Instantly, the digital scoreboard numbers light up and change (React re-renders the component to show the new value). You don't have to climb up and paint a new number; changing the score triggers the visual change automatically.`;
      techExplanation = `React Hooks are JavaScript functions that let functional components hook into React state and lifecycle features. \`useState\` declares state variables that React tracks internally across renders. When the state setter is executed, React queues a render request, computes the Virtual DOM diff, and patches the real DOM. \`useEffect\` handles side-effects (fetching data, establishing subscriptions). React runs your effect after painting layout updates. It tracks values in the dependency array: if any dependency changes, the effect is re-run.`;
      codeSnippet = `\`\`\`jsx
import React, { useState, useEffect } from 'react';

export function UserStatusIndicator({ userId }) {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Synchronize component state with external database whenever userId changes
  useEffect(() => {
    let active = true;
    setLoading(true);

    async function loadData() {
      const response = await fetch(\`https://api.example.com/users/\${userId}\`);
      const data = await response.json();
      if (active) {
        setUserProfile(data);
        setLoading(false);
      }
    }
    loadData();

    // Clean up function to prevent race conditions on fast unmounts
    return () => {
      active = false;
    };
  }, [userId]); // Re-run effect ONLY when userId changes

  if (loading) return <p className="text-gray-500 animate-pulse">Loading profile data...</p>;
  return (
    <div className="p-4 bg-white border border-gray-200 rounded shadow-sm">
      <h3 className="font-bold text-gray-900">{userProfile?.name}</h3>
      <p className="text-sm text-green-600">● Online | Role: {userProfile?.role}</p>
    </div>
  );
}
\`\`\``;
      mistakes = `*   **Mutating state directly**: Writing \`userProfile.name = "Alex"\` instead of calling \`setUserProfile(updatedObject)\` fails to notify React that state changed. The Virtual DOM diff is never triggered, leaving the UI static.
*   **Omitting primitive dependencies in useEffect**: Omitting dependencies from the effect's dependency array causes the effect to capture stale variable closures from the initial render, leading to hard-to-track bugs. Always list all variables referenced inside the effect.`;
      summaryChecklist = `*   State changes act as the sole engine for triggering rendering cycles in React.
*   \`useEffect\` manages asynchronous side effects, synchronizing React with external APIs.
*   Return cleanup callbacks from effects to teardown active listeners and avoid memory leaks.`;
    } else {
      basicAnalogy = `Think of React like building a house with Lego blocks. Instead of drawing a massive, single blueprint for an entire web page, you design small, self-contained bricks called "Components" (like a button, a search bar, or a profile card). You then snap these bricks together. If you want to change how the button looks, you edit that single Lego piece, and every button in your house updates automatically.`;
      techExplanation = `React manages your website's UI using a "Virtual DOM" (Document Object Model). Instead of directly updating the slow browser interface on every minor state change, React creates a lightweight copy in memory, calculates the exact differences ("diffing"), and updates only the specific elements that changed. It manages component memory and interactivity using "Hooks" like \`useState\` (for remembering local values) and \`useEffect\` (for synchronizing with external servers or databases).`;
      codeSnippet = `\`\`\`jsx
import React, { useState } from 'react';

// --- React Component Demonstration ---
export function CounterButton() {
  // Local state remembers the count value between renders
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 border border-gray-300 rounded-lg">
      <p className="text-sm font-medium">Click Counter: {count}</p>
      <button 
        onClick={() => setCount(count + 1)}
        className="mt-2 px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Increment State
      </button>
    </div>
  );
}
\`\`\``;
      mistakes = `*   **Mutating State Directly**: Beginners often write \`state = newValue\` instead of using the setter function \`setState(newValue)\`. Directly modifying state bypasses React's rendering trigger, meaning your screen won't update to show the change.
*   **Infinite useEffect Loops**: Running a state update inside \`useEffect\` without specifying a proper dependency array is a common trap that triggers infinite re-renders and crashes the user's browser tab.`;
      summaryChecklist = `*   React is a component-based UI library that promotes declarative, reusable code blocks.
*   The Virtual DOM ensures maximum rendering performance by only updating what actually changed.
*   Hooks allow functional components to manage local state, lifecycles, and side-effects safely.`;
    }
  } else if (domain === "WebDesign") {
    if (titleLower.includes("flexbox") || titleLower.includes("grid")) {
      basicAnalogy = `Think of Flexbox like a flexible clothesline where socks automatically slide, space out, or shrink to fit perfectly whether you hang 3 socks or 10. Think of CSS Grid like a built-in organizer drawer with pre-measured slots. You can declare exactly which items sit in slot row-1/column-2, and merge adjacent slots together for larger items.`;
      techExplanation = `Flexbox (Flexible Box Layout) is a one-dimensional layout system designed for distributing space along a single axis (either row or column). It aligns children using properties like \`justify-content\` and \`align-items\`, adjusting sizes dynamically with flex-grow and flex-shrink rates. CSS Grid is a two-dimensional layout system, dividing spaces into explicit columns and rows. Grid template tracks use units like \`fr\` (fractional unit) to split container spaces dynamically, allowing absolute structural control without manual spacing calculations.`;
      codeSnippet = `\`\`\`html
<!-- CSS Grid Container with Responsive Tracks -->
<div class="bento-grid">
  <header class="bento-header font-bold p-4 bg-slate-900 text-white rounded">
    1. Header Dashboard Span (Takes full width)
  </header>
  <aside class="bento-sidebar p-4 bg-blue-100 text-blue-900 rounded">
    2. Side Control Panel
  </aside>
  <main class="bento-main p-4 bg-emerald-100 text-emerald-900 rounded">
    3. Main Course Workspace View
  </main>
</div>

<style>
  .bento-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  /* On tablets and desktops, expand grid dimensions structurally */
  @media (min-width: 768px) {
    .bento-grid {
      grid-template-columns: 250px 1fr; /* Sidebar & main content */
    }
    .bento-header {
      grid-column: span 2; /* Stretch header fully across */
    }
  }
</style>
\`\`\``;
      mistakes = `*   **Confusing main-axis and cross-axis alignment**: In Flexbox, when \`flex-direction\` is flipped to \`column\`, the behavior of \`justify-content\` and \`align-items\` swaps axis alignments too. Always keep track of the active layout direction.
*   **Attempting Grid structures with bloated float rules**: Using historic margins, floats, and inline-blocks to align layouts makes the codebase incredibly brittle. Always use modern Flexbox and CSS Grid for structured web design.`;
      summaryChecklist = `*   Flexbox manages alignment and distribution along a single, flexible layout axis.
*   CSS Grid enforces structured column/row templates to construct complete two-dimensional designs.
*   Use standard media queries and fluid fractional units (\`fr\`) to adapt grids responsively.`;
    } else {
      basicAnalogy = `Think of HTML as the rough brick walls and framing of a house, while CSS is the plaster, paint, wallpaper, and elegant lighting. Without HTML, there is no content; without CSS, the content is just a boring list of black text on a white background. Together, they create beautiful, balanced spaces.`;
      techExplanation = `HTML structure is defined as a hierarchical "DOM Tree" of nested tags. CSS styles are applied to these tags using selectors (classes, IDs, tags) and resolved through the "Cascade", which resolves styling conflicts based on specificity and order. Layouts are managed using modern structural engines like "Flexbox" (for 1-dimensional lists or rows) and "CSS Grid" (for 2-dimensional grid boards), ensuring layouts adapt dynamically to fit mobile phones, tablets, and wide monitors.`;
      codeSnippet = `\`\`\`html
<!-- HTML Structure -->
<div class="card-container">
  <h2 class="card-title">Aesthetic Design</h2>
  <p class="card-text">Explaining the cascade and responsive layouts from the absolute basics.</p>
  <button class="card-button">Learn More</button>
</div>

<!-- CSS Styling (using modern variables) -->
<style>
  .card-container {
    padding: 24px;
    background-color: var(--card-bg, #ffffff);
    border: 2px solid #0f172a;
    box-shadow: 4px 4px 0px 0px #0f172a; /* Neo-brutalist shadow */
    max-width: 350px;
  }
  .card-title {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.25rem;
    font-weight: 800;
    color: #0f172a;
  }
</style>
\`\`\``;
      mistakes = `*   **Ignoring the Box Model**: Forgetting that every HTML element has margins, borders, padding, and content leads to broken, overlapping layouts. Always set \`box-sizing: border-box;\` to include padding and borders in your width calculations.
*   **Hardcoding Fixed Pixel Sizes**: Avoid setting fixed pixel widths (like \`width: 800px;\`) on containers, as this causes horizontal scrolling on smaller mobile viewports. Use responsive percentages, max-widths, and media queries instead.`;
      summaryChecklist = `*   HTML defines the semantic structure and content hierarchy of web documents.
*   CSS controls the visual layout, typography, and responsive presentation using cascading rules.
*   Flexbox and CSS Grid are essential modern tools for building layouts that work flawlessly on all devices.`;
    }
  } else if (domain === "NodeExpress") {
    if (titleLower.includes("middleware")) {
      basicAnalogy = `Think of Express Middleware like a sequence of security checkpoints at an airport. First, a guard scans your ticket barcode (parsing request JSON). Next, a security agent runs your passport through the database (verifying authentication token). Finally, a customs officer stamps your declaration form (attaching metadata to the request). If any step fails, they stop you on the spot (sending an error response) before you ever reach your plane (the main route logic).`;
      techExplanation = `In Express, requests are processed using a sequential pipeline pattern. Middleware functions are executed in the exact order they are declared via \`app.use()\`. Each function has access to the Request object (\`req\`), Response object (\`res\`), and the next execution callback (\`next\`). A middleware function must either call \`next()\` to yield execution control forward to the subsequent step, or close the network socket completely by returning a response (e.g. \`res.json()\`).`;
      codeSnippet = `\`\`\`javascript
const express = require('express');
const app = express();

// 1. Parsing Middleware
app.use(express.json());

// 2. Custom Security Auth Middleware
function requireToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access denied. Valid Bearer Token required." });
  }
  
  // Decrypt and attach parsed user metadata directly to request object
  req.user = { id: 250, role: "teacher" };
  next(); // Pass execution safely to main route handler!
}

// 3. Secured Route Handler
app.get('/api/secure-grades', requireToken, (req, res) => {
  res.status(200).json({
    authorizedUser: req.user,
    classGrades: [95, 88, 76, 100]
  });
});
\`\`\``;
      mistakes = `*   **Forgetting to call 'next()'**: If your middleware intercepts a request, processes a variable, but forgets to execute \`next()\`, the server hangs permanently. The client web browser will eventually time out and throw an error because the request was left in limbo.
*   **Executing code after sending a response**: If you send an error response with \`res.status(400).send()\` but fail to add a \`return\` statement, the rest of the function keeps running in the background, frequently causing a server crash.`;
      summaryChecklist = `*   Middleware functions run in sequence, intercepting and updating the request/response states.
*   Every middleware must explicitly call \`next()\` to forward execution, or send a terminal response.
*   Global error-handling middleware is registered with exactly four arguments: \`(err, req, res, next)\`.`;
    } else {
      basicAnalogy = `Think of Express like a fast-food restaurant. The customer (browser) sends an order (HTTP Request) to the counter. The cashier (Express Router) reads the order, passes it to the kitchen (Express Middleware) to prepare the food (validate, fetch data), and then returns a hot meal (HTTP Response / JSON) back to the customer.`;
      techExplanation = `Node.js is a runtime that lets you run JavaScript on your computer's server instead of just inside a browser. Express is a minimalist web framework for Node that coordinates incoming HTTP requests (GET, POST, etc.). It organizes processing into a chain of "Middleware" functions. Each middleware can inspect the request, run a database query, verify user credentials, and either pass execution to the next step using \`next()\` or terminate the cycle by sending a response.`;
      codeSnippet = `\`\`\`javascript
const express = require('express');
const app = express();
const PORT = 3000;

// 1. Parsing middleware (prepares incoming requests)
app.use(express.json());

// 2. A simple, basic GET route
app.get('/api/greeting', (req, res) => {
  res.status(200).json({
    message: "Hello from the Express server!",
    timestamp: new Date()
  });
});

// 3. A basic POST route with simple validation
app.post('/api/users', (req, res) => {
  const { username } = req.body;
  if (!username) {
    return res.status(400).json({ error: "Username is required!" });
  }
  res.status(201).json({ status: "success", user: { username, id: Date.now() } });
});
\`\`\``;
      mistakes = `*   **Forgetting to return on error**: If you send an error response inside an \`if\` block (like \`res.status(400).send()\`) but forget to write \`return\`, the code below it will still run, often leading to a "Headers already sent" crash.
*   **Bypassing JSON parsing middleware**: Forgetting to add \`app.use(express.json())\` at the top of your Express file means \`req.body\` will always be \`undefined\`, causing post requests to fail.`;
      summaryChecklist = `*   Node.js enables backend server development using lightweight, non-blocking JavaScript.
*   Express coordinates routing and API structures using a linear middleware pipeline.
*   Every request must be explicitly answered (e.g., via \`res.json()\`) to avoid leaving the client hanging.`;
    }
  } else if (domain === "SQLDatabase") {
    if (titleLower.includes("join") || titleLower.includes("query")) {
      basicAnalogy = `Think of a SQL Join like pairing a customer name list with a physical receipts pile. Instead of writing the customer's full home address and phone number on every single receipt slip, you write their "Customer ID". When a manager wants to ship products, a JOIN lets the database match the receipt customer ID with their actual address instantly, generating a complete shipping label.`;
      techExplanation = `SQL Joins are relational algebra operators that combine rows from two or more tables based on a related column. An \`INNER JOIN\` returns records that have matching values in both tables. A \`LEFT JOIN\` returns all records from the left table, plus matching records from the right (filling unmatched rows with \`NULL\`). Relational engines use hash-joins, merge-sort-joins, or nested loops to link files, choosing the fastest method based on query statistics and indexing.`;
      codeSnippet = `\`\`\`sql
-- 1. Create independent, normalized tables
CREATE TABLE departments (
  dept_id INT PRIMARY KEY,
  dept_name VARCHAR(100) NOT NULL
);

CREATE TABLE employees (
  emp_id SERIAL PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  department_id INT REFERENCES departments(dept_id)
);

-- 2. Pulling data from both tables with an INNER JOIN
SELECT e.emp_id, e.first_name, d.dept_name
FROM employees e
INNER JOIN departments d ON e.department_id = d.dept_id
ORDER BY e.first_name ASC;
\`\`\``;
      mistakes = `*   **Omitting explicit join relationships (Cartesian Products)**: Writing \`SELECT * FROM users, orders\` with no \`WHERE\` or \`JOIN ON\` condition forces the relational engine to pair every single user row with every single order row, producing massive tables and freezing database memory.
*   **Joining on unindexed foreign keys**: Performing JOIN operations on columns that do not have active indexes forces the engine to run full-table scans, causing query latency to spike.`;
      summaryChecklist = `*   SQL Joins merge related attributes from distinct, normalized relational database tables.
*   \`INNER JOIN\` requires matches in both tables, while \`LEFT JOIN\` preserves left-side data rows.
*   Always index columns referenced in JOIN conditions to optimize database search paths.`;
    } else {
      basicAnalogy = `Think of a SQL database like an Excel spreadsheet file with multiple sheets (tables) that are linked together. For example, sheet 1 lists customers, and sheet 2 lists orders. Instead of typing the customer's full address on every single order row, you just type their "Customer ID". SQL lets you link these sheets instantly to find out exactly who placed which order.`;
      techExplanation = `Relational Databases (like PostgreSQL) store structured data in tables of rows and columns, enforced by a strict "Schema". They use primary keys to uniquely identify records and foreign keys to define links (relationships) between tables. Data integrity is guarded by "ACID" principles (Atomicity, Consistency, Isolation, Durability), guaranteeing that complex multi-table transactions either succeed entirely or rollback safely without corrupting your files during a crash.`;
      codeSnippet = `\`\`\`sql
-- --- SQL Basic Demonstration ---
-- 1. Creating a basic table with primary key
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Storing data (Inserting records)
INSERT INTO users (username) VALUES ('nathan_dev'), ('clara_code');

-- 3. Querying data with basic filters
SELECT id, username, created_at 
FROM users 
WHERE created_at > '2026-01-01'
ORDER BY created_at DESC;
\`\`\``;
      mistakes = `*   **Writing raw SQL with string concatenation**: Concatenating variables directly into query strings (like \`SELECT * FROM users WHERE name = '\' + input + '\''\`) allows attackers to inject malicious database commands. Always use parameterized queries (prepared statements).
*   **Forgetting to add Indexes**: Querying unindexed columns requires the database to search through every single record row-by-row (table scan). Always add database indexes to frequently searched columns to maintain speed.`;
      summaryChecklist = `*   SQL databases store highly structured data inside linked tables with rigid, predefined schemas.
*   ACID transactions guarantee data safety and consistency even during hardware or network failures.
*   Parameterized queries and prepared statements are mandatory to prevent SQL injection attacks.`;
    }
  } else if (domain === "Security") {
    if (titleLower.includes("jwt") || titleLower.includes("token")) {
      basicAnalogy = `Think of a JWT (JSON Web Token) like a cryptographically signed wristband you get at a festival. The front desk checks your ID (authenticates you) once, locks the wristband on you (sends you a signed token), and stamps "VIP Area" and "Expires at Midnight" on it. Whenever you want to enter a concert room, the security guard just looks at the official holographic stamp (the signature) to let you in instantly, without calling head office.`;
      techExplanation = `JSON Web Tokens (JWT) are open standards (RFC 7519) that define a compact, self-contained way to securely transmit claim information as a JSON object. They consist of three dot-separated parts: Header (specifying cryptographic hashing algorithm), Payload (containing roles, claims, and expiration dates), and Signature. The signature is calculated by hashing the encoded Header and Payload together with a secret key. This structure is stateless: servers verify token signatures on the fly without database lookup.`;
      codeSnippet = `\`\`\`javascript
const jwt = require('jsonwebtoken');

// 1. Creating a stateless secure session token (Signing)
function generateUserSession(user) {
  const secret = "app_secret_environment_key_3910";
  const payload = {
    userId: user.id,
    userRole: user.role,
    scope: ["read:profile", "write:notes"]
  };
  
  return jwt.sign(payload, secret, { expiresIn: '2h' });
}

// 2. Verifying token integrity in Express route
function verifySession(tokenString) {
  try {
    const secret = "app_secret_environment_key_3910";
    const verifiedData = jwt.verify(tokenString, secret);
    console.log("Token signature valid. Parsed data:", verifiedData);
    return verifiedData;
  } catch (err) {
    console.error("Token invalid! Reason:", err.message);
    return null;
  }
}
\`\`\``;
      mistakes = `*   **Storing sensitive passwords or data in Payload**: JWT payloads are base64-encoded, NOT encrypted. Anyone who intercepts the token can decode the payload in seconds to read its contents. Never place plaintext secrets, passwords, or private user files inside a JWT.
*   **Using weak signature secrets**: Using an obvious signature secret (like "secret" or "admin123") allows brute-force attacks to crack your private key, allowing malicious actors to sign custom admin tokens.`;
      summaryChecklist = `*   JWT tokens allow stateless authorization by bundling cryptographic signatures with claims payloads.
*   Token signatures guarantee that payload variables have not been intercepted or modified.
*   Payload data is base64-encoded and fully visible to the client, so never store sensitive details there.`;
    } else {
      basicAnalogy = `Think of system security like checking into a high-security hotel. First, you show your physical ID card at the front desk to prove who you are (Authentication). Once they verify your ID, they hand you an electronic key card (Token). This card doesn't contain your personal details, but it lets you tap into your specific room while blocking you from entering the manager's office (Authorization).`;
      techExplanation = `Authentication verifies *who* you are (using hashed passwords with salt to prevent dictionary lookups), while Authorization decides *what* you can do (using access control lists or scopes). Standard web authentication uses JSON Web Tokens (JWT). These are cryptographically signed, URL-safe objects that contain the user's role and expiration time, allowing servers to verify access instantly without looking up records on every single API request.`;
      codeSnippet = `\`\`\`javascript
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// --- Basic Security Demonstration ---
// 1. Safe password hashing (never store plain-text passwords!)
async function registerUser(plainPassword) {
  const saltRounds = 10;
  const secureHash = await bcrypt.hash(plainPassword, saltRounds);
  console.log("Secure password hash:", secureHash);
  return secureHash;
}

// 2. Generating an authorization token (JWT)
function createSessionToken(userPayload) {
  const secretKey = "super_secret_environment_key";
  const token = jwt.sign(userPayload, secretKey, { expiresIn: '1h' });
  console.log("Session Token:", token);
  return token;
}
\`\`\``;
      mistakes = `*   **Storing Plain-Text Passwords**: Never store user passwords in cleartext. If your database is compromised, every user's account is exposed. Always hash passwords using secure algorithms like bcrypt or argon2.
*   **Exposing Secrets in Public Repositories**: Accimonially uploading private API keys, JWT secrets, or database credentials to GitHub allows automated crawlers to steal them in seconds. Always load secrets dynamically using environment variables.`;
      summaryChecklist = `*   Authentication verifies identity, while authorization controls access boundaries.
*   Passwords must always be salted and hashed before storing them in database records.
*   JSON Web Tokens (JWT) allow stateless, secure user session management.`;
    }
  } else if (domain === "DevOps") {
    if (titleLower.includes("docker") || titleLower.includes("container")) {
      basicAnalogy = `Think of Docker like shipping standard steel freight containers. Before containerization, loose cargo (different libraries, database formats, and system dependencies) was piled on ships, causing items to break or clash during transport. Docker seals your application and its exact dependencies inside an immutable container, ensuring it runs exactly the same whether it sits on a laptop, staging server, or production server.`;
      techExplanation = `Docker achieves virtualization at the Operating System level rather than the hardware level (like traditional hypervisor Virtual Machines). It isolates execution spaces using Linux kernel primitives: namespaces (isolating process trees, network cards, and file system mounts) and control groups (cgroups, limiting CPU and memory usage). Image files are composed of immutable, read-only filesystem layers constructed sequentially via a Dockerfile. At launch, Docker overlays a thin, writable container layer to handle process file changes efficiently.`;
      codeSnippet = `\`\`\`dockerfile
# 1. Pull an official, lightweight runtime environment
FROM node:18-alpine

# 2. Establish isolated working directory
WORKDIR /usr/src/app

# 3. Copy dependencies list and lockfiles
COPY package*.json ./

# 4. Perform clean install (only production packages)
RUN npm ci --only=production

# 5. Copy the rest of the application source files
COPY . .

# 6. Expose container process port and configure launch script
EXPOSE 3000
CMD ["node", "dist/server.cjs"]
\`\`\``;
      mistakes = `*   **Failing to define a .dockerignore file**: Copying massive folder directories (like \`node_modules\`) directly into container builds swells image sizes and injects local runtime binaries, causing compilation failures.
*   **Running container processes as root user**: By default, Docker containers run scripts as root. If your container process is compromised, the attacker can hijack the host server system. Always specify a restricted user with \`USER node\` or custom credentials.`;
      summaryChecklist = `*   Docker packages runtime resources, dependencies, and files into identical, isolated container layers.
*   cgroups and namespaces isolate processes and limit system resource usage without VM overhead.
*   Utilize multi-stage builds and light Alpine-based base images to keep container sizes small.`;
    } else {
      basicAnalogy = `Think of Docker like shipping containers. In the old days, loose cargo (different software versions, compilers, and databases) was piled onto ships, causing things to break during transport. Docker packs your code, compiler, dependencies, and settings into a single, sealed shipping container. The container runs exactly the same whether it's sitting on your laptop, a testing server, or a cloud server.`;
      techExplanation = `DevOps unifies software development (Dev) and IT operations (Ops) through automation. "Containerization" (Docker) isolates applications from the host operating system, locking version details inside a reproducible environment. "Continuous Integration & Continuous Delivery" (CI/CD) pipelines automatically compile, lint, test, and package your code every time you commit changes to Git, ensuring broken code is caught immediately and healthy builds deploy automatically.`;
      codeSnippet = `\`\`\`bash
# --- Basic Dockerfile (Environment Isolation) ---
# 1. Start from a lightweight official Node runtime
FROM node:18-alpine

# 2. Establish working directory inside the container
WORKDIR /usr/src/app

# 3. Copy manifest and lockfile, then install locked packages
COPY package*.json ./
RUN npm ci --only=production

# 4. Copy application source files
COPY . .

# 5. Expose specific service port and start app
EXPOSE 3000
CMD ["node", "server.js"]
\`\`\``;
      mistakes = `*   **Committing secrets directly inside containers**: Baking private passwords or credentials directly into your Docker image allows anyone with access to the image to extract them. Always load secrets at runtime using environment properties.
*   **Deploying bloated container images**: Copying build caches, unused testing libraries, and operating system utilities into your final Docker image makes it massive and slow to download. Always use small base images (like alpine) and configure .dockerignore.`;
      summaryChecklist = `*   Docker containerization guarantees reproducible "works anywhere" software runtimes.
*   CI/CD pipelines automate linting, unit testing, and deployment to prevent regressions.
*   Always use minimal base images and load production credentials dynamically at runtime.`;
    }
  } else if (domain === "UIUX") {
    basicAnalogy = `Think of UI (User Interface) as the color, material, and placement of a car's dashboard controls, while UX (User Experience) is how natural it feels to drive the car, how easy it is to find the brake pedal in an emergency, and how comfortable the seats are. Beautiful controls (good UI) are useless if the car is impossible to steer (bad UX).`;
    techExplanation = `UI/UX Design balances visual hierarchies, typographic scales, and color theory with cognitive heuristics. We utilize standard layout grids and typographic systems to guide the user's focus naturally from high-priority headings to interactive action buttons. Micro-interactions and subtle transitions (using tools like Framer Motion) provide immediate visual feedback, guiding users through checkout or enrollment workflows without cognitive friction or confusion.`;
    codeSnippet = `\`\`\`css
/* --- UI/UX Interactive Styling Demo --- */
/* 1. Ensure clear touch targets (minimum 44px on mobile) */
.interactive-action-btn {
  min-height: 44px;
  padding: 10px 20px;
  font-family: "Inter", sans-serif;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  
  /* 2. Clear visual response (Hover transitions) */
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.interactive-action-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0px 4px 12px rgba(15, 23, 42, 0.15);
}
\`\`\``;
    mistakes = `*   **Sacrificing contrast for aesthetics**: Using light gray text on off-white backgrounds might look "minimalist", but it makes your website unreadable for users, failing basic accessibility (WCAG) standards. Always maintain high text contrast.
*   **Adding gratuitous, slow animations**: Flooding a website with spinning or bouncing elements slows down page loading, distracts users, and causes cognitive fatigue. Use animations sparingly to guide attention.`;
    summaryChecklist = `*   UI focuses on aesthetic visual elements, while UX focuses on usability, clarity, and ease of navigation.
*   Always respect basic web accessibility guidelines (touch targets, contrast ratios, keyboard navigation).
*   Apply clear visual hierarchies and responsive spacing to prevent layout clutter.`;
  } else if (domain === "AI") {
    basicAnalogy = `Think of Machine Learning like training a dog. Instead of writing a complex program explaining exactly how to catch a ball, you throw the ball thousands of times. When the dog makes a good move, you reward it. Over time, the dog figures out the exact angle, speed, and steps to catch the ball perfectly. In AI, we throw "data" instead of balls and reward the model using a "loss function".`;
    techExplanation = `Artificial Intelligence and Machine Learning models convert input variables (images, text, or database records) into numerical matrices (vectors). They optimize mathematical calculations using algorithms like "Gradient Descent" to adjust internal connection weights. The model calculates predictions, evaluates how incorrect they are using a "Loss Function", and updates its weights using "Backpropagation" to continuously minimize errors and boost accuracy.`;
    codeSnippet = `\`\`\`python
# --- Basic ML Prediction Demonstration (Conceptual) ---
import numpy as np

# 1. Core input data matrices (feature vectors)
X = np.array([[1], [2], [3], [4]]) # Study hours
y = np.array([[10], [20], [30], [40]]) # Grade result

# 2. Simple Linear Regression weight update
weight = 0.0
learning_rate = 0.01

# 3. Training Loop (Gradient Descent)
for epoch in range(100):
    # Predict: Grade = weight * hours
    predictions = X * weight
    # Calculate loss (Mean Squared Error)
    loss = np.mean((predictions - y) ** 2)
    # Update weights to minimize loss
    gradient = -2 * np.mean(X * (y - predictions))
    weight -= learning_rate * gradient

print(f"Trained weight factor: {weight:.2f}")
# Predicted grade for 5 hours of study is now: 5 * 9.99 approx 50
\`\`\``;
    mistakes = `*   **Overfitting the training data**: Training your model on a tiny, limited dataset can make it highly accurate for those specific files but completely useless when given new, real-world data. Always split your files into separate training and validation sets.
*   **Neglecting data preprocessing**: Feeding raw, dirty data (with missing values, extreme outliers, or mismatched formatting) into an AI model will cause it to produce completely incorrect predictions (known as "Garbage In, Garbage Out"). Always sanitize, clean, and normalize your data.`;
    summaryChecklist = `*   Machine Learning learns patterns and updates itself directly from datasets rather than relying on hand-written rules.
*   The model minimizes prediction errors by adjusting weights using Gradient Descent and Backpropagation.
*   Clean, normalized data and separate validation datasets are mandatory to train successful AI models.`;
  } else if (domain === "Business") {
    if (titleLower.includes("finance") || titleLower.includes("cost") || titleLower.includes("capital")) {
      basicAnalogy = `Think of capital budgeting and corporate finance like mapping out a family's 20-year savings and investment roadmap. Before buying a rental house or funding a new degree, you calculate exactly how much physical cash flows out today, and estimate the cash that flows back in each year. Corporate finance is simply applying strict, professional mathematical filters to ensure the return beats the bank's interest rate.`;
      techExplanation = `Corporate Finance and Financial Administration establish mathematical models to evaluate project cash flows over time. We utilize key metrics: Net Present Value (NPV, which discounts future cash inflows back to modern currency value using a cost-of-capital rate) and Internal Rate of Return (IRR, representing the break-even discount rate). Financial decision-making aligns capital structural configurations (equity vs debt ratios) to maximize stakeholder equity values while shielding corporate reserves from liquidity depletion or operational solvency risks.`;
      codeSnippet = `Financial Analysis and Decision Framework:
Step 1: Estimate Initial Capital Expenditures (CapEx Outlay)
Step 2: Project Annual Net Incremental Cash Flows (Inflows - Operational Outflows)
Step 3: Determine the weighted average cost of capital (WACC) as the discount rate
Step 4: Compute Net Present Value (NPV) using standard discounted cash flow formula:
        NPV = Sum [ CashFlow_t / (1 + r)^t ] - CapEx_0
Step 5: Compare IRR to the corporate hurdle rate to authorize or reject the project`;
      mistakes = `*   **Confusing Accounting Profit with Net Cash Flow**: Non-cash bookkeeping lines (like depreciation and amortization) are great for tax structures, but they do not pay physical bills. Always rely strictly on actual Free Cash Flows (FCF) for capital budgeting.
*   **Applying zero inflation adjustments**: Projecting identical revenues and costs 10 years into the future without indexing for compounding inflationary expenses severely inflates estimated investment returns, leading to negative yield allocations.`;
      summaryChecklist = `*   Net Present Value (NPV) translates future projected cash yields into modern-day capital value.
*   The hurdle rate represents the minimum acceptable financial yield threshold for authorization.
*   Durable budgeting models must evaluate actual physical cash transactions, ignoring non-cash entries.`;
    } else if (titleLower.includes("project") || titleLower.includes("agile") || titleLower.includes("sprint")) {
      basicAnalogy = `Think of project management like directing a massive theater performance. Instead of asking actors to randomly try scenes and hope they finish on time, a stage manager draws up a timeline showing exactly which rehearsals must complete before costume fittings can start, identifies critical scenes that can delay the opening night, and organizes actors into agile groups to polish acts together.`;
      techExplanation = `Project Management utilizes the Critical Path Method (CPM) to map the sequence of dependent tasks that directly dictate the overall project duration. Agile methodologies partition complex developments into iterative cycles ("Sprints", usually 1 to 4 weeks long). Sprints coordinate collaborative cross-functional loops, tracking progression transparently on boards. It manages constraints (the Triple Constraint of Scope, Time, and Budget) to deliver high-integrity products iteratively without causing team burnout or feature creep.`;
      codeSnippet = `Project Execution Blueprint & Lifecycle Framework:
1. INITIATION: Establish the Project Charter, define target goals, and identify stakeholders.
2. PLANNING: Draft the Work Breakdown Structure (WBS) and trace the Critical Path.
3. EXECUTION: Run daily standup reviews, allocate task workloads, and direct resources.
4. MONITORING: Track Cost Performance Index (CPI) and Schedule Performance Index (SPI).
5. CLOSING: Conduct a thorough post-mortem retrospective and handoff all deliverables.`;
      mistakes = `*   **Allowing unmanaged Scope Creep**: Allowing stakeholders to inject auxiliary requirements mid-cycle without recalibrating the timeline or budget is the leading cause of project failure. Always use a formal change-control board.
*   **Treating estimates as fixed commitments**: Assuming absolute task estimates under perfect conditions leads to compounding delay schedules. Always factor in realistic buffer parameters and risk margins.`;
      summaryChecklist = `*   The Critical Path outlines the sequence of task dependencies that cannot slide without delaying the target launch.
*   Agile development partitions large tasks into iterative Sprints to support rapid feedback loops.
*   Always guard structural boundaries by checking Scope, Schedule, and Budget constraints.`;
    } else if (titleLower.includes("marketing") || titleLower.includes("brand")) {
      basicAnalogy = `Think of marketing like planning a customized birthday surprise for a friend. You don't buy a random gift and hand it to strangers on the street. Instead, you study your friend's exact hobbies (customer research), package the gift in beautiful paper (brand design), choose the perfect venue and time to hand it to them (channel optimization), and check how much they loved it (campaign analytics).`;
      techExplanation = `Strategic Marketing leverages the STP Framework (Segmentation, Targeting, and Positioning) to partition diverse marketplaces into actionable customer clusters. It coordinates the marketing mix (the 4 Ps: Product, Price, Place, and Promotion) to communicate unique value propositions. Digital operations track performance metrics continuously, evaluating Customer Acquisition Cost (CAC) against Customer Lifetime Value (LTV) to optimize advertising campaigns across search engines and social media networks.`;
      codeSnippet = `Marketing Strategy Execution and Positioning Model:
1. SEGMENTATION: Analyze demographic, behavioral, and geographic datasets.
2. TARGETING: Prioritize high-value customer profiles using LTV estimates.
3. POSITIONING: Define a unique, compelling value proposition relative to competitors.
4. PROMOTION: Design responsive visual ads and coordinate campaigns across digital channels.
5. OPTIMIZATION: Monitor click-through rates (CTR) and customer acquisition cost (CAC).`;
      mistakes = `*   **Scaling advertising spends with unoptimized unit economics**: Boosting marketing budgets when your customer acquisition cost is higher than their projected lifetime value leads to severe capital drain. Always optimize unit economics first.
*   **Broadcasting generic messages to all audiences**: Blasting identical emails or advertisements to highly distinct customer groups leads to low engagement. Always partition lists to deliver targeted messages.`;
      summaryChecklist = `*   The STP model guides corporate focus by aligning marketing spends with target segments.
*   The 4 Ps establish a unified blueprint mapping Product features to Price and Distribution.
*   Ensure Customer Lifetime Value is significantly higher than Customer Acquisition Cost to build a sustainable business.`;
    } else if (titleLower.includes("supply chain") || titleLower.includes("logistics")) {
      basicAnalogy = `Think of a supply chain like a high-speed relay race. A product is born as raw timber in a forest (raw materials), passed to a paper mill (manufacturer), transported by cargo truck (logistics), stored in a warehouse (distribution), and finally placed in a customer's hands (retail). If any single runner trips, pauses, or drops the baton, the entire race slows down and customers face empty shelves.`;
      techExplanation = `Supply Chain Management coordinates material flows, transactional information, and capital resources across organizations. It optimizes processes using techniques like Just-In-Time (JIT) manufacturing and the Economic Order Quantity (EOQ) formula to minimize inventory carrying charges. Teams track the "Bullwhip Effect", where minor fluctuations in customer demand amplify into massive orders further up the supply chain, causing extreme excess inventory or supplier stockouts.`;
      codeSnippet = `Supply Chain Optimization and Coordination Framework:
1. DEMAND FORECASTING: Estimate consumer volumes using rolling historical averages.
2. SOURCING: Select qualified, high-reliability suppliers and establish SLAs.
3. INVENTORY: Compute Economic Order Quantity (EOQ) to balance ordering and storage costs.
4. LOGISTICS: Coordinate freight carriers and design optimal shipping routes.
5. COLLABORATION: Establish integrated data pipelines with suppliers to mitigate the Bullwhip Effect.`;
      mistakes = `*   **Over-relying on single-source suppliers**: Sourcing critical materials from a single vendor with no backups leaves you vulnerable to sudden supply chain crashes. Always pre-qualify secondary and tertiary suppliers.
*   **Hoarding excess inventory to avoid stockouts**: Storing massive piles of emergency inventory ties up working capital and increases warehouse and damage expenses. Balance inventory levels using EOQ.`;
      summaryChecklist = `*   Supply chains coordinate material, information, and financial transactions across companies.
*   The Bullwhip Effect refers to escalating inventory order swings caused by poor demand communication.
*   JIT operations optimize manufacturing efficiency by coordinating parts delivery exactly when needed.`;
    } else if (titleLower.includes("leadership") || titleLower.includes("human resource") || titleLower.includes("emotional")) {
      basicAnalogy = `Think of corporate leadership like conducting a world-class symphony orchestra. You don't play the instruments yourself, nor do you yell at musicians. Instead, you study each player's unique talent (employee selection), guide the performance tempo (situational leadership), ensure the woodwinds and brass sections listen to each other (cross-functional communication), and resolve conflicts smoothly when strings fall out of tune.`;
      techExplanation = `Strategic Human Resource Management aligns workforce development with long-term corporate goals. Leadership leverages psychological motivation theories, such as Herzberg's Two-Factor Theory (distinguishing hygiene factors like salary from actual motivators like recognition) and the Situational Leadership model (adapting directive and supportive behavior to employee task competence). Effective managers leverage emotional intelligence (EQ) competencies—self-awareness, self-regulation, empathy, and social skills—to direct teams through organizational transformations.`;
      codeSnippet = `Leadership Execution and Performance Review Model:
1. TALENT ACQUISITION: Align candidate competencies with corporate values.
2. SITUATIONAL DELEGATION: Adapt management styles based on team maturity and skills.
3. MOTIVATION PATHWAYS: Establish clear opportunities for recognition and career growth.
4. ACTIVE FEEDBACK: Conduct frequent, two-way performance evaluations.
5. CONFLICT RESOLUTION: De-escalate disputes using empathetic, active-listening protocols.`;
      mistakes = `*   **Micromanaging highly competent employees**: Constantly monitoring and checking details for experienced team members destroys trust and lowers motivation. Delegate authority to let skilled workers excel.
*   **Ignoring hygiene factors while expecting high performance**: Hoping to motivate employees with mission statements and recognition while paying below-market wages is ineffective. Hygiene factors must be fully satisfied first.`;
      summaryChecklist = `*   SHRM integrates human capital plans directly with organizational growth objectives.
*   Situational leadership requires managers to adapt supportive behaviors dynamically as teams learn.
*   High Emotional Intelligence (EQ) is vital to foster collaboration and navigate organizational changes.`;
    } else {
      basicAnalogy = `Think of corporate strategy like plotting out a long-term chess game. You don't just react to your opponent's last move. Instead, you study the entire board (market analysis), analyze your pieces' unique strengths (internal capabilities), anticipate where your opponent wants to attack (competitor forecasting), and plan a series of calculated moves to secure a permanent advantage.`;
      techExplanation = `Strategic Management coordinates an organization's resource allocations to achieve a sustainable competitive advantage. We leverage frameworks like SWOT Analysis (matching internal Strengths/Weaknesses with external Opportunities/Threats) and Porter's Five Forces (evaluating supplier power, buyer power, substitution threats, new entrants, and internal rivalry). Strategy establishes clear operational plans that align day-to-day work with the company's long-term vision, adapting to changing industry trends.`;
      codeSnippet = `Strategic Planning and Analysis Worksheet:
1. SWOT ASSESSMENT: Catalog internal capabilities and analyze external market conditions.
2. COMPETITIVE FORCES: Evaluate buyer power, supplier power, and competitive rivalry.
3. GOAL CASCADING: Establish high-level strategic objectives and break them into team KPIs.
4. RESOURCE ALLOCATION: Direct capital and team budgets to high-priority areas.
5. PROGRESS REVIEW: Review performance metrics quarterly to adapt to changing trends.`;
      mistakes = `*   **Drafting strategy documents that are never executed**: Building elaborate, complex strategic plans that sit on a shelf while the company continues business-as-usual operations is a common waste. Strategy must drive daily execution.
*   **Failing to differentiate from competitors**: Trying to excel at everything instead of choosing a clear direction (such as cost leadership or differentiation) leaves you stuck in the middle with no clear advantage.`;
      summaryChecklist = `*   Corporate strategy aligns internal company capabilities with external market conditions.
*   Porter's Five Forces highlights industry dynamics and threats to long-term profitability.
*   Durable strategic planning translates high-level corporate goals into clear, actionable team metrics.`;
    }
  } else {
    basicAnalogy = `Think of this topic like laying a solid foundation for a house. Before choosing the layout, painting the walls, or selecting furniture, you need to understand the underlying terrain, material standards, and rules of construction so your house stands strong for years to come.`;
    techExplanation = `Every technical system operates on core mathematical rules, state-machine conventions, and architectural designs. These principles separate concerns, manage processing resources, and keep workflows running smoothly. By breaking systems down into modular, testable blocks with clear inputs and outputs, developers can write self-contained features that are easy to build, update, and scale without causing regressions.`;
    codeSnippet = `\`\`\`javascript
// --- General Systems Demonstration ---
// 1. Defining a structured configuration
const config = {
  debugMode: false,
  maxConnections: 100,
  timeoutMs: 5000
};

// 2. Safe, isolated execution check
function processTask(taskId, data) {
  if (!taskId || !data) {
    throw new Error("Invalid task execution inputs");
  }
  console.log(\`Task \${taskId} initialized. Processing payload data...\\n\`);
  return { status: "PROCESSED", id: taskId };
}
\`\`\``;
    mistakes = `*   **Overcomplicating the initial setup**: Adding complex layers, redundant caches, and premature optimizations to a simple program makes it incredibly hard to read and debug. Always start with the simplest, cleanest code that meets your goals.
*   **Skipping comprehensive error checking**: Writing code that assumes everything will always work perfectly (happy-path coding) will cause the app to crash hard when given bad input or when the network drops. Always include robust try/catch blocks and friendly fallback messages.`;
    summaryChecklist = `*   A clean separation of concerns is the foundation of robust, scalable technical design.
*   Always start with the simplest, most direct solution to avoid over-engineering.
*   Incorporate detailed error handling and input checks to keep your systems stable and safe.`;
  }

  const notesMarkdown = `
### 🎓 Lecture Notes: ${specificTitle}

#### I. Core Concept Analogy
${basicAnalogy}

#### II. Technical Mechanics & Deep-Dive
${techExplanation}

#### III. Practical Lab Demonstration
Below is a clean, fully documented implementation demonstrating these principles in action:

${codeSnippet}

#### IV. Pitfalls & Anti-Patterns to Avoid
When working with these patterns, developers must remain vigilant against common mistakes:
${mistakes}

#### V. Lesson Review Checklist
Use this targeted checklist to self-assess your comprehension before advancing:
${summaryChecklist}
`;

  return `---
title: "${specificTitle}"
module: "${moduleTitle}"
course: "${courseTitle}"
---

# Lesson ${lessonIndex}: ${specificTitle}

${notesMarkdown}
`;
}
// Dynamically generates 20 MCQs for a module based on its actual lessons/topics to ensure zero repetitions
export function generateModuleQuestions(
  courseTitle: string,
  moduleTitle: string,
  moduleId: string
): Question[] {
  const seed = stringHash(courseTitle + "_" + moduleTitle);
  const questions: Question[] = [];

  // Extract moduleNum from moduleId (e.g. "mod-course-id-2" -> 2)
  const parts = moduleId.split("-");
  const moduleNumStr = parts[parts.length - 1];
  const moduleNum = parseInt(moduleNumStr, 10) || 1;

  // Let's get the Topic A and Topic B, then their subtopics
  const { topicA, topicB } = getTopicsForModule(moduleTitle);
  const catA = getCategoryPair(topicA, courseTitle);
  const catB = getCategoryPair(topicB, courseTitle);
  
  const subtopicA1 = getSubtopicsForTopic(topicA, catA).subtopic1;
  const subtopicA2 = getSubtopicsForTopic(topicA, catA).subtopic2;
  const subtopicB1 = getSubtopicsForTopic(topicB, catB).subtopic1;
  const subtopicB2 = getSubtopicsForTopic(topicB, catB).subtopic2;

  const topics = [subtopicA1, subtopicA2, subtopicB1, subtopicB2];

  // For each of the 4 subtopics, we generate highly specific questions
  topics.forEach((topicName, topicIdx) => {
    const questionsCount = (topicIdx === 0 || topicIdx === 2) ? 3 : 2;

    const qTemplates = [
      {
        q: `Which of the following best defines the primary objective of "${topicName}"?`,
        a: `To establish a reliable, high-integrity standard that manages memory state, secures processing pipelines, and organizes execution logic efficiently.`,
        b: `To bypass standard compilation assertions and execute unoptimized code fragments synchronously.`,
        c: `To store sensitive administration passwords inside public, clear-text browser session variables.`,
        d: `To force the browser to reload its memory cache and clear connection states on every single request.`,
        exp: `Proper configuration of "${topicName}" ensures that resources are allocated efficiently and system execution pathways remain secure and predictable.`
      },
      {
        q: `What is the principal technical advantage of integrating "${topicName}" in live production environments?`,
        a: `It significantly decreases execution latency, boosts overall concurrent throughput, and prevents data race conditions under extreme traffic.`,
        b: `It allows the backend application to run without consuming any CPU, RAM, or hosting container budget.`,
        c: `It eliminates the need for secure API gateways by exposing database ports directly to public clients.`,
        d: `It guarantees that the development server runs on non-standard ports to bypass security scans.`,
        exp: `The implementation of "${topicName}" provides decoupled execution boundaries that help systems handle parallel requests smoothly without resource starvation.`
      },
      {
        q: `When designing or managing systems that utilize "${topicName}", which scenario is considered a severe operational anti-pattern?`,
        a: `Failing to isolate execution scopes, which exposes private state variables and causes unexpected mutability bugs.`,
        b: `Enforcing strict named imports, strict type assertions, and locking dependency packages inside a lockfile.`,
        c: `Adding robust global try/catch error handling and configuring automated CPU alerts.`,
        d: `Restricting database read/write queries to a secure, server-side REST API proxy.`,
        exp: `Isolating scopes and managing state immutability are vital secure-coding standards that protect "${topicName}" from race conditions and memory leaks.`
      }
    ];

    const selectedTemplates = qTemplates.slice(0, questionsCount);

    selectedTemplates.forEach((tpl, tplIdx) => {
      const qIdx = topicIdx * 3 + tplIdx + 1;
      const qId = `q-mod-${moduleId}-${topicIdx}-${tplIdx + 1}`;
      
      const originalOptions = [tpl.a, tpl.b, tpl.c, tpl.d];
      const correctVal = originalOptions[0];
      const shuffledOptions = [...originalOptions];

      const seedVal = stringHash(moduleId + "_qopts_" + qId);
      const targetIdx = seedVal % 4;
      if (targetIdx !== 0) {
        const otherVal = shuffledOptions[targetIdx];
        shuffledOptions[targetIdx] = correctVal;
        shuffledOptions[0] = otherVal;
      }

      questions.push({
        id: qId,
        text: tpl.q,
        options: shuffledOptions,
        correctOptionIndex: targetIdx,
        explanation: tpl.exp
      } as any);
    });
  });

  return questions;
}

export function getSpecificTopicTitle(
  courseTitle: string,
  moduleName: string,
  topicKeyword: string,
  moduleNum: number,
  lessonNum: number
): string {
  const normMod = moduleName.toLowerCase();
  
  // Mappings of keywords inside module names to 10 specific topics
  if (normMod.includes("python")) {
    const topics = [
      "Python Setup & Interpreter Mechanics",
      "Primitive Data Types & Control Structures",
      "Functional Programming & Scope Rules",
      "Object-Oriented Principles in Python",
      "Advanced List Comprehensions & Generators",
      "Handling File I/O and System Commands",
      "NumPy Vectorization & Array Operations",
      "Pandas DataFrames & Series Transformations",
      "Package Management with pip & Virtualenvs",
      "Debugging, Unit Testing & Performance Tuning"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }
  
  if (normMod.includes("javascript") || normMod.includes(" js") || normMod.startsWith("js ")) {
    const topics = [
      "JS Engine & Execution Context",
      "Variables, Scope & Closures",
      "Asynchronous Programming & Promises",
      "DOM Manipulation & Event Loop",
      "ES6+ Modern Syntax & Features",
      "Object Prototypes & Inheritance",
      "Fetch API & Network Requests",
      "Error Handling & Debugging",
      "Performance Optimization Techniques",
      "Modern JS Build Tooling"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("react")) {
    const topics = [
      "React Architecture & Virtual DOM",
      "JSX & Rendering Principles",
      "State & Props Management",
      "Hooks Deep Dive (useState, useEffect)",
      "Custom Hooks & Logic Reuse",
      "Context API & Global State",
      "React Router & Navigation",
      "Forms & Validation Workflows",
      "Performance Tuning & Memoization",
      "Testing Components & Best Practices"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("html")) {
    const topics = [
      "HTML5 Semantic Tags & Layout",
      "Document Object Model (DOM) Tree",
      "Attributes, Metadata & Head Tag",
      "Form Elements & Validation",
      "Media Elements (Audio/Video/Canvas)",
      "Web Accessibility & ARIA Roles",
      "SEO Best Practices & Crawlability",
      "SVG Vectors & Graphics Integrations",
      "Storage APIs (Local/Session Storage)",
      "Web Components & Custom Elements"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("css") || normMod.includes("tailwind")) {
    const topics = [
      "CSS Selectors & Cascade Precedence",
      "The CSS Box Model & Margins",
      "Flexbox Layout Configurations",
      "CSS Grid Gridlines & Tracks",
      "Responsive Media Queries",
      "CSS Variables & Tailwind Systems",
      "Transitions, Transforms & Keyframes",
      "Typography & Web Font Loading",
      "Advanced Layout Centering",
      "CSS Performance & Paint Lifecycle"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("node")) {
    const topics = [
      "Node.js Runtime & V8 Engine",
      "The Event Loop & Event Emitters",
      "File System API & Buffer Operations",
      "Streams & Pipe Pipelines",
      "HTTP/HTTPS Server Mechanics",
      "Package Management with npm/yarn",
      "Environment Configuration Best Practices",
      "Process Management & Cluster Module",
      "Asynchronous Error Handling",
      "Performance Monitoring & Memory Leaks"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("express")) {
    const topics = [
      "Express Server Routing Mechanics",
      "Request & Response Paradigms",
      "Custom Middleware Construction",
      "JSON Payload Parsing & CORS Rules",
      "JWT Authentication & Session Management",
      "API Versioning & Route Splitting",
      "Database Integration Pipelines",
      "Global Error Handling Middlewares",
      "Rate Limiting & Security Hardening",
      "Unit Testing Express Routes"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("database") || normMod.includes("mongodb") || normMod.includes("sql") || normMod.includes("mongoose") || normMod.includes("postgres") || normMod.includes("drizzle")) {
    const topics = [
      "Database Paradigms: SQL vs NoSQL",
      "Relational Schema Design & Keys",
      "SQL Queries & Join Operations",
      "NoSQL Document Structure Design",
      "Indexing & Query Performance Tuning",
      "Transactions, ACID & Concurrency",
      "ORM/ODM Integration (Mongoose/Drizzle)",
      "Data Migrations & Schema Evolution",
      "Backup, Restore & Disaster Recovery",
      "Secure Database Authentication Rules"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("security") || normMod.includes("auth") || normMod.includes("crypt") || normMod.includes("owasp")) {
    const topics = [
      "Auth Flow Architectures & Patterns",
      "Hashing Passwords & Salt Mechanics",
      "JWT Tokens vs Session Cookies",
      "OAuth2 & Third-Party Integrations",
      "Role-Based Access Control (RBAC)",
      "HTTPS Protocols & SSL Handshakes",
      "CORS & Content Security Policies",
      "Preventing SQL Injections & XSS Attacks",
      "Data Encryption at Rest & In Transit",
      "Security Auditing & Threat Modeling"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("deployment") || normMod.includes("devops") || normMod.includes("ci/cd") || normMod.includes("git") || normMod.includes("docker") || normMod.includes("kubernetes")) {
    const topics = [
      "Deployment Platforms (Vercel, Heroku, VPS)",
      "Static Hosting vs Server-Side Runtimes",
      "Environment Variable Management",
      "Docker Containerization Basics",
      "Kubernetes Pods & Service Routing",
      "CI/CD Pipeline Design & Automation",
      "Log Analysis & Diagnostics Logging",
      "Horizontal Scaling & Load Balancers",
      "SSL Certification & Domain Routing",
      "System Health Monitoring & Alerts"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("ui") || normMod.includes("ux") || normMod.includes("design") || normMod.includes("wirefram") || normMod.includes("prototype")) {
    const topics = [
      "UI/UX Design Process & Methodology",
      "User Research & Cognitive Heuristics",
      "Information Architecture & Sitemaps",
      "Low-Fidelity Sketching & Wireframing",
      "Typography Scales & Pairings",
      "Color Theory & Palette Design Systems",
      "High-Fidelity Component Prototyping",
      "Interaction Design & CSS Motion",
      "Usability Testing & Feedback Loops",
      "Design Handoff & Asset Optimization"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("ai") || normMod.includes("machine learning") || normMod.includes("neural") || normMod.includes("predict") || normMod.includes("deep learning") || normMod.includes("model")) {
    const topics = [
      "Linear Algebra Foundations for Data Matrices",
      "Cost Function Optimization & Gradient Descent",
      "Backpropagation Mechanisms in Neural Networks",
      "Data Preprocessing & Feature Engineering",
      "Supervised Learning Regression Models",
      "Unsupervised Clustering & PCA",
      "Natural Language Processing (NLP)",
      "Computer Vision & Convolutional Networks",
      "Reinforcement Learning Core Principles",
      "Deploying Models to Production APIs"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("cybersecurity") || normMod.includes("cyber") || normMod.includes("network security") || normMod.includes("compliance") || normMod.includes("vulnerab")) {
    const topics = [
      "Cyber Threat Landscape & Vectors",
      "Network Traffic Sniffing & Firewalls",
      "Symmetric vs Asymmetric Cryptography",
      "Authentication & Identity Management",
      "OS Hardening & Privilege Levels",
      "Web App Vulnerabilities (OWASP Top 10)",
      "Incident Response & Playbooks",
      "Cloud Infrastructure Security",
      "Risk Mitigation & Compliance Audits",
      "SIEM Logging & Security Operations"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  if (normMod.includes("business") || normMod.includes("management") || normMod.includes("leadership") || normMod.includes("finance") || normMod.includes("strategy")) {
    const topics = [
      "Organizational Strategy & Corporate Goals",
      "Operational Efficiency & Value Chains",
      "Financial Statements & Cost Accounting",
      "Capital Budgeting & Resource Allocation",
      "Strategic Marketing & Brand Positioning",
      "Human Resource Dynamics & Leadership",
      "Project Management & Agile Operations",
      "Risk Management & Regulatory Audits",
      "Digital Transformation & Business Analytics",
      "Corporate Governance & Ethical Decision Making"
    ];
    return topics[(lessonNum - 1) % topics.length];
  }

  // Fallbacks based on the standard topic keyword
  if (topicKeyword === "Introduction") {
    return `Introduction to ${moduleName}`;
  } else if (topicKeyword === "Core Concepts") {
    return `Core Concepts & Foundational Pillars`;
  } else if (topicKeyword === "Architecture/Components") {
    return `Architectural Blueprints & Components`;
  } else if (topicKeyword === "Types") {
    return `Structural Classifications and Typologies`;
  } else if (topicKeyword === "Workflow") {
    return `Lifecycle, Execution Flow & Process Workflows`;
  } else if (topicKeyword === "Advantages") {
    return `Strategic Advantages & Value Proposition`;
  } else if (topicKeyword === "Limitations") {
    return `Operational Constraints & Boundary Limits`;
  } else if (topicKeyword === "Best Practices") {
    return `Industry Best Practices & Secure Patterns`;
  } else if (topicKeyword === "Common Mistakes") {
    return `Anti-Patterns, Pitfalls & Common Mistakes`;
  } else {
    return `Comprehensive Summary & Capstone Review`;
  }
}

// Builds the modules list dynamically for any course title
export function getEnrichedModulesForCourse(
  courseId: string,
  courseTitle: string
): Module[] {
  // Check if we have a specified list of modules for this title (case-insensitive or exact)
  let rawModNames = COURSE_MODULES_MAP[courseTitle];
  if (!rawModNames) {
    // Attempt case-insensitive or partial title match
    const foundKey = Object.keys(COURSE_MODULES_MAP).find(
      key => key.toLowerCase() === courseTitle.toLowerCase() || courseTitle.toLowerCase().includes(key.toLowerCase())
    );
    if (foundKey) {
      rawModNames = COURSE_MODULES_MAP[foundKey];
    }
  }

  // If still no matches, generate dynamic modules
  if (!rawModNames) {
    const isBusiness = courseTitle.includes("Executive Diploma") || courseTitle.includes("Management");
    if (isBusiness) {
      rawModNames = [
        "Business Foundations & Strategy",
        "Operations & Resource Management",
        "Organizational Leadership & Dynamics",
        "Financial Decision Making",
        "Strategic Marketing & Analysis",
        "Data Analytics & Performance Metrics",
        "Project Lifecycle & Risk Audits",
        "Human Capital Development",
        "Enterprise Governance & Ethics",
        "Supply Chain Coordination",
        "Digital Transformation Trends",
        "Capstone Review & Case Analysis"
      ];
    } else {
      rawModNames = [
        "Systems Architecture & Principles",
        "Core Development Paradigms",
        "Database Design & State Tracking",
        "Security, Auth & Compliance",
        "Scalability, Performance & Caching",
        "Interactive Interface Construction",
        "Asynchronous Runtimes & Pipelines",
        "Testing, Debugging & QA Audits",
        "Deployment, Orchestration & DevOps",
        "Advanced Patterns & Deep Dive",
        "Monitoring, Analytics & Operations",
        "Comprehensive Course Capstone"
      ];
    }
  } else {
    // Copy the original array to prevent mutations of COURSE_MODULES_MAP keys
    rawModNames = [...rawModNames];
  }

  // Ensure every course has exactly 10 to 12 modules as requested
  const targetModuleCount = Math.min(Math.max(rawModNames.length, 10), 12);

  // Pad to targetModuleCount if it has fewer modules
  if (rawModNames.length < targetModuleCount) {
    const extraModules = [
      "Advanced Scaling & High Availability",
      "Security Auditing & Threat Mitigation",
      "System Performance & Caching Latency",
      "Production Infrastructure & Orchestration",
      "CI/CD Pipeline Automation",
      "Enterprise Monitoring & Sentry Logs",
      "State Management & Memory Optimization",
      "Capstone Portfolio Development"
    ];
    let extraIdx = 0;
    while (rawModNames.length < targetModuleCount && extraIdx < extraModules.length) {
      const nextMod = extraModules[extraIdx];
      if (!rawModNames.includes(nextMod)) {
        rawModNames.push(nextMod);
      }
      extraIdx++;
    }
    let padNum = 1;
    while (rawModNames.length < targetModuleCount) {
      rawModNames.push(`Advanced Concepts Mastery Part ${padNum}`);
      padNum++;
    }
  } else if (rawModNames.length > targetModuleCount) {
    rawModNames = rawModNames.slice(0, targetModuleCount);
  }

  // Map module names into highly detailed Module objects with 4 lessons each!
  return rawModNames.map((modName, modIdx) => {
    const moduleNum = modIdx + 1;
    const moduleId = `mod-${courseId}-${moduleNum}`;

    const customCourse = courseContent[courseId];
    const customModule = customCourse?.modules[modIdx];

    // We split modName to Topic A and Topic B
    const { topicA, topicB } = getTopicsForModule(modName);
    const categoryIdA = getCategoryPair(topicA, courseTitle);
    const categoryIdB = getCategoryPair(topicB, courseTitle);

    const subtopicNames = [
      getSubtopicsForTopic(topicA, categoryIdA).subtopic1,
      getSubtopicsForTopic(topicA, categoryIdA).subtopic2,
      getSubtopicsForTopic(topicB, categoryIdB).subtopic1,
      getSubtopicsForTopic(topicB, categoryIdB).subtopic2
    ];

    const lessons: Lesson[] = subtopicNames.map((subtopic, topicIdx) => {
      const lessonNum = topicIdx + 1;
      const lessonId = `${courseId}-m${moduleNum}-l${lessonNum}`;
      const topicTitle = `${moduleNum}.${lessonNum} ${subtopic}`;
      const durationSeconds = 300 + (topicIdx * 60) + (modIdx * 10); // 5 to 15 mins

      const isVideo = lessonNum % 2 === 1;
      let videoId: string | undefined = undefined;
      let videoUrl: string | undefined = undefined;
      let overriddenDurationSeconds = durationSeconds;

      if (isVideo) {
        if (customModule?.parts && customModule.parts.length > 0) {
          const partIdx = Math.floor(topicIdx / 2) % customModule.parts.length;
          const part = customModule.parts[partIdx];
          if (part) {
            videoId = part.videoId;
            videoUrl = `https://www.youtube.com/embed/${part.videoId}`;
            overriddenDurationSeconds = part.durationSeconds || durationSeconds;
          }
        }
      }

      return {
        id: lessonId,
        title: topicTitle,
        type: isVideo ? 'video' : 'article',
        duration: `${Math.round(overriddenDurationSeconds / 60)} min`,
        durationSeconds: overriddenDurationSeconds,
        content: generateTopicContent(courseTitle, modName, subtopic, lessonNum),
        videoId,
        videoUrl
      };
    });

    // Generate Module Quiz with 10 MCQs
    let quizQuestions: Question[] = [];
    if (customModule?.questions && customModule.questions.length > 0) {
      quizQuestions = customModule.questions.slice(0, 10).map((tq: any) => {
        const optionsArray = [tq.options.A, tq.options.B, tq.options.C, tq.options.D];
        const correctOptionIndex = ['A', 'B', 'C', 'D'].indexOf(tq.correct);
        return {
          id: tq.id,
          text: tq.question,
          options: optionsArray,
          correctOptionIndex: correctOptionIndex === -1 ? 0 : correctOptionIndex
        };
      });
    } else {
      quizQuestions = generateModuleQuestions(courseTitle, modName, moduleId);
    }

    const quiz: Quiz = {
      id: `quiz-${moduleId}`,
      title: `${modName} Practice Assessment`,
      durationMinutes: 15,
      passingPercentage: 70,
      questions: quizQuestions
    };

    return {
      id: moduleId,
      title: `Module ${moduleNum}: ${modName}`,
      description: `Deep-dive study into ${modName}. This curriculum unit contains 4 rigorous lessons, dynamic theory outlines, professional troubleshooting guides, and a comprehensive 10-question competency exam.`,
      lessons,
      quiz
    };
  });
}
