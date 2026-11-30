import Experience from "../models/experience.js";

export const WORK_EXPERIENCE_ENTRY = {
  company: "Ascent E Digit Solutions",
  role: "Residential Desktop Service Engineer",
  location: "High Court, Chennai",
  employmentType: "Full-time",
  duration: "",
  description:
    "Providing on-site desktop hardware, peripheral, printer, scanner, display system, and internet connectivity support at the High Court, Chennai.",
  type: "On-Site",
  experienceType: "Work",
  category: "",
  responsibilities: [
    "Printer and scanner troubleshooting and technical support.",
    "Desktop hardware and peripheral support.",
    "Printer connectivity and configuration.",
    "Keyboard, mouse and other peripheral troubleshooting.",
    "Basic desktop setup and assembly.",
    "Technical assistance for display systems in court halls.",
    "Basic internet connectivity troubleshooting.",
    "On-site technical support and maintenance."
  ],
  technologies: [
    "Desktop Hardware",
    "Printers & Scanners",
    "Peripherals",
    "Display Systems",
    "Internet Troubleshooting",
    "On-Site Support"
  ],
  achievements: "",
  certificateUrl: ""
};

export const INTERNSHIP_ENTRIES = [
  {
    matchCompany: /teachnook/i,
    company: "Teachnook Innovations",
    role: "Cybersecurity Intern",
    duration: "November 2022 – December 2022",
    description:
      "Gained foundational theoretical knowledge of computer networking and cybersecurity, focusing on common cyber attacks, security risks and methods of preventing potential threats.",
    type: "On-Site",
    employmentType: "Internship",
    experienceType: "Internship",
    category: "Networking & Cybersecurity",
    responsibilities: [
      "Computer networking fundamentals.",
      "Understanding different types of cyber attacks.",
      "Learning about potential network and system security risks.",
      "Studying basic cyber attack prevention methods.",
      "Understanding cybersecurity practices and network security fundamentals."
    ],
    technologies: [
      "Networking Fundamentals",
      "Cybersecurity",
      "Cyber Attacks",
      "Attack Prevention",
      "Network Security"
    ],
    achievements: "",
    certificateUrl: "/uploads/resume/Teachnook.pdf"
  },
  {
    matchCompany: /vcode/i,
    company: "VCodez Innovated Ideas",
    role: "Java Developer Intern",
    duration: "April 2025 – June 2025",
    description:
      "Gained practical training in Java Full Stack Development, focusing on web application development, database integration, API handling and application troubleshooting.",
    type: "On-Site",
    employmentType: "Internship",
    experienceType: "Internship",
    category: "Web Development & Programming",
    responsibilities: [
      "Java programming and Full Stack Development fundamentals.",
      "Web application development.",
      "Database integration and connectivity.",
      "API handling and application troubleshooting.",
      "Problem-solving and debugging."
    ],
    technologies: [
      "Java",
      "Full Stack Development",
      "Database Integration",
      "API Handling",
      "Debugging"
    ],
    achievements: "",
    certificateUrl: "/uploads/resume/Vcodez.pdf"
  },
  {
    matchCompany: /codetech/i,
    company: "CodeTech IT Solutions",
    role: "MERN Stack Developer Intern",
    duration: "September 2025 – December 2025",
    description:
      "Gained practical training in MERN Stack Development, focusing on frontend and backend development, database connectivity and API integration.",
    type: "On-Site",
    employmentType: "Internship",
    experienceType: "Internship",
    category: "Web Development & Programming",
    responsibilities: [
      "MongoDB database fundamentals.",
      "Express.js and Node.js backend development.",
      "React.js frontend development.",
      "Frontend and backend integration.",
      "REST API handling and database connectivity.",
      "Application debugging and troubleshooting."
    ],
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "REST APIs",
      "Full Stack Development"
    ],
    achievements: "",
    certificateUrl: "/uploads/resume/CodeTech.pdf"
  }
];

export const seedExperience = async () => {
  try {
    const experienceCount = await Experience.countDocuments();
    if (experienceCount === 0) {
      const defaultExperience = [
        WORK_EXPERIENCE_ENTRY,
        ...INTERNSHIP_ENTRIES.map(({ matchCompany: _match, ...entry }) => entry)
      ];
      await Experience.insertMany(defaultExperience);
      console.log("Experiences list seeded successfully.");
    } else {
      console.log("Experiences database is already populated.");
    }
  } catch (error) {
    console.error("Error seeding Experience:", error.message);
    throw error;
  }
};
