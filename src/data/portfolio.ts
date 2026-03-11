export const personalInfo = {
  name: "Udhayakumar Rameshkumar",
  firstName: "Udhayakumar",
  lastName: "Rameshkumar",
  title: "Full Stack Developer",
  subtitle: "Golang & Python",
  email: "udhayaramesh96@gmail.com",
  phone: "+91 9791789429",
  location: "Thanjavur, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/udhayakumar-rameshkumar-udhaya/",
  summary:
    "Building scalable, high-performance distributed systems with Golang & Python. Expertise in microservices architecture & database optimization.",
};

export const roles = [
  "Full Stack Developer",
  "Golang Engineer",
  "Python Developer",
  "System Architect",
];

export const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "100K+", label: "Concurrent Users" },
  { value: "99.9%", label: "Uptime" },
  { value: "10M+", label: "Tasks Daily" },
];

export const techStack = [
  "Golang",
  "Python",
  "JavaScript",
  "React",
  "MongoDB",
  "PostgreSQL",
  "DynamoDB",
  "Docker",
  "Git",
];

export const experience = {
  role: "Full Stack Developer",
  company: "Inforios Software Technologies",
  period: "Nov 2022 \u2013 Present",
  location: "Thanjavur, Tamil Nadu",
  achievements: [
    {
      text: "Architected and developed high-performance microservices using Golang and Python, serving 100K+ concurrent users with 99.9% uptime and sub-100ms response times",
      metric: "100K+ users",
    },
    {
      text: "Optimized database queries and implemented caching strategies with MongoDB, reducing query execution time by 60% and improving overall system throughput by 45%",
      metric: "60% faster",
    },
    {
      text: "Designed and implemented RESTful APIs for seamless inter-service communication, reducing latency by 35% across distributed systems",
      metric: "35% less latency",
    },
    {
      text: "Led migration of monolithic applications to microservices architecture using Docker, improving deployment frequency by 70%",
      metric: "70% more deploys",
    },
    {
      text: "Implemented robust error handling, logging, and monitoring solutions using ELK stack and Prometheus, reducing MTTR by 50%",
      metric: "50% faster MTTR",
    },
    {
      text: "Mentored junior developers on best practices in Golang concurrency patterns, Python optimization techniques, and clean code principles",
      metric: null,
    },
    {
      text: "Drove technical excellence through code reviews, improving code quality metrics by 40%",
      metric: "40% quality boost",
    },
  ],
};

export const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "Golang", level: 95 },
      { name: "Python", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "HTML/CSS", level: 85 },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "GoFiber", level: 90 },
      { name: "FastAPI", level: 85 },
      { name: "React", level: 80 },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "DynamoDB", level: 80 },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Docker", level: 85 },
      { name: "Git", level: 85 },
      { name: "Jira", level: 80 },
      { name: "ELK Stack", level: 75 },
      { name: "Prometheus", level: 75 },
    ],
  },
  {
    title: "Concepts",
    skills: [
      { name: "System Design", level: 90 },
      { name: "Data Structures & Algorithms", level: 88 },
      { name: "Distributed Systems", level: 88 },
      { name: "Concurrency", level: 92 },
      { name: "Computational Thinking", level: 85 },
    ],
  },
];

export const projects = [
  {
    title: "Distributed Task Scheduling System",
    tags: ["Golang", "Goroutines", "Distributed Systems", "Horizontal Scaling"],
    description:
      "Built a scalable task scheduling platform using Golang with goroutines, handling 10M+ tasks daily with horizontal scaling capabilities. Implemented distributed locking mechanisms and queue management for reliable task execution.",
    highlights: [
      { value: "10M+", label: "Tasks/Day" },
      { value: "Horizontal", label: "Scaling" },
      { value: "Distributed", label: "Locking" },
    ],
  },
  {
    title: "Real-Time Analytics Pipeline",
    tags: ["Python", "Golang", "Data Processing", "Parallel Processing"],
    description:
      "Developed a high-throughput data processing pipeline using Python and Golang. Achieved 99.99% data accuracy and reduced processing time by 55% through parallel processing and optimization.",
    highlights: [
      { value: "99.99%", label: "Accuracy" },
      { value: "55%", label: "Faster" },
      { value: "Parallel", label: "Processing" },
    ],
  },
  {
    title: "Event Management & Ticketing System",
    tags: ["Golang", "Python", "MongoDB", "REST API"],
    description:
      "Built a comprehensive event management platform to handle event creation, ticketing, and attendee tracking. Features real-time ticket validation, QR-based check-in, and person-level tracking across multiple events with detailed analytics dashboards.",
    highlights: [
      { value: "Real-Time", label: "Tracking" },
      { value: "QR", label: "Check-In" },
      { value: "Multi", label: "Events" },
    ],
  },
  {
    title: "Coupon Solution Management System",
    tags: ["Golang", "MongoDB", "REST API", "Microservices"],
    description:
      "Developed a full-featured coupon management system for creating, distributing, and redeeming digital coupons at scale. Includes coupon validation, usage tracking, expiry management, and merchant-level analytics with fraud prevention mechanisms.",
    highlights: [
      { value: "Scalable", label: "Distribution" },
      { value: "Real-Time", label: "Validation" },
      { value: "Fraud", label: "Prevention" },
    ],
  },
  {
    title: "Maxims B2B Portal",
    tags: ["Golang", "PostgreSQL", "Docker", "FastAPI"],
    description:
      "Built a B2B portal for Maxims enabling seamless business-to-business transactions, order management, and partner onboarding. Features role-based access control, bulk order processing, automated invoicing, and real-time inventory synchronization.",
    highlights: [
      { value: "B2B", label: "Transactions" },
      { value: "Bulk", label: "Orders" },
      { value: "Real-Time", label: "Inventory" },
    ],
  },
];

export const caseStudy = {
  title: "Distributed Task Scheduling System",
  subtitle: "From Concept to 10M+ Daily Tasks",
  overview:
    "A deep dive into building a production-grade distributed task scheduler that handles 10M+ tasks daily with horizontal scaling. This case study documents the full lifecycle — from the initial problem to the architecture decisions, pivots, and final execution.",
  phases: [
    {
      phase: "Inspiration & Brief",
      label: "01",
      description:
        "Our monolithic cron-based scheduler was buckling under load — tasks were being dropped, retries were unreliable, and there was no visibility into failures. The brief was clear: build a distributed system that could handle 10x our current volume with zero task loss.",
      details: [
        "Audited existing scheduler: found 3-5% task drop rate during peak hours",
        "Interviewed backend team to map pain points and edge cases",
        "Defined success criteria: <0.01% drop rate, horizontal scaling, real-time monitoring",
      ],
      tools: ["Jira", "Confluence", "Prometheus"],
      color: "from-amber-500/20 to-orange-500/20",
    },
    {
      phase: "Research & Discovery",
      label: "02",
      description:
        "Spent two weeks researching distributed scheduling patterns, evaluating existing solutions, and benchmarking approaches. Studied how systems like Uber's Cherami and Airflow handle task distribution at scale.",
      details: [
        "Evaluated 4 open-source schedulers — none met our latency + consistency requirements",
        "Benchmarked message queue options: RabbitMQ vs Kafka vs custom Go channels",
        "Researched consensus algorithms for distributed locking (Raft, etcd-based)",
        "Mapped failure modes: network partitions, node crashes, duplicate execution",
      ],
      tools: ["Go Benchmarks", "Grafana", "Docker Compose"],
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      phase: "Architecture & Ideation",
      label: "03",
      description:
        "Designed a multi-layer architecture: a coordinator layer for task distribution, worker pools with goroutine-based execution, and a persistence layer for exactly-once delivery guarantees.",
      details: [
        "Whiteboarded 3 architecture options with the team — chose leader-follower pattern",
        "Designed the task lifecycle: PENDING → CLAIMED → RUNNING → COMPLETED/FAILED",
        "Planned sharding strategy: consistent hashing for task-to-worker assignment",
        "Created API contracts and inter-service communication protocols",
      ],
      tools: ["Excalidraw", "System Design Docs", "Go Interfaces"],
      color: "from-violet-500/20 to-purple-500/20",
    },
    {
      phase: "Prototyping & MVP",
      label: "04",
      description:
        "Built a working prototype in 3 weeks. Started with a single-node scheduler, then incrementally added distribution. Used Go's concurrency primitives heavily — goroutines for workers, channels for coordination.",
      details: [
        "Prototype v1: single-node with goroutine pool — proved the execution model",
        "Prototype v2: added distributed locking with etcd — validated consistency",
        "Load tested with 1M synthetic tasks — identified memory leak in task serialization",
        "Built a minimal dashboard for real-time task visibility",
      ],
      tools: ["Golang", "Goroutines", "etcd", "MongoDB"],
      color: "from-emerald-500/20 to-green-500/20",
    },
    {
      phase: "Feedback & Iteration",
      label: "05",
      description:
        "Deployed to staging and ran parallel execution alongside the old scheduler for 2 weeks. Feedback from the team led to a key pivot: we switched from pull-based to push-based task distribution for better load balancing.",
      details: [
        "Pull-based model caused hot-spots — fast workers starved while slow ones queued up",
        "Pivoted to push-based with weighted round-robin based on worker health scores",
        "Added dead letter queues for failed tasks after team flagged silent failures",
        "Implemented circuit breakers after discovering cascading timeout issues",
      ],
      tools: ["Prometheus", "Grafana", "ELK Stack", "Go pprof"],
      color: "from-rose-500/20 to-pink-500/20",
    },
    {
      phase: "Final Execution",
      label: "06",
      description:
        "Rolled out to production with a gradual traffic migration over 5 days. The system now handles 10M+ tasks daily across horizontally scaled worker nodes with sub-100ms scheduling latency.",
      details: [
        "Zero-downtime migration using feature flags and gradual traffic shifting",
        "Achieved <0.001% task drop rate — 50x improvement over the old system",
        "Horizontal scaling: auto-scales workers based on queue depth",
        "Full observability: real-time dashboards, alerting, and distributed tracing",
      ],
      tools: ["Docker", "Prometheus", "Grafana", "Go"],
      color: "from-amber-500/20 to-yellow-500/20",
    },
  ],
  outcome: {
    metrics: [
      { value: "10M+", label: "Tasks/Day" },
      { value: "<0.001%", label: "Drop Rate" },
      { value: "<100ms", label: "Latency" },
      { value: "50x", label: "Improvement" },
    ],
    lessons: [
      "Start with a single-node prototype to validate the core execution model before adding distribution complexity.",
      "Pull-based distribution isn't always better — push-based with health-aware routing solved our hot-spot problem.",
      "Parallel running alongside the old system for 2 weeks caught issues that no amount of load testing would have found.",
    ],
  },
};

export const education = {
  degree: "Master of Computer Applications (MCA)",
  institution: "A.V.V.M. Sri Pushpam College, Poondi",
  period: "Jun 2018 \u2013 Mar 2022",
  focusAreas: ["Computer Science", "Algorithms", "Data Structures", "System Design"],
};

export const certificateCategories = [
  {
    category: "Golang",
    certificates: [
      { title: "Golang", pdf: "/certificates/Golang.pdf" },
    ],
  },
  {
    category: "Fundamentals of Computing",
    certificates: [
      { title: "An Introduction to Interactive Programming in Python (Part 1)", pdf: "/certificates/Python/Fundamentals of Computing/An Introduction to Interactive Programming in Python (Part 1).pdf" },
      { title: "An Introduction to Interactive Programming in Python (Part 2)", pdf: "/certificates/Python/Fundamentals of Computing/An Introduction to Interactive Programming in Python (Part 2).pdf" },
      { title: "Principles of Computing (Part 1)", pdf: "/certificates/Python/Fundamentals of Computing/Principles of Computing (Part 1).pdf" },
      { title: "Principles of Computing (Part 2)", pdf: "/certificates/Python/Fundamentals of Computing/Principles of Computing (Part 2).pdf" },
      { title: "Algorithmic Thinking (Part 1)", pdf: "/certificates/Python/Fundamentals of Computing/Algorithmic Thinking (Part 1).pdf" },
      { title: "Algorithmic Thinking (Part 2)", pdf: "/certificates/Python/Fundamentals of Computing/Algorithmic Thinking (Part 2).pdf" },
    ],
  },
  {
    category: "Data Structures & Algorithms",
    certificates: [
      { title: "Algorithmic Toolbox", pdf: "/certificates/Python/Data Structures and Algorithms/Algorithmic Toolbox.pdf" },
      { title: "Data Structures", pdf: "/certificates/Python/Data Structures and Algorithms/Data Structures.pdf" },
      { title: "Algorithms on Graphs", pdf: "/certificates/Python/Data Structures and Algorithms/Algorithms on Graphs.pdf" },
      { title: "Algorithms on Strings", pdf: "/certificates/Python/Data Structures and Algorithms/Algorithms on Strings.pdf" },
      { title: "Advanced Algorithms and Complexity", pdf: "/certificates/Python/Data Structures and Algorithms/Advanced Algorithms and Complexity.pdf" },
      { title: "Genome Assembly Programming Challenge", pdf: "/certificates/Python/Data Structures and Algorithms/Genome Assembly Programming Challenge.pdf" },
    ],
  },
  {
    category: "Meta Front-End Developer",
    certificates: [
      { title: "Introduction to Front-End Development", pdf: "/certificates/Full Stack/Meta Front-End Developer/Introduction to Front-End Development.pdf" },
      { title: "Programming with JavaScript", pdf: "/certificates/Full Stack/Meta Front-End Developer/Programming with JavaScript.pdf" },
      { title: "Version Control", pdf: "/certificates/Full Stack/Meta Front-End Developer/Version Control.pdf" },
      { title: "HTML and CSS in Depth", pdf: "/certificates/Full Stack/Meta Front-End Developer/HTML and CSS in depth.pdf" },
      { title: "React Basics", pdf: "/certificates/Full Stack/Meta Front-End Developer/React Basics.pdf" },
    ],
  },
  {
    category: "Professional Skills",
    certificates: [
      { title: "Emotional and Social Intelligence", pdf: "/certificates/Python/Professional Skills for the Workplace/Emotional and Social Intelligence.pdf" },
      { title: "Critical Thinking Skills for the Professional", pdf: "/certificates/Python/Professional Skills for the Workplace/Critical Thinking Skills for the Professional.pdf" },
      { title: "The Growth Mindset", pdf: "/certificates/Python/Professional Skills for the Workplace/The Growth Mindset.pdf" },
      { title: "Adaptability and Resiliency", pdf: "/certificates/Python/Professional Skills for the Workplace/Adaptability and Resiliency.pdf" },
    ],
  },
  {
    category: "Other Courses",
    certificates: [
      { title: "Problem Solving Using Computational Thinking", pdf: "/certificates/Python/Problem Solving Using Computational Thinking.pdf" },
      { title: "Computational Thinking for Problem Solving", pdf: "/certificates/Python/Computational Thinking for Problem Solving.pdf" },
      { title: "Computer Hardware and Software", pdf: "/certificates/Python/Computer Hardware and Software.pdf" },
      { title: "HTML, CSS, and Javascript for Web Developers", pdf: "/certificates/Full Stack/HTML, CSS, and Javascript for Web Developers.pdf" },
      { title: "Agile with Atlassian Jira", pdf: "/certificates/Full Stack/Agile with Atlassian Jira.pdf" },
      { title: "Version Control with Git", pdf: "/certificates/Full Stack/Version Control with Git.pdf" },
      { title: "Speak English Professionally", pdf: "/certificates/Python/Speak English Professionally_ In Person, Online & On the Phone.pdf" },
      { title: "Take Your English Communication Skills to the Next Level", pdf: "/certificates/Full Stack/Take Your English Communication Skills to the Next Level.pdf" },
    ],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#case-study", label: "Case Study" },
  { href: "#education", label: "Education" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];
