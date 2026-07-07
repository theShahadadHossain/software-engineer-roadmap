// Backend Engineer Roadmap Data
// All phases, sections, tasks, projects, skills, milestones.

export type Task = { id: string; label: string };
export type Section = { id: string; title: string; tasks: Task[] };
export type Phase = {
  id: string;
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  timeframe: string;
  goal: string;
  emoji: string;
  color: string;
  milestone?: string;
  sections: Section[];
};

const mk = (prefix: string, arr: string[]): Task[] =>
  arr.map((label, i) => ({ id: `${prefix}-${i}`, label }));

export const phases: Phase[] = [
  {
    id: "phase-0",
    slug: "phase-0",
    order: 0,
    title: "Phase 0 — Foundations",
    subtitle: "Programming + CS + Git + Linux",
    timeframe: "0–2 Months",
    goal: "Become comfortable with programming and the web.",
    emoji: "🌱",
    color: "emerald",
    sections: [
      {
        id: "p0-cs",
        title: "Computer Science",
        tasks: mk("p0-cs", [
          "How the Internet works",
          "Client vs Server",
          "HTTP / HTTPS",
          "DNS",
          "Browser basics",
          "REST API",
          "JSON",
        ]),
      },
      {
        id: "p0-prog",
        title: "Programming",
        tasks: mk("p0-prog", [
          "JavaScript (ES6+)",
          "TypeScript",
          "Git",
          "GitHub",
          "VS Code",
          "Terminal",
          "Linux basics",
        ]),
      },
    ],
  },
  {
    id: "phase-1",
    slug: "phase-1",
    order: 1,
    title: "Phase 1 — Backend Development Fundamentals",
    subtitle: "Node.js + Express + PostgreSQL + Prisma",
    timeframe: "2–5 Months",
    goal: "Become capable of building backend applications.",
    emoji: "⚙️",
    color: "sky",
    sections: [
      { id: "p1-node", title: "Node.js", tasks: mk("p1-node", ["Event Loop","File System","Modules","Async Programming","Streams"]) },
      { id: "p1-express", title: "Express.js", tasks: mk("p1-express", ["Routing","Middleware","Controllers","Error Handling","Validation","Logging"]) },
      { id: "p1-db", title: "Database", tasks: mk("p1-db", ["PostgreSQL","SQL","Relationships","Indexes","Prisma ORM"]) },
      { id: "p1-auth", title: "Authentication", tasks: mk("p1-auth", ["JWT","Password Hashing","Cookies","Sessions","RBAC"]) },
      { id: "p1-tools", title: "Tools", tasks: mk("p1-tools", ["Postman","Swagger/OpenAPI","Environment Variables"]) },
      { id: "p1-proj", title: "Projects", tasks: mk("p1-proj", ["Authentication API","Blog API","Notes API","Inventory API"]) },
    ],
  },
  {
    id: "phase-2",
    slug: "phase-2",
    order: 2,
    title: "Phase 2 — Job Ready",
    subtitle: "NestJS + Docker + Testing + Deployment",
    timeframe: "5–8 Months",
    goal: "Prepare for the first Junior Backend Developer job. Stop learning new tech and focus on writing better code.",
    emoji: "🎯",
    color: "violet",
    milestone: "Unlocks Junior Backend Developer",
    sections: [
      { id: "p2-nest", title: "NestJS", tasks: mk("p2-nest", ["Modules","Controllers","Providers","Dependency Injection","Guards","Pipes","Interceptors"]) },
      { id: "p2-test", title: "Testing", tasks: mk("p2-test", ["Jest","Unit Testing","Integration Testing"]) },
      { id: "p2-docker", title: "Docker", tasks: mk("p2-docker", ["Docker","Docker Compose"]) },
      { id: "p2-deploy", title: "Deployment", tasks: mk("p2-deploy", ["Linux VPS","Nginx basics","PM2","GitHub Actions basics"]) },
      { id: "p2-proj", title: "Projects", tasks: mk("p2-proj", ["E-commerce Backend","Booking System","CRM API","File Upload System"]) },
      { id: "p2-interview", title: "First Job Interview Readiness", tasks: mk("p2-interview", ["JavaScript","TypeScript","Node.js","Express","NestJS","PostgreSQL","SQL","Prisma","REST APIs","Authentication","Git","Docker basics","Linux basics"]) },
    ],
  },
  {
    id: "phase-3",
    slug: "phase-3",
    order: 3,
    title: "Phase 3 — Professional Engineer",
    subtitle: "Clean Code + AWS + Redis + CI/CD",
    timeframe: "Year 1–2",
    goal: "Become a strong Mid-Level Engineer.",
    emoji: "🚀",
    color: "cyan",
    sections: [
      { id: "p3-swe", title: "Software Engineering", tasks: mk("p3-swe", ["Clean Code","SOLID","Design Patterns","Refactoring","Code Reviews"]) },
      { id: "p3-be", title: "Backend", tasks: mk("p3-be", ["Redis","Caching","Pagination","Search","File Storage","Email Services"]) },
      { id: "p3-cloud", title: "Cloud", tasks: mk("p3-cloud", ["AWS EC2","AWS S3","AWS RDS","IAM"]) },
      { id: "p3-devops", title: "DevOps", tasks: mk("p3-devops", ["Docker (Advanced)","CI/CD","Nginx","Monitoring basics"]) },
      { id: "p3-proj", title: "Projects", tasks: mk("p3-proj", ["SaaS Backend","Multi-tenant Application","Notification System","Payment System"]) },
    ],
  },
  {
    id: "phase-4",
    slug: "phase-4",
    order: 4,
    title: "Phase 4 — Mid-Level Engineer",
    subtitle: "Architecture + Security + Messaging + Monitoring",
    timeframe: "Year 2–3",
    goal: "Become qualified for enterprise companies.",
    emoji: "🏛",
    color: "amber",
    milestone: "Unlocks Mid-Level Backend Developer",
    sections: [
      { id: "p4-arch", title: "Architecture", tasks: mk("p4-arch", ["Clean Architecture","Hexagonal Architecture","Repository Pattern","CQRS","Event-Driven Design"]) },
      { id: "p4-db", title: "Databases", tasks: mk("p4-db", ["Query Optimization","Transactions","Database Scaling","Read Replicas"]) },
      { id: "p4-infra", title: "Infrastructure", tasks: mk("p4-infra", ["Redis","RabbitMQ","Kafka (Basics)"]) },
      { id: "p4-sec", title: "Security", tasks: mk("p4-sec", ["OWASP Top 10","Rate Limiting","CSRF","XSS","SQL Injection Prevention"]) },
      { id: "p4-mon", title: "Monitoring", tasks: mk("p4-mon", ["Prometheus","Grafana","Logging","Sentry"]) },
    ],
  },
  {
    id: "phase-5",
    slug: "phase-5",
    order: 5,
    title: "Phase 5 — Senior Backend Skills",
    subtitle: "Distributed Systems + Kubernetes + Scalability",
    timeframe: "Year 3–4",
    goal: "Think beyond writing code and learn how to build reliable systems.",
    emoji: "🧭",
    color: "rose",
    milestone: "Unlocks Senior Backend Engineer",
    sections: [
      { id: "p5-ds", title: "Distributed Systems", tasks: mk("p5-ds", ["CAP Theorem","Eventual Consistency","Idempotency","Retry Patterns","Distributed Caching"]) },
      { id: "p5-scale", title: "Scalability", tasks: mk("p5-scale", ["Load Balancing","Horizontal Scaling","Vertical Scaling","CDN","Reverse Proxy"]) },
      { id: "p5-k8s", title: "Kubernetes", tasks: mk("p5-k8s", ["Pods","Deployments","Services","ConfigMaps","Ingress"]) },
      { id: "p5-sd", title: "System Design", tasks: mk("p5-sd", ["URL Shortener","Chat System","YouTube","Uber","Netflix","Banking System"]) },
    ],
  },
  {
    id: "phase-6",
    slug: "phase-6",
    order: 6,
    title: "Phase 6 — Big Tech Preparation",
    subtitle: "Advanced DSA + System Design + Interview Prep",
    timeframe: "Year 4+",
    goal: "Prepare for Big Tech and Enterprise companies.",
    emoji: "🏆",
    color: "fuchsia",
    milestone: "Unlocks Big Tech / Enterprise Engineer",
    sections: [
      { id: "p6-dsa", title: "Data Structures", tasks: mk("p6-dsa", ["Arrays","Strings","Linked Lists","Stacks","Queues","Hash Tables","Trees","Heaps","Graphs","Tries"]) },
      { id: "p6-algo", title: "Algorithms", tasks: mk("p6-algo", ["Sorting","Binary Search","Recursion","Backtracking","Greedy","Dynamic Programming","Graph Algorithms"]) },
      { id: "p6-sd", title: "System Design", tasks: mk("p6-sd", ["High-Level Design","Low-Level Design","Distributed Systems","Scalability","Concurrency"]) },
      { id: "p6-int", title: "Interview Preparation", tasks: mk("p6-int", ["LeetCode (300–500 quality problems)","Mock Interviews","Behavioral Interviews","Resume Optimization"]) },
    ],
  },
];

export const careerStages = [
  { id: "student", label: "Student", unlockPhase: -1 },
  { id: "junior", label: "Junior Backend Developer", unlockPhase: 2 },
  { id: "mid", label: "Mid-Level Backend Developer", unlockPhase: 4 },
  { id: "senior", label: "Senior Backend Engineer", unlockPhase: 5 },
  { id: "bigtech", label: "Big Tech / Enterprise Engineer", unlockPhase: 6 },
];

// Topic categories aggregate task IDs from across phases (best-effort grouping).
export type TopicCategory = { id: string; title: string; emoji: string; description: string; taskIds: string[]; extra?: string[] };

const all = (sectionId: string) => {
  for (const p of phases) for (const s of p.sections) if (s.id === sectionId) return s.tasks.map(t => t.id);
  return [];
};

export const topics: TopicCategory[] = [
  { id: "cs", title: "Computer Science", emoji: "📚", description: "Core CS foundations for backend engineers.", taskIds: [...all("p0-cs")], extra: ["Operating Systems","Compilers","Concurrency Models","Memory Management"] },
  { id: "dsa", title: "Data Structures & Algorithms", emoji: "🧠", description: "Problem solving for interviews and daily work.", taskIds: [...all("p6-dsa"), ...all("p6-algo")] },
  { id: "database", title: "Database Engineering", emoji: "🗄", description: "From SQL basics to distributed databases.", taskIds: [...all("p1-db"), ...all("p4-db")] },
  { id: "cloud", title: "Cloud Engineering", emoji: "☁️", description: "Deploying and scaling on the cloud.", taskIds: [...all("p3-cloud")], extra: ["AWS Lambda","CloudFront","Route53","Terraform","VPC"] },
  { id: "devops", title: "DevOps", emoji: "🐳", description: "Automation, deployment and reliability.", taskIds: [...all("p2-docker"), ...all("p2-deploy"), ...all("p3-devops")] },
  { id: "architecture", title: "Software Architecture", emoji: "🏛", description: "How to design maintainable systems.", taskIds: [...all("p3-swe"), ...all("p4-arch")] },
  { id: "security", title: "Security", emoji: "🔒", description: "Protect your systems and users.", taskIds: [...all("p4-sec")], extra: ["TLS deep dive","Secrets management","Zero Trust","JWT pitfalls"] },
  { id: "performance", title: "Performance", emoji: "⚡", description: "Make things fast and efficient.", taskIds: [...all("p3-be"), ...all("p5-scale")] },
  { id: "testing", title: "Testing", emoji: "🧪", description: "Ship with confidence.", taskIds: [...all("p2-test")], extra: ["E2E Testing","Load Testing","Contract Testing","Test Doubles"] },
  { id: "networking", title: "Networking", emoji: "📡", description: "How machines talk to each other.", taskIds: [...all("p0-cs")], extra: ["TCP/IP","UDP","WebSockets","gRPC","HTTP/2 & HTTP/3"] },
  { id: "linux", title: "Linux", emoji: "💻", description: "The OS of servers.", taskIds: [], extra: ["Shell scripting","Processes & signals","Systemd","File permissions","Package managers","Networking tools"] },
  { id: "git", title: "Git & GitHub", emoji: "📂", description: "Version control done right.", taskIds: [], extra: ["Branching strategies","Rebasing","Cherry-pick","Pull requests","GitHub Actions","Code review"] },
  { id: "frontend", title: "Frontend Support Skills", emoji: "🎨", description: "Enough frontend to be dangerous.", taskIds: [], extra: ["HTML","CSS","React basics","REST clients","Auth flows on the client"] },
];

export const projects = [
  { id: "proj-auth", name: "Authentication API", phase: "phase-1" },
  { id: "proj-blog", name: "Blog API", phase: "phase-1" },
  { id: "proj-notes", name: "Notes API", phase: "phase-1" },
  { id: "proj-inventory", name: "Inventory API", phase: "phase-1" },
  { id: "proj-ecom", name: "E-commerce Backend", phase: "phase-2" },
  { id: "proj-booking", name: "Booking System", phase: "phase-2" },
  { id: "proj-crm", name: "CRM API", phase: "phase-2" },
  { id: "proj-upload", name: "File Upload System", phase: "phase-2" },
  { id: "proj-saas", name: "SaaS Backend", phase: "phase-3" },
  { id: "proj-multitenant", name: "Multi-tenant Application", phase: "phase-3" },
  { id: "proj-notif", name: "Notification System", phase: "phase-3" },
  { id: "proj-payment", name: "Payment System", phase: "phase-3" },
];

export const skills = [
  { id: "programming", name: "Programming", taskIds: [...all("p0-prog")] },
  { id: "backend", name: "Backend", taskIds: [...all("p1-node"), ...all("p1-express"), ...all("p3-be")] },
  { id: "database", name: "Database", taskIds: [...all("p1-db"), ...all("p4-db")] },
  { id: "cloud", name: "Cloud", taskIds: [...all("p3-cloud")] },
  { id: "devops", name: "DevOps", taskIds: [...all("p2-docker"), ...all("p2-deploy"), ...all("p3-devops")] },
  { id: "architecture", name: "Architecture", taskIds: [...all("p4-arch")] },
  { id: "sysdesign", name: "System Design", taskIds: [...all("p5-sd"), ...all("p6-sd")] },
  { id: "dsa", name: "DSA", taskIds: [...all("p6-dsa"), ...all("p6-algo")] },
  { id: "security", name: "Security", taskIds: [...all("p4-sec")] },
  { id: "testing", name: "Testing", taskIds: [...all("p2-test")] },
  { id: "networking", name: "Networking", taskIds: [...all("p0-cs")] },
  { id: "linux", name: "Linux", taskIds: [...all("p0-prog").filter(id => id.includes("p0-prog-6"))] },
  { id: "git", name: "Git", taskIds: [...all("p0-prog").filter(id => id.includes("p0-prog-2") || id.includes("p0-prog-3"))] },
  { id: "docker", name: "Docker", taskIds: [...all("p2-docker")] },
  { id: "aws", name: "AWS", taskIds: [...all("p3-cloud")] },
  { id: "nestjs", name: "NestJS", taskIds: [...all("p2-nest")] },
  { id: "postgresql", name: "PostgreSQL", taskIds: all("p1-db").slice(0, 4) },
];

export const allTaskIds: string[] = phases.flatMap(p => p.sections.flatMap(s => s.tasks.map(t => t.id)));

export const getPhase = (slug: string) => phases.find(p => p.slug === slug);
export const getTopic = (id: string) => topics.find(t => t.id === id);

export const findTaskLabel = (id: string): string => {
  for (const p of phases) for (const s of p.sections) for (const t of s.tasks) if (t.id === id) return t.label;
  return id;
};

export const totalTasks = allTaskIds.length;