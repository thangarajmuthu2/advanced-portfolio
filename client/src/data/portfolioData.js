// Central place to edit all your portfolio content.
// Update this file with your latest details anytime — no need to touch components.

export const profile = {
  name: "Thangaraj M",
  title: "MERN Stack Developer",
  tagline:
    "Computer Science graduate (2026) building scalable full-stack web applications with React.js, Node.js, Express.js & MongoDB.",
  location: "Chennai, Tamil Nadu, India",
  email: "muthuthangaraj2@gmail.com",
  phone: "+91 63699 01498",
  github: "https://github.com/thangarajmuthu2",
  linkedin: "https://linkedin.com/in/thangarajmuthu2",
  resumeUrl: "/resume/Thangaraj_M_Resume.pdf",
};

export const about = {
  summary:
    "I'm a Computer Science and Engineering graduate (2026) with hands-on experience in React.js, Node.js, Express.js, and MongoDB. I specialize in developing REST APIs and full-stack web applications using the MERN stack. As a former MERN/Full Stack Intern at BDreamz, I built and integrated full-stack modules, resolved integration issues, and collaborated closely with teams to ship features on schedule.",
  highlights: [
    "Hands-on MERN Stack development experience via real-world internship",
    "Built REST APIs and role-based full-stack platforms",
    "Strong foundation in Data Structures, DBMS and OOP concepts",
    "Active learner — completed certifications in Cloud, Data Science & Communication",
  ],
};

export const skills = [
  {
    category: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "JavaScript (ES6+)"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST API", "Spring Boot"],
  },
  {
    category: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    category: "Languages",
    items: ["Java", "JavaScript"],
  },
  {
    category: "Tools & Cloud",
    items: ["Git", "GitHub", "Postman", "VS Code", "Google Cloud"],
  },
  {
    category: "Soft Skills",
    items: [
      "Adaptability",
      "Communication",
      "Teamwork",
      "Analytical Thinking",
      "Problem Solving",
    ],
  },
];

export const experience = [
  {
    role: "MERN / Full Stack Intern",
    company: "BDreamz",
    duration: "Internship",
    points: [
      "Built and integrated multiple full-stack modules using React.js and Node.js",
      "Developed REST APIs and connected frontend components with backend services",
      "Resolved integration issues and improved application stability",
      "Collaborated with a team to deliver project features on schedule",
    ],
  },
];

export const education = [
  {
    degree: "B.E. Computer Science and Engineering",
    institution: "Unnamalai Institute of Technology, Kovilpatti",
    duration: "2022 - 2026",
    score: "CGPA: 7.2",
  },
];

export const certifications = [
  {
    name: "Foundation Level in Data Science",
    issuer: "IITM BS Degree Program",
  },
  {
    name: "Cloud and Cybersecurity",
    issuer: "Google Cloud Skill Boost",
  },
  {
    name: "Communication Skills",
    issuer: "Naan Mudhalvan",
  },
];

export const achievements = [
  {
    title: "Event Coordinator - Techaastra 2K24 & Innofest'25",
    description: "Coordinated technical events and volunteers for college-level fests.",
  },
];

// Fallback projects (used only if the backend API is unreachable)
export const fallbackProjects = [
  {
    _id: "fallback-1",
    title: "ProConnect - Trusted Home Service Booking Platform",
    description:
      "A full-stack platform connecting clients with verified service professionals. Implemented role-based modules for Clients, Workers, and Administrators, with worker verification and admin approval workflows. Designed REST APIs and MongoDB schemas for bookings, ratings, and user management, and integrated a review system to prevent fake feedback.",
    techStack: ["Node.js", "Express.js", "MongoDB", "REST API", "HTML5", "CSS3", "JavaScript"],
    githubLink: "https://github.com/thangarajmuthu2",
    liveLink: "",
    duration: "Jan 2024 - Mar 2024",
    featured: true,
  },
  {
    _id: "fallback-2",
    title: "Movie Recommendation System",
    description:
      "A full-stack movie recommendation application built using React and Node.js. Stored user profiles and movie information using MongoDB, built REST APIs for search, recommendations, and user management, and followed MVC architecture.",
    techStack: ["React.js", "Node.js", "MongoDB", "REST API"],
    githubLink: "https://github.com/thangarajmuthu2",
    liveLink: "",
    duration: "",
    featured: true,
  },
  {
    _id: "fallback-3",
    title: "Personal Portfolio Website",
    description:
      "A responsive portfolio website built using React.js with component-based design and smooth navigation.",
    techStack: ["React.js", "JavaScript", "CSS3", "HTML5"],
    githubLink: "https://github.com/thangarajmuthu2",
    liveLink: "",
    duration: "",
    featured: false,
  },
];
