import contact from "./contact.json";

export const personalInfo = {
  name: "Brandon Fong",
  title: "Senior Software Engineer",
  tagline:
    "Building scalable software for fleet operations, integrations, and complex physical operations.",
  email: "",
  phone: contact.phone,
  phoneDisplay: contact.phoneDisplay,
  location: "Philadelphia, PA",
  github: "https://github.com/Brandonfonglove",
  githubDisplay: "github.com/Brandonfonglove",
  linkedin: "https://linkedin.com/in/bmfong",
  linkedinDisplay: "linkedin.com/in/bmfong",
  telegram: "@Tstone202",
  telegramUrl: "https://t.me/Tstone202",
  bio: "UC Berkeley Computer Science graduate with 9+ years of experience building scalable software for fleet operations and fintech. Currently a Senior Software Engineer at Samsara on the Connected Equipment team, delivering integrations and solutions for customers with complex physical operations. Passionate about mentoring college students and equipping the next generation of engineers.",
  aboutHeading: "Building software for real-world operations",
  quickFacts: {
    experience: "9+ Years",
    specialization: "Software Engineering",
    focus: "MERN Stack, Web Development, AI",
  },
  footerTagline: "MERN Stack · Next.js · TypeScript · Web Development · AI",
  resumeUrl: "/resume",
  resumeDownloadUrl: "/Brandon_Fong_Resume.pdf",
  resumeFileName: "Brandon_Fong_Resume.pdf",
};

export const resumeSkills = [
  { name: "MERN Stack", level: 90 },
  { name: "Next.js", level: 88 },
  { name: "TypeScript", level: 85 },
  { name: "React", level: 88 },
  { name: "Node.js", level: 86 },
  { name: "REST APIs", level: 87 },
  { name: "Sass", level: 82 },
  { name: "Tailwind CSS", level: 84 },
  { name: "MongoDB", level: 86 },
  { name: "MySQL", level: 84 },
  { name: "AI Integration", level: 80 },
  { name: "LLM APIs", level: 78 },
  { name: "Prompt Engineering", level: 82 },
  { name: "Machine Learning", level: 75 },
];

export const skills = [
  {
    category: "Full Stack",
    items: ["MERN Stack", "Next.js", "TypeScript", "React", "Node.js", "Express.js"],
  },
  {
    category: "Web Development",
    items: [
      "HTML/CSS",
      "JavaScript",
      "Sass",
      "Tailwind CSS",
      "REST APIs",
      "Responsive Design",
      "Git",
    ],
  },
  {
    category: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    category: "AI",
    items: [
      "AI Integration",
      "LLM APIs",
      "Prompt Engineering",
      "Machine Learning",
      "AI-Assisted Development",
    ],
  },
];

export const experience = [
  {
    id: 1,
    role: "Senior Software Engineer I",
    company: "Samsara",
    location: "San Francisco, CA",
    period: "Feb 2025 — Present",
    description:
      "Building solutions on the Connected Equipment team for customers with complex physical operations.",
    highlights: [
      "Build solutions for customers with complex physical operations on the Connected Equipment team",
      "Contribute to product development for fleet operations, telematics, and IoT-connected equipment at scale",
    ],
    technologies: ["Python", "Java", "IoT", "Telematics", "Fleet Operations"],
  },
  {
    id: 2,
    role: "Software Engineer II",
    company: "Samsara",
    location: "San Francisco, CA",
    period: "Feb 2024 — Feb 2025",
    description:
      "Advanced product integrations and platform capabilities supporting Samsara's fleet operations platform.",
    highlights: [
      "Advanced product integrations and platform capabilities for fleet operations",
      "Collaborated cross-functionally to deliver features for customers managing large-scale physical operations",
    ],
    technologies: ["Python", "Java", "REST APIs", "Product Integrations"],
  },
  {
    id: 3,
    role: "Software Engineer I",
    company: "Samsara",
    location: "San Francisco, CA",
    period: "May 2021 — Feb 2024",
    description:
      "Product Integrations team member implementing third-party integrations and platform upgrades for Samsara's apps marketplace.",
    highlights: [
      "Implemented end-to-end three new third-party integrations (CAT AEMP 2.0, Hino, and Drov) in the Samsara apps marketplace",
      "Extended feature sets for existing integrations (GM, Carrier, and ThermoKing) to drive additional customer value",
      "Oversaw company-wide Amazon Aurora database upgrade with minimal customer impact and downtime",
    ],
    technologies: ["Python", "Java", "Amazon Aurora", "MySQL", "REST APIs"],
  },
  {
    id: 4,
    role: "Software Engineer",
    company: "WePay (JPMorgan Chase)",
    location: "Remote",
    period: "Jun 2020 — May 2021",
    description:
      "Built backend services and tooling for tax reporting, merchant verification, and production monitoring at WePay.",
    highlights: [
      "Designed and implemented a Python REST API for internal corrections to tax reporting data on 1099-K reports, including MySQL and BigQuery schemas",
      "Enabled Kafka messaging within Java microservices to support a future internal audit logging service",
      "Improved alerting and monitoring of vendor checks using ElastAlert, Elasticsearch, and Kibana (~50,000 checks/month)",
      "Responded to production issues as on-call engineer with code fixes and data remediation",
      "Deployed hotfixes prior to firm tax deadlines and integrated a new verification vendor for Canadian merchants",
    ],
    technologies: ["Python", "Java", "Kafka", "MySQL", "BigQuery", "Elasticsearch"],
  },
  {
    id: 5,
    role: "CS 61A Undergraduate Student Instructor",
    company: "UC Berkeley EECS",
    location: "Berkeley, CA",
    period: "Aug 2018 — May 2020",
    description:
      "Taught Python and fundamental programming concepts to students with varied prior experience.",
    highlights: [
      "Taught Python and fundamental programming concepts in discussion sections and office hours",
      "Advised students on academic and career questions",
      "Rated 4.55/5.0 in student teaching evaluations, above departmental average",
    ],
    technologies: ["Python", "Teaching", "CS 61A"],
  },
  {
    id: 6,
    role: "CS 61B Undergraduate Student Instructor",
    company: "UC Berkeley EECS",
    location: "Berkeley, CA",
    period: "Jan 2019 — Aug 2019",
    description:
      "Taught Java, software engineering principles, algorithms, OOP, and common data structures.",
    highlights: [
      "Taught Java, software engineering principles, sorting/search algorithms, OOP, and data structures",
      "Managed course Q&A via Piazza and conducted design reviews for student projects",
      "Rated 4.58/5.0 in student teaching evaluations, above departmental average",
    ],
    technologies: ["Java", "Data Structures", "Teaching", "CS 61B"],
  },
  {
    id: 7,
    role: "CS 61BL Tutor",
    company: "UC Berkeley EECS",
    location: "Berkeley, CA",
    period: "May 2018 — Aug 2018",
    description:
      "Co-led labs and mentored academic interns for UC Berkeley's accelerated Java course.",
    highlights: [
      "Co-led four three-hour labs weekly",
      "Mentored academic interns in lab, providing feedback and teaching advice",
      "Participated in weekly staff meetings covering course policies, logistics, and assignment reviews",
    ],
    technologies: ["Java", "Teaching", "CS 61BL"],
  },
  {
    id: 8,
    role: "Event Planning Assistant Supervisor",
    company: "ASUC Student Union",
    location: "Berkeley, CA",
    period: "Nov 2016 — May 2019",
    description:
      "Supervised event planning operations for student groups at UC Berkeley.",
    highlights: [
      "Confirmed 100+ events per semester for student groups",
      "Updated training manuals and reference documents to comply with campus guidelines",
      "Streamlined inbox management and internal procedures to improve event turnaround time",
    ],
    technologies: ["Operations", "Event Management"],
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Arts, Computer Science",
    institution: "University of California, Berkeley",
    location: "Berkeley, CA",
    period: "2016 — 2020",
    description:
      "Bachelor of Arts in Computer Science and Data Science. Focused on software engineering, algorithms, and systems.",
    achievements: [
      "Bachelor of Arts in Computer Science and Data Science (May 2020)",
      "CS 61A, 61B, and 61BL teaching roles during undergraduate studies",
      "Undergraduate Student Instructor with above-average teaching evaluations",
    ],
  },
  {
    id: 2,
    degree: "High School Diploma",
    institution: "Kent School",
    location: "Kent, CT",
    period: "2013 — 2016",
    description:
      "College preparatory high school education prior to studying Computer Science at UC Berkeley.",
    achievements: [
      "Graduated 2016",
      "Prepared for undergraduate study in Computer Science at UC Berkeley",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Samsara Apps Marketplace Integrations",
    description:
      "End-to-end third-party integrations for CAT AEMP 2.0, Hino, and Drov, plus extended capabilities for GM, Carrier, and ThermoKing in Samsara's apps marketplace.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    tags: ["Python", "Java", "REST APIs", "Product Integrations"],
  },
  {
    id: 2,
    title: "WePay Tax Reporting API",
    description:
      "Python REST API for internal corrections to tax reporting data on 1099-K reports, with MySQL and BigQuery schemas supporting accurate merchant reporting.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Python", "REST API", "MySQL", "BigQuery"],
  },
  {
    id: 3,
    title: "Vendor Verification Monitoring",
    description:
      "Real-time alerting and dashboard monitoring ~50,000 vendor checks per month using ElastAlert, Elasticsearch, and Kibana at WePay.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["Elasticsearch", "Kibana", "ElastAlert", "Java"],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Work" },
  { href: "/resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];
