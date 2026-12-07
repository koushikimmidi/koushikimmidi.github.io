/* =========================================================
   PORTFOLIO CONTENT — edit this file to update the site.
   Every section of the page is rendered from this object.
   ========================================================= */
window.PORTFOLIO = {
  profile: {
    firstName: "Sri",
    lastName: "Koushik",
    fullName: "Immidi N V S Sri Koushik",
    initials: "IK",
    roleLines: ["AI Engineer"],
    rotatingRoles: [
      "AI / ML Engineer",
      "Full-Stack Developer",
      "SIH 2025 National Winner",
      "RAG & Automation Builder",
      "Java + Python Problem Solver"
    ],
    tagline:
      "I build AI systems, full-stack apps and automations that solve real problems — from farmer advisory platforms to intent-aware RAG search. B.Tech CSE (AI) student at Amrita Vishwa Vidyapeetham.",
    location: "Hyderabad, India",
    timezone: "Asia/Kolkata",
    photo: "assets/photo-cutout.png",
    resume: "assets/Koushik_Resume.pdf",
    availability: "Open to SDE / AI-ML internships"
  },

  contact: {
    email: "koushikimmidi@gmail.com",
    phone: "+91 93924 38392",
    phoneRaw: "+919392438392",
    linkedin: "https://www.linkedin.com/in/koushikimmidi/",
    github: "https://github.com/koushikimmidi",
    leetcode: "https://leetcode.com/u/KoushikImmidi/",
    location: "Hyderabad, India"
  },

  heroStats: [
    { value: 1, suffix: "st", label: "Place · SIH 2025 national finale" },
    { value: 150, suffix: "+", label: "LeetCode problems solved" },
    { value: 8.24, decimals: 2, label: "CGPA · B.Tech CSE (AI)" },
    { value: 8, label: "Certifications earned" }
  ],

  projects: [
    {
      id: "farmer",
      title: "AI Farmer Advisory System",
      codename: "Krishi Sakhi",
      year: "2025",
      status: "SIH 2025 · Winner",
      summary:
        "An AI-powered digital advisory platform that improves farm productivity and promotes sustainable agriculture for Indian farmers.",
      points: [
        "Integrated real-time weather data, Soil Health Cards via AgriStack and live mandi prices for hyper-personalised crop and irrigation recommendations.",
        "Built Krishi Sakhi — a multilingual AI assistant giving farmers instant guidance in their own language.",
        "Designed for scale, targeting a 15–20% rise in crop productivity and 20–25% less resource wastage through precision farming."
      ],
      stack: ["Python", "Machine Learning", "React.js", "Node.js", "REST APIs", "LLM", "AgriStack"],
      metrics: [
        { value: "54K+", label: "teams beaten" },
        { value: "15–20%", label: "yield target" },
        { value: "20–25%", label: "less wastage" }
      ],
      github: "https://github.com/koushikimmidi/koushikimmidi-InnoSphere_Digital-Krishi",
      live: "https://digital-krishi-sakhi.netlify.app/",
      category: "ai"
    },
    {
      id: "semantic",
      title: "Semantic Intent Search System",
      codename: "Hybrid RAG",
      year: "2026",
      status: "Shipped",
      summary:
        "A hybrid semantic search engine and intent-aware RAG pipeline that answers educational support queries — and resolves them over email automatically.",
      points: [
        "Hybrid retrieval with FAISS vectors + BM25 keywords, merged by Reciprocal Rank Fusion (RRF), with NLTK preprocessing.",
        "Intent-aware RAG: embeddings, query expansion, result ranking, confidence scoring and LLM generation for grounded answers.",
        "Email automation on FastAPI with intent classification and confidence-based routing — high-confidence replies go out, low-confidence ones escalate to a human."
      ],
      stack: ["Python", "FAISS", "BM25", "NLTK", "RRF", "FastAPI", "LLM", "RAG"],
      metrics: [
        { value: "2×", label: "retrievers fused" },
        { value: "Auto", label: "email routing" },
        { value: "HITL", label: "low-conf escalation" }
      ],
      github: "https://github.com/koushikimmidi/Semantic-Search-Engine",
      category: "ai"
    },
    {
      id: "festorder",
      title: "Fest Order Buddy",
      codename: "HACKxAMRITA Food Fest",
      year: "2026",
      status: "Used live by 2,000+ people",
      summary:
        "A real-time, QR-powered food ordering system built for our campus fest and used live at the event by 2,000+ people: order from many stalls at once, pay at one counter, collect food without the queue chaos.",
      points: [
        "Ran live at the campus fest: 2,000+ students and visitors ordered across 10+ food stalls, all synced in real time.",
        "Three roles: students order with no login, vendors scan a QR and serve only their stall's items, admins handle Scan & Pay, menus, stalls and reports.",
        "Security enforced in Firestore rules, 6-digit vendor PINs with lockout, and unpaid orders blocked from being served."
      ],
      stack: ["React", "TypeScript", "Firebase", "Firestore", "Tailwind CSS", "QR Codes", "Recharts"],
      metrics: [
        { value: "2,000+", label: "people served" },
        { value: "10+", label: "food stalls" },
        { value: "3", label: "user roles" }
      ],
      github: "https://github.com/koushikimmidi/fest-order-buddy",
      category: "web"
    },
    {
      id: "clubconnect",
      title: "Club Connect",
      codename: "Every club on campus. One place.",
      year: "2026",
      status: "Live demo",
      summary:
        "A campus club platform: discover clubs, register for events, QR check-in, live quizzes, badges and verifiable certificates, with one dashboard for club managers and faculty admins.",
      points: [
        "Students get AI-powered club and event recommendations, one-tap registration with waitlists, QR attendance and live in-event quizzes with leaderboards.",
        "Points, 3D badges and verifiable PDF certificates with public verification links; club chat, DMs and push and email notifications.",
        "Built for a campus of ~5,000 students at zero cost on free tiers: Firebase, Cloudflare Workers + Pages, Cloudinary, Brevo and Gemini. CI and CodeQL included."
      ],
      stack: ["React", "TypeScript", "Vite", "Material UI", "Firebase", "Cloudflare Workers", "Gemini AI", "PWA"],
      metrics: [
        { value: "5K", label: "students, ₹0 cost" },
        { value: "QR", label: "check-in" },
        { value: "PWA", label: "installable" }
      ],
      github: "https://github.com/koushikimmidi/Club-Connect",
      live: "https://clubconnect-aa7.pages.dev",
      category: "web"
    }
  ],

  achievements: [
    {
      big: "54,000+",
      bigLabel: "teams competed. We won.",
      role: "Winner · 1st Place",
      org: "Smart India Hackathon 2025 — Grand Finale",
      date: "Dec 2025",
      text:
        "National champion (Team Innosphere) among 54,000+ teams, building a scalable AI solution for real-world agricultural challenges.",
      tag: "Achievement"
    },
    {
      role: "President",
      org: "Prachurya Tech Club",
      date: "Present",
      text:
        "Leading a student team that runs technical workshops and coding competitions on emerging technologies.",
      tag: "Leadership"
    },
    {
      role: "Tech Lead",
      org: "AgentBlazer Club (Salesforce)",
      date: "Present",
      text:
        "Driving agentic automation projects and hands-on learning of Agentforce, Tableau, MuleSoft and Trailhead.",
      tag: "Leadership"
    },
    {
      role: "Class Representative",
      org: "Amrita Vishwa Vidyapeetham, Amaravati",
      date: "2024 – Present",
      text:
        "Class Representative since the first day of my B.Tech: the link between my batch and the faculty, handling academic coordination, announcements and student concerns.",
      tag: "Leadership"
    },
    {
      role: "Problem Solver",
      org: "LeetCode",
      link: "https://leetcode.com/u/KoushikImmidi/",
      date: "Ongoing",
      text:
        "150+ problems across arrays, linked lists, trees, graphs (BFS/DFS) and dynamic programming.",
      tag: "DSA"
    }
  ],

  about: {
    lead:
      "I'm a Computer Science (AI) undergrad at Amrita Vishwa Vidyapeetham, Amaravati, and a national winner of Smart India Hackathon 2025.",
    body:
      "Most days I'm in Python and Java — training models, wiring up RAG pipelines with FAISS, or shipping React + Node.js front-to-back. I like rapid prototyping, collaborative problem-solving and automating the boring parts with n8n.",
    note: "Build for the farmer, not the demo."
  },

  education: [
    {
      degree: "B.Tech — Computer Science (Artificial Intelligence)",
      school: "Amrita Vishwa Vidyapeetham, Amaravati",
      period: "Sep 2024 – Jun 2028",
      score: "CGPA 8.24",
      progress: 0.45
    },
    {
      degree: "Intermediate — MPC",
      school: "Sri Chaitanya Junior College, Vijayawada",
      period: "Jun 2022 – Apr 2024",
      score: "89.9%",
      progress: 1
    }
  ],

  skills: [
    { group: "Languages", icon: "{ }", items: ["Python", "Java", "C", "JavaScript"] },
    { group: "AI / ML", icon: "◎", items: ["Machine Learning", "Deep Learning", "Keras", "Generative AI", "RAG", "FAISS", "NLTK", "LLMs"] },
    { group: "Web & Full-Stack", icon: "</>", items: ["React.js", "Node.js", "Express.js", "FastAPI", "REST APIs", "HTML5", "CSS3"] },
    { group: "CS Fundamentals", icon: "⌘", items: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "System Design (Basic)"] },
    { group: "Cloud", icon: "☁", items: ["AWS Cloud Foundations", "AWS Cloud Practitioner (prep)"] },
    { group: "Dev Tools", icon: "⚙", items: ["Git", "GitHub", "VS Code", "n8n", "Antigravity", "Figma"] }
  ],

  certificates: [
    {
      title: "Smart India Hackathon 2025 — Winner",
      issuer: "Ministry of Education · AICTE",
      group: "Award",
      date: "Dec 2025",
      file: "assets/certs/sih-2025-winner.pdf",
      thumb: "assets/thumbs/sih-2025-winner.jpg",
      featured: true
    },
    {
      title: "AWS Academy Graduate — Cloud Foundations",
      issuer: "AWS Academy",
      group: "AWS",
      date: "Sep 2026",
      detail: "20 hours · Training badge",
      file: "assets/certs/aws-academy-cloud-foundations.pdf",
      thumb: "assets/thumbs/aws-academy-cloud-foundations.jpg",
      verify: "https://www.credly.com/go/Bz7M6BxJ",
      badge: "assets/aws-badge.png"
    },
    {
      title: "Official Practice Exam: AWS Certified Cloud Practitioner (CLF-C02)",
      issuer: "AWS Training & Certification",
      group: "AWS",
      date: "Sep 2026",
      file: "assets/certs/aws-cloud-practitioner.pdf",
      thumb: "assets/thumbs/aws-cloud-practitioner.jpg"
    },
    {
      title: "Generative AI for Everyone",
      issuer: "Simplilearn SkillUp",
      group: "Simplilearn",
      date: "Sep 2026",
      detail: "Code 10698135",
      file: "assets/certs/simplilearn-genai.pdf",
      thumb: "assets/thumbs/simplilearn-genai.jpg"
    },
    {
      title: "Introduction to Deep Learning & Neural Networks with Keras",
      issuer: "IBM · Coursera",
      group: "Coursera",
      date: "Aug 2026",
      file: "assets/certs/coursera-deep-learning-keras.pdf",
      thumb: "assets/thumbs/coursera-deep-learning-keras.jpg",
      verify: "https://coursera.org/verify/IBD5PXKWTOZF"
    },
    {
      title: "Machine Learning with Python",
      issuer: "IBM · Coursera",
      group: "Coursera",
      date: "Apr 2026",
      file: "assets/certs/coursera-ml-python.pdf",
      thumb: "assets/thumbs/coursera-ml-python.jpg",
      verify: "https://coursera.org/verify/M3J9ZQZWKML4"
    },
    {
      title: "Python for Data Science, AI & Development",
      issuer: "IBM · Coursera",
      group: "Coursera",
      date: "Jan 2026",
      file: "assets/certs/coursera-python-ds-ai.pdf",
      thumb: "assets/thumbs/coursera-python-ds-ai.jpg",
      verify: "https://coursera.org/verify/ICXK7XT9T5YU"
    },
    {
      title: "Data Structures and Algorithms: Deep Dive Using Java",
      issuer: "Udemy",
      group: "Udemy",
      date: "Sep 2025",
      detail: "16 hours",
      file: "assets/certs/udemy-dsa-java.pdf",
      thumb: "assets/thumbs/udemy-dsa-java.jpg",
      verify: "https://ude.my/UC-9419c0dd-9ca4-4b68-bbda-eccc05e11f99"
    }
  ]
};
