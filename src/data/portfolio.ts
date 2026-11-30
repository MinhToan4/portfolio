export const portfolioData = {
  personal: {
    name: "Nguyễn Minh Toàn",
    title: "Full-Stack Developer",
    subtitle: "PTIT Talent IT Program · GPA 3.81/4.0 · AWS FCAJ Builder",
    description:
      "Final-year Information Technology student in PTIT's Talent Program (GPA 3.81/4.0). Full-stack developer experienced in REST APIs, PostgreSQL, background job processing, and real-time 3D WebGL systems in TypeScript, Python, and Node.js. Built Cloud Quest (3,400+ users), Server Lab 3D, led CyberLabX infrastructure, and won First Prize at the Huawei ICT Competition Global Final.",
    email: "toanminh0404@gmail.com",
    phone: "+84 334 470 295",
    location: "Ha Dong, Hanoi, Vietnam",
    avatar: "/avatar1.png",
    socialLinks: {
      github: "https://github.com/MinhToan4",
      linkedin: "https://www.linkedin.com/in/to%C3%A0n-nguy%E1%BB%85n-minh-b9436b219/",
      facebook: "https://www.facebook.com/minhtoansbo"
    }
  },

  skills: {
    frontend: [
      { name: "TypeScript / JS", level: 90, icon: "typescript" },
      { name: "React", level: 88, icon: "react" },
      { name: "Next.js", level: 86, icon: "nextjs" },
      { name: "Three.js / R3F", level: 85, icon: "threejs" },
      { name: "Tailwind CSS", level: 88, icon: "tailwind" },
      { name: "Vite", level: 85, icon: "vite" },
      { name: "HTML / CSS", level: 90, icon: "html" }
    ],
    backend: [
      { name: "Node.js / Fastify / Hono", level: 88, icon: "nodejs" },
      { name: "NestJS", level: 80, icon: "nestjs" },
      { name: "Python", level: 85, icon: "python" },
      { name: "Java / Spring Boot 3", level: 82, icon: "spring" },
      { name: "C# / .NET", level: 78, icon: "dotnet" },
      { name: "PostgreSQL", level: 88, icon: "postgresql" },
      { name: "Prisma / TypeORM", level: 85, icon: "database" },
      { name: "SQL Server / MySQL", level: 78, icon: "sqlserver" }
    ],
    tools: [
      { name: "Docker & Docker API", level: 86, icon: "docker" },
      { name: "RabbitMQ / NATS", level: 84, icon: "queue" },
      { name: "AWS Cloud", level: 84, icon: "cloud" },
      { name: "Cloudflare Workers", level: 82, icon: "cloud" },
      { name: "Git / GitHub Actions", level: 90, icon: "git" },
      { name: "Playwright / Vitest / xUnit", level: 85, icon: "test" },
      { name: "Linux / openEuler", level: 80, icon: "linux" },
      { name: "Supabase", level: 80, icon: "supabase" }
    ],
    knowledge: [
      { name: "Distributed Workers & Queues", level: 88, icon: "architecture" },
      { name: "Cloud & Microservices", level: 85, icon: "cloud" },
      { name: "Data Structures & Algorithms", level: 88, icon: "algorithm" },
      { name: "OAuth2 / OIDC / mTLS", level: 84, icon: "security" },
      { name: "System Modeling (UML / ER)", level: 85, icon: "oop" }
    ]
  },

  projects: [
    {
      id: 1,
      title: "Server Lab 3D – Interactive Data Center & Rack Explorer",
      role: "Solo Developer & 3D Graphics Architect",
      organization: "Interactive Cloud & Data Center 3D",
      period: "11/2026 - Present",
      status: { label: "3D WEBGL // LIVE", color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/35" },
      highlight: "Campus → Hall → 42U Outposts Rack",
      metric: "3-Scale WebGL Engine",
      description:
        "Browser-based 3D infrastructure simulator spanning an entire facility campus (substations, generators, chiller yard, carrier MMR), a raised-floor data hall, and an interactive 42U Outposts-style rack with real-time What-If failure propagation.",
      bullets: [
        "Engineered a multi-scale 3D architecture scene across Campus, Data Hall, and 42U Outposts Rack views with 2N power distribution and redundant optical trunks.",
        "Built interactive cable inspection, port-level telemetry, 2D Rack Builder puzzle (8 levels), Guided 3D Journeys, and spaced repetition learning flows in bilingual VI/EN."
      ],
      technologies: ["TypeScript", "Three.js", "WebGL"],
      liveUrl: "https://server-lab.neutroni.workers.dev/",
      githubUrl: "",
      hash: "SYS-01 // SERVER-LAB"
    },
    {
      id: 2,
      title: "Cloud Quest – Interactive 3D AWS Learning Platform (AWS FCAJ)",
      role: "Developer Builder & Solo Developer | AWS FCAJ Buildathon",
      organization: "AWS First Cloud Journey (FCAJ) – AWS Hanoi",
      period: "10/2026 - Present",
      status: { label: "AWS FCAJ // 3,400+ USERS", color: "text-amber-500 bg-amber-500/10 border-amber-500/35" },
      highlight: "3,400+ Users · 800+ Learners · AWS Speaker",
      metric: "88 Data-Driven 3D Scenes",
      description:
        "Designed, built, and launched a free bilingual 3D learning platform for AWS architecture and SAA-C03 learners under the AWS FCAJ Buildathon program—teaching failure domains, traffic rerouting, and cloud trade-offs interactively.",
      bullets: [
        "Built the declarative 3D engine in Three.js and React Three Fiber rendering 88 scenes as pure data (items, links, steps), reaching 3,400+ total users and 800+ registered learners.",
        "Presented the platform as Speaker at the FCAJ Mini Meetup, AWS Office Hanoi (24/10/2026): 'From Learning to Building'.",
        "Optimized initial startup on low-end devices (~72% less landing JS via lazy 3D loading and context-loss recovery) alongside Google OAuth 2.0/OIDC (PKCE) authentication."
      ],
      technologies: ["React", "TypeScript", "Three.js", "React Three Fiber", "PostgreSQL", "AWS"],
      liveUrl: "https://cloudquest.pvpwork.com/",
      githubUrl: "",
      hash: "EXP-01 // AWS-FCAJ"
    },
    {
      id: 3,
      title: "CyberLabX – Microservices Lab & Grading Platform",
      role: "Team Lead, Infrastructure & Grading Worker (Team of 6)",
      organization: "PTIT · Supervised by Dr. Nguyen Ngoc Diep",
      period: "03/2026 - Present",
      status: { label: "6 MICROSERVICES // LEAD", color: "text-primary bg-primary/10 border-primary/35" },
      highlight: "mTLS Docker VM Provisioning · 0.4s Grading",
      metric: "200 Submissions Tested",
      description:
        "Led a six-member engineering team architecting a 6-microservice cyber-security and programming lab platform across API gateway, RabbitMQ brokers, Docker VM provisioning, and automated sandboxed grading.",
      bullets: [
        "Designed system architecture, service contracts, sequence/class/ER diagrams, and database schemas across all six microservices.",
        "Implemented mutual-TLS Docker lab VM provisioning with restricted compose subsets, per-session networks, resource caps, and PostgreSQL advisory locks (eliminating race conditions where 30 concurrent requests for 5 slots spawned 17 VMs).",
        "Hardened the RabbitMQ grading worker across a grader machine pool (retries, DLQ, health checks, SSRF protection, signed webhooks) and an offline Jobe code sandbox tested on 200 student submissions (median 0.4 s)."
      ],
      technologies: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "RabbitMQ", "Docker Engine API", "Jobe", "Testcontainers"],
      liveUrl: "",
      mentorEmail: "mailto:diepnguyenngoc@ptit.edu.vn",
      githubUrl: "https://github.com/MinhToan4/redesign-cyberlabx",
      hash: "EXP-02 // CYBERLABX"
    },
    {
      id: 4,
      title: "AIFA Holding – ArtTech & AI Learning Platform",
      role: "Software Developer",
      organization: "AIFA Holding",
      period: "07/2026 - 11/2026",
      status: { label: "FULL-STACK & WORKERS", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/35" },
      highlight: "Idempotent GenAI Course Flow & Failover",
      metric: "N+1 Queries Cut 10 → 2",
      description:
        "Engineered the full-stack generative-AI course platform for children (web app, APIs, and relational schema) alongside fault-tolerant background generation workers and enterprise B2B API optimizations.",
      bullets: [
        "Built student, parent, teacher, and admin workflows with a server-enforced idempotent lesson flow, ordered unlocking, and fail-closed child-safety controls (content filter & audited parent consent).",
        "Maintained Vidtory generation workers and shipped a fallback worker featuring provider failover, adjustable concurrency, retries, streaming uploads, and live monitoring dashboards.",
        "Eliminated B2B job API timeouts (N+1 queries reduced from up to 10 to 2, batched polling, indexes) and enforced retry-safe job creation using Idempotency-Key, advisory locks, and atomic claims."
      ],
      technologies: ["TypeScript", "Node.js", "Python", "PostgreSQL", "Distributed Workers", "REST APIs"],
      liveUrl: "",
      githubUrl: "",
      hash: "EXP-03 // AIFA"
    },
    {
      id: 5,
      title: "Vidtory – AI Fashion Image & Video Startup",
      role: "Software Developer Intern",
      organization: "Vidtory",
      period: "05/2026 - 07/2026",
      status: { label: "DISTRIBUTED WORKERS", color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/35" },
      highlight: "Credit-Aware Resource & Orphan Recovery",
      metric: "Microservice Media Workers",
      description:
        "Developed distributed background workers for AI fashion image and video generation inside a microservice cluster spanning a B2B API, central media gateway, and autonomous worker nodes.",
      bullets: [
        "Built worker lifecycle protocols registering with the central gateway, polling queued jobs, claiming within free capacity, and streaming heartbeats/results with retry backoff.",
        "Engineered credit-aware resource selection with cooldowns, parallel dispatch, back-pressure, cross-worker retries, and recovery of orphaned tasks.",
        "Shipped API-key management, usage dashboards, email verification, and resolved production Cloud Storage upload failures inside Docker containers."
      ],
      technologies: ["Python", "Node.js", "Microservices", "Docker", "Cloud Storage", "Async Queues"],
      liveUrl: "",
      githubUrl: "",
      hash: "EXP-04 // VIDTORY"
    },
    {
      id: 6,
      title: "TPETIE – Children's Fashion E-Commerce",
      role: "Freelance Full-Stack Developer",
      organization: "TPETIE (tpetie.store)",
      period: "09/2026 - 10/2026",
      status: { label: "PRODUCTION LIVE", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/35" },
      highlight: "tpetie.store",
      metric: "End-to-End Commercial Build",
      description:
        "Sole developer partnering directly with founders and marketing to translate business workflows into a fast, responsive full-stack storefront in production.",
      bullets: [
        "Built responsive UI, backend APIs, relational data modeling, and integrated social commerce channels from scratch on Next.js, React, and Vercel.",
        "Iterated directly on stakeholder and shopper feedback across product discovery, catalog filtering, and checkout workflows."
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel", "Full-Stack"],
      liveUrl: "https://tpetie.store/",
      githubUrl: "",
      hash: "EXP-05 // TPETIE"
    },
    {
      id: 7,
      title: "Vietnamese AI Chatbot – PTIT NITS Lab × VDSmart",
      role: "AI & Data Engineer",
      organization: "PTIT NITS Lab (Nurturing IT Student Talent)",
      period: "05/2026 - 09/2026",
      status: { label: "99.5% ANSWERABLE", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/35" },
      highlight: "10,000-Pair QA + RAGAS Evaluation",
      metric: "99% Context Faithfulness",
      description:
        "Cleaned, audited, and benchmarked a 10,000-pair Vietnamese customer QA corpus to power a production conversational AI assistant for VDSmart.",
      bullets: [
        "Standardized categories, corrected 346 domain mislabels, rewrote ~1,000 questions, and added embedding-based duplicate detection.",
        "Completed a 200-pair manual acceptance audit achieving 99.5% answerable-from-context and 99% faithfulness alongside a RAGAS evaluation workbook."
      ],
      technologies: ["Python", "NLP", "Embeddings", "RAGAS", "Dataset QA"],
      liveUrl: "",
      githubUrl: "",
      hash: "EXP-06 // NITS-LAB"
    }
  ],

  experience: [
    {
      id: 1,
      title: "Developer Builder & Speaker — AWS FCAJ Buildathon",
      company: "AWS First Cloud Journey (AWS Office Hanoi)",
      period: "10/2026 - Present",
      description:
        "Built and launched Cloud Quest for AWS learners in Vietnam and globally; invited as speaker at the AWS FCAJ Mini Meetup in Hanoi ('From Learning to Building').",
      achievements: [
        "Reached 3,400+ users and 800+ registered learners on Cloud Quest (cloudquest.pvpwork.com)",
        "Speaker at FCAJ Mini Meetup, AWS Office Hanoi (24/10/2026): 'From Learning to Building'",
        "Follow-up open-source interactive architecture simulator: Server Lab 3D (server-lab.neutroni.workers.dev)"
      ]
    },
    {
      id: 2,
      title: "Talented Information Technology Student (6× Scholarships)",
      company: "Posts and Telecommunications Institute of Technology (PTIT)",
      period: "2023 - Present",
      description:
        "Top academic standing in the PTIT Talent Program with consistent First Prize international competition results and 6 consecutive academic scholarships.",
      achievements: [
        "Cumulative GPA: 3.81 / 4.0",
        "1 Entrance Scholarship (2023) + 5 Excellent Academic Performance Scholarships (Semesters I & II 2023-2026)",
        "First Prize — Huawei ICT Competition Global Final 2025-2026 & APAC Grand Prize",
        "Class President — Class D23CTCN01-B (Talent IT Program)"
      ]
    }
  ],

  education: [
    {
      id: 1,
      degree: "Bachelor of Information Technology (Talent Program)",
      school: "Posts and Telecommunications Institute of Technology (PTIT)",
      period: "09/2023 - Present",
      gpa: "3.81/4.0",
      description:
        "Final-year student in PTIT's Honor / Talent Information Technology Program specializing in distributed backend engineering, cloud infrastructure, and interactive 3D web systems."
    },
    {
      id: 2,
      degree: "High School Diploma",
      school: "Yen My High School",
      period: "2020 - 2023",
      gpa: "Excellent Student",
      description:
        "Graduated with top academic standing; awarded Certificate of Merit (Decision No. 18/QD-CTHKH, 10/2023) for outstanding National University Entrance Examination performance."
    }
  ],

  certifications: [
    {
      name: "AWS Cloud Quest: Generative AI Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "11/2025",
      url: "https://www.credly.com/badges/3e3a0359-c5ae-43c4-b526-70e560714f99/linked_in_profile"
    },
    {
      name: "AWS Cloud Quest: Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "11/2025",
      url: "https://www.credly.com/badges/335ab364-4fa5-436c-8b07-3b47010bf6cc/linked_in_profile"
    },
    {
      name: "Google: Gemini Certified Educator",
      issuer: "Google",
      date: "09/2025",
      url: "https://edu.google.accredible.com/e3bd6189-51bc-4719-b918-fb8f22547d58#acc.x1CVKuON"
    },
    {
      name: "NVIDIA: Fundamentals of Deep Learning",
      issuer: "NVIDIA",
      date: "08/2025",
      url: "https://learn.nvidia.com/certificates?id=t0iPFHLYR86VAcVIGgtdiw"
    },
    {
      name: "PTIT × SAMSUNG: Advanced Algorithms",
      issuer: "PTIT & Samsung",
      date: "2025",
      url: "https://drive.google.com/file/d/1bVBE7AmAnChZV7xOQLGxpuXtbi6uajMr/view?usp=sharing"
    },
    {
      name: "English Proficiency: CEFR Level B2",
      issuer: "British Council",
      date: "2025",
      url: "https://credentials.britishcouncil.org/4b9b63d6-6fa6-4bd6-a657-3c1c1102e7cc?key=0bf4840609de5904de0aeb7f85bf67ca034918e21fb1648d0ea67f7e478e6517#acc.i4j0apTd"
    },
    {
      name: "Google Analytics Certificate",
      issuer: "Google",
      date: "2025",
      url: "https://skillshop.credential.net/dc00957f-08cc-4790-8fcf-c4d0fcd6f0ed#acc.X2xtCL8i"
    }
  ],

  academicResults: {
    generalSubjects: [
      { name: "Algebra", numericGrade: 9.7, letterGrade: "A+" },
      { name: "Calculus I", numericGrade: 9.4, letterGrade: "A+" },
      { name: "Calculus II", numericGrade: 8.9, letterGrade: "A" },
      { name: "Applied Physics", numericGrade: 9.9, letterGrade: "A+" },
      { name: "Probability and Statistics", numericGrade: 9.7, letterGrade: "A+" }
    ],
    programmingSubjects: [
      { name: "Discrete Mathematics I", numericGrade: 9.2, letterGrade: "A+" },
      { name: "Discrete Mathematics II", numericGrade: 9.6, letterGrade: "A+" },
      { name: "C++ Programming", numericGrade: 8.0, letterGrade: "B+" },
      { name: "Data Structures and Algorithms", numericGrade: 9.8, letterGrade: "A+" },
      { name: "Object-Oriented Programming", numericGrade: 9.6, letterGrade: "A+" },
      { name: "Python Programming", numericGrade: 9.9, letterGrade: "A+" }
    ]
  },

  activities: [
    {
      id: 19,
      title: "Speaker at FCAJ Mini Meetup — AWS Office Hanoi",
      type: "organization",
      description: "Presented 'From Learning to Building' sharing the engineering journey behind Cloud Quest (3,400+ users) as part of AWS First Cloud Journey (24/10/2026)."
    },
    {
      id: 10,
      title: "First Prize Winner — Huawei ICT Competition Global Final",
      type: "achievement",
      description: "Practice Competition – Computing Track | Global Final 2025 - 2026 (Shenzhen, China)",
      image: "/profile-images/huawei_global_team.jpg"
    },
    {
      id: 11,
      title: "Grand Prize (APAC Champion) — Huawei ICT Competition",
      type: "achievement",
      description: "Huawei ICT Competition APAC Final 2025 - 2026",
      image: "/profile-images/huawei_apac_stage_opt.jpg"
    },
    {
      id: 8,
      title: "Top 3 National Finalist (Computing Track) — Huawei ICT Competition",
      type: "achievement",
      description: "Huawei ICT Competition Vietnam | 2025 - 2026",
      image: "/profile-images/huawei_vietnam_poster.jpg"
    },
    {
      id: 17,
      title: "Second Prize (Runner-Up) — Procon PTIT 2026",
      type: "achievement",
      description: "PROCON PTIT Programming Contest 2026 | Faculty of Information Technology 1, PTIT",
      image: "/profile-images/nhi_procon.jpg"
    },
    {
      id: 9,
      title: "Runner-Up — SUI Campus Hackathon",
      type: "achievement",
      description: "SUI Campus Hackathon | Build The Next Web3 | 02/2026",
      image: "/profile-images/sui_hackathon_award.jpg"
    },
    {
      id: 18,
      title: "Certificate of Merit — Outstanding University Entrance Performance 2023",
      type: "achievement",
      description: "Decision No. 18/QD-CTHKH (10/2023) — Chairman of Yen My District Study Promotion Association & Bureau of Education",
      image: "/profile-images/tieu_bieu_do_dai_hoc.jpg"
    },
    {
      id: 1,
      title: "ICPC PTIT 2025 Programming Contest",
      type: "competition",
      description: "Competed in the ICPC programming contest organized by PTIT."
    },
    {
      id: 2,
      title: "VPBank Cloud Quest 2025",
      type: "competition",
      description: "Competed in the Cloud Quest cloud architecture challenge organized by VPBank."
    },
    {
      id: 3,
      title: "PTIT NITS IT Talent Incubation Lab",
      type: "organization",
      description: "Core member contributing to applied NLP/LLM dataset quality and engineering projects."
    },
    {
      id: 12,
      title: "Class President — Class D23CTCN01-B",
      type: "organization",
      description: "Class President for PTIT's Talented Information Technology Program cohort."
    },
    {
      id: 14,
      title: "Winter Warmth Campaign 2026 — Season 14",
      type: "volunteer",
      description: "Active volunteer connecting love across highlands during the 14th Winter Warmth campaign organized by PTIT.",
      image: "/profile-images/volunteer_winter_warmth_1.png"
    },
    {
      id: 15,
      title: "Winter Warmth Journey 2025 — Blooming",
      type: "volunteer",
      description: "Campaign contributor supporting remote mountainous students.",
      image: "/profile-images/volunteer_winter_warmth_2.png"
    },
    {
      id: 16,
      title: "Winter to Pa Co Volunteer Campaign 2026",
      type: "volunteer",
      description: "Operational & funding support for the 'Winter to Pa Co' welfare program in Mai Chau, Hoa Binh.",
      image: "/profile-images/volunteer_paco.png"
    },
    {
      id: 4,
      title: "Volunteer Blood Donation",
      type: "volunteer",
      description: "Central Military Hospital 108."
    },
    {
      id: 5,
      title: "Office Tour — WorldQuant Hanoi",
      type: "event",
      description: "Technical visit at WorldQuant Hanoi quantitative research office."
    },
    {
      id: 6,
      title: "Office Tour — Panasonic R&D Center Vietnam",
      type: "event",
      description: "Engineering exchange at Panasonic R&D Center Vietnam."
    },
    {
      id: 7,
      title: "Office Tour — NAB Vietnam",
      type: "event",
      description: "Engineering visit at National Australia Bank's Hanoi technology center."
    }
  ]
};

export type PortfolioData = typeof portfolioData;
