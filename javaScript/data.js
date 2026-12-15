export const PROFILE = {
  name: "Guntur Amarnadh",
  shortName: "Amar",
  handle: "amarnadh13",
  email: "guntur.amarnadh@gmail.com",
  phone: "9381445297",
  location: "Guntur, Andhra Pradesh, India",
  roleStatus: "Java Full Stack Developer · UI/UX Designer",
  profileImage: "assets/profile.jpg",
  aboutImage: "assets/developer.svg",
  resumeUrl: "assets/Amar_Resume.pdf",
  typingTitles: [
    "Java Full Stack Developer",
    "Spring Boot & React Builder",
    "UI/UX & Figma Designer",
    "Software Developer",
  ],
  socials: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/amarnadh-guntur-as1329/",
      icon: "fab fa-linkedin-in",
      handle: "amarnadh-guntur-as1329",
    },
    {
      name: "GitHub",
      url: "https://github.com/amarnadh13",
      icon: "fab fa-github",
      handle: "github.com/amarnadh13",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/amar__1329/",
      icon: "fab fa-instagram",
      handle: "@amar__1329",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=100052448534332",
      icon: "fab fa-facebook-f",
      handle: "Facebook Profile",
    },
  ],
};

export const SKILLS = [
  {
    name: "Java & Core Java",
    percent: 85,
    category: "backend",
    icon: "fa-brands fa-java",
    level: "Strong",
    tags: ["OOPs", "Collections", "JDBC", "Multithreading"],
  },
  {
    name: "Spring Boot",
    percent: 80,
    category: "backend",
    icon: "fa-solid fa-leaf",
    level: "Applied",
    tags: ["REST APIs", "JPA / Hibernate", "Spring Security", "JWT"],
  },
  {
    name: "HTML5 & CSS3",
    percent: 90,
    category: "frontend",
    icon: "fa-brands fa-html5",
    level: "Advanced",
    tags: ["Semantic UI", "Flexbox & Grid", "Responsive Design"],
  },
  {
    name: "JS & ReactJS",
    percent: 78,
    category: "frontend",
    icon: "fa-brands fa-react",
    level: "Intermediate+",
    tags: ["ES6+", "React Client", "API Integration"],
  },
  {
    name: "SQL & Databases",
    percent: 80,
    category: "backend",
    icon: "fa-solid fa-database",
    level: "Applied",
    tags: ["SQL", "MySQL", "MongoDB"],
  },
  {
    name: "Figma UI/UX",
    percent: 90,
    category: "design",
    icon: "fa-brands fa-figma",
    level: "Advanced",
    tags: ["Wireframing", "Prototyping", "Responsive Systems"],
  },
  {
    name: "Docker & Cloud",
    percent: 75,
    category: "tools",
    icon: "fa-brands fa-docker",
    level: "Practical",
    tags: ["Docker", "Git / GitHub", "Postman", "AWS · Render · Vercel"],
  },
  {
    name: "AI Training & Eval",
    percent: 85,
    category: "ai",
    icon: "fa-solid fa-robot",
    level: "Experienced",
    tags: ["Prompt Eval", "Data Annotation", "Dual-Model Eval"],
  },
];

export const PROJECTS = {
  project1: {
    id: "project1",
    title: "Billing Software — Role-Based Spring Boot Application",
    shortTitle: "Billing Software",
    category: "fullstack",
    categoryLabel: "Java Full-Stack App",
    summary:
      "Built 15+ REST APIs for users, products, and orders with a React client, role-based access control (Admin & User), UPI payment checkout, and printable receipts. Containerized with Docker, deployed on Render, and maintained across 167 Git commits on GitHub.",
    cover: "assets/project1/Dashboard.png",
    liveUrl: "https://spring-boot-billing-system-1.onrender.com",
    liveLabel: "Live App",
    techStack: [
      "Java",
      "Spring Boot",
      "React",
      "MySQL",
      "JPA/Hibernate",
      "REST API",
      "Docker",
      "Render",
    ],
    highlights: [
      "15+ REST APIs for users, products, and orders with Admin & User roles",
      "End-to-end UPI payment workflow, confirmation state, and printable receipt",
      "Containerized with Docker, deployed on Render across 167 Git commits",
    ],
    images: [
      { src: "assets/project1/Dashboard.png", caption: "Dashboard Overview" },
      { src: "assets/project1/Explore.png", caption: "Explore & Billing Cart" },
      { src: "assets/project1/UpiPaymentPage.png", caption: "UPI Payment Page" },
      {
        src: "assets/project1/UpiPaymentSuccessful.png",
        caption: "UPI Payment Successful Confirmation",
      },
      {
        src: "assets/project1/PrintReceipt.png",
        caption: "Printable Customer Receipt",
      },
      {
        src: "assets/project1/ManageItems.png",
        caption: "Manage Items Inventory",
      },
      {
        src: "assets/project1/ManageCategory.png",
        caption: "Manage Categories",
      },
      {
        src: "assets/project1/ManageUsers.png",
        caption: "Role-Based User Management",
      },
      { src: "assets/project1/OrderHistory.png", caption: "Order History Log" },
    ],
  },
  project2: {
    id: "project2",
    title: "Apex English Institute Website & Figma UI",
    shortTitle: "Apex English Institute",
    category: "design",
    categoryLabel: "Figma & Responsive Web",
    summary:
      "Designed in Figma and built 5 responsive pages for a real institute during the JMonks Web Developer internship, improving mobile compatibility and adding direct WhatsApp and call integration for student enquiries.",
    cover: "assets/project2/Project2.png",
    liveUrl:
      "https://www.figma.com/proto/kQtVWiAoUrvM46eoBgQQBe/Untitled?node-id=226-861&t=Y1pBjh6WJgzUanoQ-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A118",
    liveLabel: "Figma Prototype",
    techStack: ["Figma", "HTML5", "CSS3", "JavaScript", "WhatsApp Integration"],
    highlights: [
      "Designed in Figma and built 5 responsive pages for a real institute",
      "Improved mobile compatibility across phones, tablets, and desktops",
      "Added direct WhatsApp & call integration during JMonks internship",
    ],
    images: [
      {
        src: "assets/project2/Project2.png",
        caption: "Prototype Cover & Overview",
      },
      { src: "assets/project2/Homepage.png", caption: "Home Page Design" },
      { src: "assets/project2/About.png", caption: "About Institute Section" },
      { src: "assets/project2/Courses.png", caption: "Courses Catalog Page" },
      { src: "assets/project2/Gallery.png", caption: "Campus & Events Gallery" },
      {
        src: "assets/project2/Testimonials.png",
        caption: "Student Testimonials",
      },
      {
        src: "assets/project2/Contact.png",
        caption: "Contact & Enquiry Page",
      },
      {
        src: "assets/project2/Footer.png",
        caption: "Structured Footer Navigation",
      },
    ],
  },
};

export const MARQUEE_ITEMS = [
  "Java",
  "Spring Boot",
  "ReactJS",
  "REST APIs",
  "MySQL",
  "Docker",
  "Figma UI/UX",
  "AI Model Evaluation",
  "Prompt Engineering",
  "Outlier · Mercor · micro1",
  "GitHub",
];

export const JOURNEY = [
  {
    phase: "Oct 2026 – Present",
    title: "Codegnan IT Solutions",
    meta: "Java Full Stack with DSA & Gen AI Training",
    description:
      "Training in Java, Data Structures & Algorithms, Spring Boot, React, SQL, MySQL, and Generative AI—applied directly to full-stack builds like the Billing Software.",
  },
  {
    phase: "Jun 2025 – Sep 2025",
    title: "JMonks — Web Developer Intern",
    meta: "Figma · HTML5 · CSS3 · JavaScript",
    description:
      "Designed the Apex English Institute website in Figma and built 5 responsive pages with direct WhatsApp and call integration for student enquiries.",
  },
  {
    phase: "Jan 2024 – Mar 2024",
    title: "Edu Skills — Virtual Intern",
    meta: "Web Development Foundations",
    description:
      "Completed structured web development tasks using HTML, CSS, and JavaScript while earning Edu Skills Web Dev, AI-ML, and Full Stack certifications.",
  },
];

export const CREDENTIALS = [
  {
    badge: "Achievement · ~$1,000",
    title: "AI Model Training & Evaluation",
    subtitle: "Outlier · Mercor · micro1",
    detail:
      "Earned ~$1,000 through prompt evaluation, data labeling, data annotation, and dual-model side-by-side response evaluation.",
  },
  {
    badge: "Achievement",
    title: "Yuva Sangam — Govt. of India Exchange",
    subtitle: "Selected Delegate · New Delhi",
    detail:
      "Selected for the Government of India inter-state exchange program in Delhi; presented Andhra Pradesh's culture & traditions and interacted with the AICTE Chairman.",
  },
  {
    badge: "Education · 2022 – 2026",
    title: "B.Tech in Computer Science & Engineering",
    subtitle: "Chalapathi Institute of Engineering and Technology",
    detail: "CGPA: 7.37 / 10.0 · Spoken Languages: Telugu, English, Hindi.",
  },
  {
    badge: "Certifications",
    title: "Cloud, Java & Software Engineering",
    subtitle: "AWS Academy · Forage · NPTEL · Edu Skills",
    detail:
      "AWS Academy (Cloud Foundations & Data Engineering), Forage (Advanced Software Engineering Job Simulation), NPTEL (Java, Cloud Computing, Entrepreneurship), and Edu Skills (Web Dev, AI-ML, Full Stack).",
  },
];

export const FAQS = [
  {
    q: "What experience and achievements do you have?",
    a: "I'm training in Java Full Stack with DSA & Gen AI at Codegnan IT Solutions and completed internships at JMonks and Edu Skills. As achievements, I was selected for Govt. of India's Yuva Sangam Delhi Exchange and earned ~$1,000 in AI prompt evaluation, data annotation, and dual-model evaluation on Outlier, Mercor, and micro1.",
  },
  {
    q: "Tell me about your Billing Software project.",
    a: "It's a role-based Spring Boot & React billing system featuring 15+ REST APIs, MySQL/JPA persistence, separate Admin & User workflows, UPI payment screens, printable receipts, Docker containerization, Render deployment, and 167 Git commits.",
  },
  {
    q: "Can you handle both UI/UX design in Figma and responsive frontend development?",
    a: "Yes! During my JMonks internship, I designed the Apex English Institute website in Figma and built 5 responsive pages in HTML, CSS, and JavaScript with WhatsApp and call integration.",
  },
  {
    q: "What is your educational background and how can we reach you?",
    a: "I hold a B.Tech in CSE (2022–2026, CGPA 7.37/10.0) from Chalapathi Institute of Engineering and Technology. You can contact me directly at guntur.amarnadh@gmail.com, +91 9381445297, or via the Let's Chat form.",
  },
];
