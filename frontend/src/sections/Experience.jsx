import React, { useEffect, useRef, useState } from "react";
import {
  FaBriefcase,
  FaLaptopCode,
  FaServer,
  FaFileAlt,
  FaShieldAlt,
  FaGraduationCap,
  FaTrophy,
  FaMapMarkerAlt,
  FaDesktop
} from "react-icons/fa";
import Vcodez from "../assets/Vcodez.pdf";
import CodeTech from "../assets/CodeTech.pdf";
import Teachnook from "../assets/Teachnook.pdf";
import { API_URL, getAssetUrl } from "../utils/api";

const EXPERIENCE_TYPES = [
  { key: "Work", label: "Work Experience", icon: <FaBriefcase /> },
  { key: "Internship", label: "Internship Experience", icon: <FaGraduationCap /> }
];

const INTERNSHIP_CATEGORIES = [
  "Networking & Cybersecurity",
  "Web Development & Programming"
];

const staticExperiences = [
  {
    role: "Residential Desktop Service Engineer",
    company: "Ascent E Digit Solutions",
    location: "High Court, Chennai",
    employmentType: "Full-time",
    type: "On-Site",
    experienceType: "Work",
    category: "",
    duration: "",
    description:
      "Providing on-site desktop hardware, peripheral, printer, scanner, display system, and internet connectivity support at the High Court, Chennai.",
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
    certificateUrl: "",
    isStatic: true
  },
  {
    role: "Cybersecurity Intern",
    company: "Teachnook Innovations",
    type: "On-Site",
    employmentType: "Internship",
    experienceType: "Internship",
    category: "Networking & Cybersecurity",
    duration: "November 2022 – December 2022",
    description:
      "Gained foundational theoretical knowledge of computer networking and cybersecurity, focusing on common cyber attacks, security risks and methods of preventing potential threats.",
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
    certificateUrl: Teachnook,
    isStatic: true
  },
  {
    role: "Java Developer Intern",
    company: "VCodez Innovated Ideas",
    type: "On-Site",
    employmentType: "Internship",
    experienceType: "Internship",
    category: "Web Development & Programming",
    duration: "April 2025 – June 2025",
    description:
      "Gained practical training in Java Full Stack Development, focusing on web application development, database integration, API handling and application troubleshooting.",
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
    certificateUrl: Vcodez,
    isStatic: true
  },
  {
    role: "MERN Stack Developer Intern",
    company: "CodeTech IT Solutions",
    type: "On-Site",
    employmentType: "Internship",
    experienceType: "Internship",
    category: "Web Development & Programming",
    duration: "September 2025 – December 2025",
    description:
      "Gained practical training in MERN Stack Development, focusing on frontend and backend development, database connectivity and API integration.",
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
    certificateUrl: CodeTech,
    isStatic: true
  }
];

const getExperienceIcon = (role = "", category = "", experienceType = "") => {
  const r = role.toLowerCase();
  const c = category.toLowerCase();
  if (r.includes("desktop") || r.includes("service engineer") || r.includes("support")) {
    return <FaDesktop />;
  }
  if (r.includes("security") || r.includes("cyber") || c.includes("cyber") || c.includes("network")) {
    return <FaShieldAlt />;
  }
  if (r.includes("full stack") || r.includes("java") || r.includes("front") || r.includes("web") || r.includes("development")) {
    return <FaLaptopCode />;
  }
  if (r.includes("mern") || r.includes("backend") || r.includes("node") || r.includes("server")) {
    return <FaServer />;
  }
  if (experienceType === "Internship") return <FaGraduationCap />;
  return <FaBriefcase />;
};

const Experience = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [expList, setExpList] = useState([]);
  const [activeExperienceType, setActiveExperienceType] = useState("Work");
  const [activeInternshipCategory, setActiveInternshipCategory] = useState("Networking & Cybersecurity");

  useEffect(() => {
    const controller = new AbortController();
    const fetchExperience = async () => {
      try {
        const response = await fetch(`${API_URL}/experience`, { signal: controller.signal });
        if (!response.ok) throw new Error("API not active");
        const data = await response.json();
        if (Array.isArray(data)) {
          setExpList(data);
        } else {
          setExpList(staticExperiences);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log("Using static Experience fallback data.", error);
          setExpList(staticExperiences);
        }
      }
    };
    fetchExperience();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    const safetyTimer = setTimeout(() => {
      setVisible(true);
    }, 1500);

    return () => {
      controller.abort();
      clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, []);

  const handleExperienceTypeChange = (typeKey) => {
    setActiveExperienceType(typeKey);
    if (typeKey === "Internship") {
      setActiveInternshipCategory("Networking & Cybersecurity");
    }
  };

  const filteredExperiences = expList.filter((exp) => {
    const expType = exp.experienceType || "Internship";
    if (activeExperienceType === "Work") {
      return expType === "Work";
    }
    const expCategory = exp.category || "Web Development & Programming";
    return expType === "Internship" && expCategory === activeInternshipCategory;
  });

  const activeTypeLabel =
    EXPERIENCE_TYPES.find((t) => t.key === activeExperienceType)?.label || activeExperienceType;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="w-full bg-gray-900 dark:bg-gray-200 text-gray-300 dark:text-gray-800 py-20 px-6 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h3
          className={`text-3xl font-bold text-white dark:text-gray-900 mb-8 flex items-center justify-center gap-4 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <FaBriefcase className="text-4xl" />
          Experience
        </h3>

        {/* Main Experience Type Switcher: Work Experience vs Internship Experience */}
        <div
          className={`flex flex-wrap justify-center gap-3 ${
            activeExperienceType === "Internship" ? "mb-5" : "mb-12"
          } transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          role="tablist"
          aria-label="Experience type"
        >
          {EXPERIENCE_TYPES.map((tab) => {
            const isActive = activeExperienceType === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleExperienceTypeChange(tab.key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition cursor-pointer ${
                  isActive
                    ? "bg-yellow-400 dark:bg-blue-600 text-gray-900 dark:text-white border-yellow-400 dark:border-blue-600 shadow-lg"
                    : "bg-gray-800 dark:bg-gray-100 text-gray-300 dark:text-gray-700 border-gray-700 dark:border-gray-300 hover:border-yellow-400 dark:hover:border-blue-500 hover:text-white dark:hover:text-gray-900"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Subcategory Switcher: ONLY inside Internship Experience */}
        {activeExperienceType === "Internship" && (
          <div
            className={`flex flex-wrap justify-center gap-2.5 mb-12 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            role="tablist"
            aria-label="Internship technical category"
          >
            {INTERNSHIP_CATEGORIES.map((category) => {
              const isActive = activeInternshipCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveInternshipCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition cursor-pointer ${
                    isActive
                      ? "border-yellow-400 dark:border-blue-600 bg-yellow-400/15 dark:bg-blue-600/15 text-yellow-400 dark:text-blue-700 font-semibold"
                      : "bg-gray-800/60 dark:bg-gray-100/80 text-gray-400 dark:text-gray-600 border-gray-700 dark:border-gray-300 hover:border-yellow-400/60 dark:hover:border-blue-400 hover:text-gray-200 dark:hover:text-gray-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Timeline or Empty State */}
        {filteredExperiences.length === 0 ? (
          <div className="max-w-3xl mx-auto border border-gray-700 dark:border-gray-300 rounded-2xl bg-gray-800/50 dark:bg-gray-100 px-6 py-10 text-center space-y-2">
            <p className="text-base font-semibold text-white dark:text-gray-900">
              {activeExperienceType === "Work"
                ? `No ${activeTypeLabel} entries added yet.`
                : `No ${activeTypeLabel} entries in ${activeInternshipCategory} yet.`}
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-600">
              Select another tab or manage entries from the Admin Panel.
            </p>
          </div>
        ) : (
          <div className="space-y-16 ml-6">
            {filteredExperiences.map((exp, index) => (
              <ExperienceItem
                key={exp._id || `${exp.company}-${exp.role}-${index}`}
                visible={visible}
                icon={getExperienceIcon(exp.role, exp.category, exp.experienceType)}
                title={exp.role}
                company={exp.company}
                location={exp.location}
                employmentType={exp.employmentType}
                type={exp.type}
                duration={exp.duration}
                description={exp.description}
                responsibilities={exp.responsibilities}
                technologies={exp.technologies}
                achievements={exp.achievements}
                onView={
                  exp.certificateUrl
                    ? exp.isStatic
                      ? exp.certificateUrl
                      : getAssetUrl(exp.certificateUrl)
                    : null
                }
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* ---------- Experience Timeline Item ---------- */

const ExperienceItem = ({
  icon,
  title,
  company,
  location,
  employmentType,
  type,
  duration,
  description,
  responsibilities,
  technologies,
  achievements,
  visible,
  onView
}) => (
  <div
    className={`relative pl-10 sm:pl-14 transition-all duration-700 ease-out ${
      visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
    }`}
  >
    {/* Vertical Line */}
    <span className="absolute left-[5px] top-14 bottom-0 w-[2px] bg-yellow-400 dark:bg-blue-500" />

    {/* Icon */}
    <span className="absolute left-[-16px] top-0 w-12 h-12 bg-gray-900 dark:bg-gray-200 border-2 border-yellow-400 dark:border-blue-500 rounded-full flex items-center justify-center shadow-lg">
      <span className="text-2xl text-yellow-400 dark:text-blue-500">{icon}</span>
    </span>

    {/* Content */}
    <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-6 border border-gray-700 dark:border-gray-300 rounded-2xl hover:border-yellow-400 dark:hover:border-blue-500 hover:bg-gray-800 dark:hover:bg-gray-100 transition px-4 sm:px-6 py-5">
      {/* Left Content */}
      <div className="space-y-2.5 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h4 className="text-lg sm:text-xl font-semibold text-white dark:text-gray-900 break-words">
            {title}
          </h4>
          {employmentType && (
            <span className="text-[11px] font-semibold bg-yellow-400/15 text-yellow-400 dark:bg-blue-100 dark:text-blue-700 px-2.5 py-0.5 rounded-full border border-yellow-400/30 dark:border-blue-200">
              {employmentType}
            </span>
          )}
          {type && (
            <span className="text-[11px] font-semibold bg-gray-700/60 text-gray-200 dark:bg-gray-200 dark:text-gray-700 px-2.5 py-0.5 rounded-full">
              {type}
            </span>
          )}
        </div>

        <p className="text-gray-300 dark:text-gray-700 text-sm sm:text-base font-medium break-words">
          {company}
        </p>

        {(location || duration) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-gray-400 dark:text-gray-600">
            {location && (
              <span className="flex items-center gap-1.5">
                <FaMapMarkerAlt className="text-yellow-400 dark:text-blue-600 text-xs" />
                {location}
              </span>
            )}
            {duration && <span>{duration}</span>}
          </div>
        )}

        {description && (
          <p className="text-sm text-gray-300 dark:text-gray-700 leading-relaxed pt-1">
            {description}
          </p>
        )}

        {Array.isArray(responsibilities) && responsibilities.length > 0 && (
          <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-gray-300 dark:text-gray-700 pt-1">
            {responsibilities.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {achievements && (
          <p className="flex items-start gap-2 text-xs sm:text-sm text-yellow-400/90 dark:text-blue-700 pt-1">
            <FaTrophy className="mt-0.5 flex-shrink-0" />
            <span>{achievements}</span>
          </p>
        )}

        {Array.isArray(technologies) && technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1.5">
            {technologies.map((tech, idx) => (
              <span
                key={idx}
                className="text-[11px] font-semibold bg-gray-700/50 text-yellow-400 dark:bg-gray-200 dark:text-blue-600 px-2.5 py-1 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Right Button */}
      {onView && (
        <a
          href={onView}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-yellow-400 dark:bg-blue-600 text-gray-900 dark:text-white px-5 py-2 rounded-full font-medium hover:scale-105 transition shadow-md whitespace-nowrap"
        >
          <FaFileAlt />
          Certificate
        </a>
      )}
    </div>
  </div>
);

export default Experience;
