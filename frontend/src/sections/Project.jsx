import React, { useEffect, useRef, useState } from "react";
import { FaProjectDiagram, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import dtrImg from "../assets/train.jpg";
import votingImg from "../assets/voting-system.jpg";
import todoImg from "../assets/to-do.jpg";
import alertImg from "../assets/alert-sys.jpg";
import cyber from "../assets/cyber.jpg";
import trucars from "../assets/trucars.jpg";
import { API_URL, getAssetUrl } from "../utils/api";

const PREFERRED_CATEGORY_ORDER = [
  "Web Development",
  "Networking & Cybersecurity",
  "Programming & Coding"
];

const staticProjects = [
  {
    title:
      "Detection Of Cyber Attacks In Industrial Control Systems Using Artificial Neural Networks",
    description:
      "Focuses on detecting water-bed cyber-attacks using Artificial Neural Networks (ANNs). The system uses machine learning to learn normal and abnormal network behavior from datasets to identify attacks effectively. Data preprocessing, feature extraction, training, and model evaluation are utilized to improve classification efficiency and cybersecurity protection.",
    image: cyber,
    category: "Networking & Cybersecurity",
    github:
      "https://github.com/arasu-rcb/DETECTION-OF-CYBER-ATTACKS-IN-INDUSTRIAL-CONTROL-SYSTEMS-USING-ANN",
    techStack: ["Python", "TensorFlow", "Keras", "Pandas"]
  },
  {
    title: "Dynamic Train Ticket Reservation System",
    description:
      "A digital booking platform featuring automated ticketing pipelines. Leverages dynamic seat pricing, real-time ticket availability queries, seat allocation logic, and automated booking receipts.",
    image: dtrImg,
    category: "Web Development",
    github: "https://github.com/harishankar177/Dynamic-ticket-reservation-system",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"]
  },
  {
    title: "Online Voting System",
    description:
      "A secured online polling portal designed to run authenticated democratic elections. Integrates robust voter verification controls, single-vote locking mechanisms, and real-time live result tallies.",
    image: votingImg,
    category: "Web Development",
    github: "https://github.com/arasu-rcb/Online-Voting-System",
    techStack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"]
  },
  {
    title: "Todo App",
    description:
      "A clean, functional task manager for daily work scheduling. Supports task CRUD operations, deadline alerts, customizable category filters, and persistent localStorage data retention.",
    image: todoImg,
    category: "Web Development",
    github: "https://github.com/arasu-rcb/To-Do",
    techStack: ["React.js", "Tailwind CSS", "JavaScript"]
  },
  {
    title: "Smart Alert System",
    description:
      "A computer-vision safety system designed to detect drowsiness or physical obstruction. Analyzes live video streams using OpenCV to monitor facial landmarks and gives an alert warning if the user closes their eyes or if their face is obstructed.",
    image: alertImg,
    category: "Programming & Coding",
    github: "https://github.com/arasu-rcb/SmartAlertSystem",
    techStack: ["Python", "Machine Learning", "Pygame", "Tkinter", "OpenCV"]
  },
  {
    title: "TruCars",
    description:
      "A full-featured automotive dealership and rental hub. Includes advanced vehicle searching/filtering, automated reservation workflows, pricing models, and user feedback systems.",
    image: trucars,
    category: "Web Development",
    github: "https://github.com/arasu-rcb/TruCars",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"]
  }
];

const Project = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [projectList, setProjectList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All Projects");

  useEffect(() => {
    const controller = new AbortController();

    const loadProjectsAndCategories = async () => {
      try {
        const [projectsRes, categoriesRes] = await Promise.all([
          fetch(`${API_URL}/projects`, { signal: controller.signal }),
          fetch(`${API_URL}/projects/categories`, { signal: controller.signal }).catch(() => null)
        ]);

        if (!projectsRes.ok) throw new Error("API not active");
        const data = await projectsRes.json();

        if (Array.isArray(data)) {
          const mapped = data.map((p) => ({
            ...p,
            image: p.image ? getAssetUrl(p.image) : ""
          }));
          setProjectList(mapped);

          let dynamicCats = [];
          if (categoriesRes && categoriesRes.ok) {
            const catData = await categoriesRes.json();
            if (Array.isArray(catData.categories)) {
              dynamicCats = catData.categories;
            }
          }
          if (dynamicCats.length === 0) {
            const fromProjects = Array.from(
              new Set(mapped.map((p) => p.category).filter(Boolean))
            );
            dynamicCats = [
              ...PREFERRED_CATEGORY_ORDER.filter((c) => fromProjects.includes(c)),
              ...fromProjects.filter((c) => !PREFERRED_CATEGORY_ORDER.includes(c))
            ];
          }
          setCategories(dynamicCats);
        } else {
          setProjectList(staticProjects);
          setCategories(PREFERRED_CATEGORY_ORDER);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.log("Using static Projects fallback data.");
          setProjectList(staticProjects);
          setCategories(PREFERRED_CATEGORY_ORDER);
        }
      }
    };

    loadProjectsAndCategories();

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

  const filterButtons = ["All Projects", ...categories];

  const filteredProjects =
    activeFilter === "All Projects"
      ? projectList
      : projectList.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full bg-gray-900 dark:bg-gray-200 text-gray-300 dark:text-gray-800 py-20 px-6 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-10 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-3xl font-bold text-white dark:text-gray-900 flex items-center justify-center gap-3">
            <FaProjectDiagram className="text-white dark:text-gray-900 text-3xl" />
            My Projects
          </h3>
          <p className="text-gray-400 dark:text-gray-600 mt-2">
            The projects showcasing my skills and experience
          </p>
        </div>

        {/* Dynamic Category Filter Buttons */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          role="tablist"
          aria-label="Project categories"
        >
          {filterButtons.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition cursor-pointer ${
                  isActive
                    ? "bg-yellow-400 dark:bg-blue-600 text-gray-900 dark:text-white border-yellow-400 dark:border-blue-600 shadow-lg"
                    : "bg-gray-800 dark:bg-gray-100 text-gray-300 dark:text-gray-700 border-gray-700 dark:border-gray-300 hover:border-yellow-400 dark:hover:border-blue-500 hover:text-white dark:hover:text-gray-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="border border-gray-700 dark:border-gray-300 rounded-2xl p-10 text-center bg-gray-800 dark:bg-white text-gray-400 dark:text-gray-600 text-sm">
            No projects found in {activeFilter}.
          </div>
        ) : (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project._id || `${project.title}-${index}`}
                project={project}
                visible={visible}
                delay={index * 100}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* ---------- Project Card ---------- */

const ProjectCard = ({ project, visible, delay }) => (
  <div
    style={{ transitionDelay: `${delay}ms` }}
    className={`group border border-gray-700 dark:border-gray-300 rounded-2xl overflow-hidden hover:border-yellow-400 dark:hover:border-blue-500 transition-all duration-700 bg-gray-800 dark:bg-white flex flex-col justify-between ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    }`}
  >
    <div>
      {/* Image */}
      <div className="overflow-hidden relative">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover transform group-hover:scale-110 transition duration-700"
        />
        {project.category && (
          <span className="absolute top-3 left-3 text-[11px] font-semibold bg-gray-900/85 dark:bg-white/90 text-yellow-400 dark:text-blue-600 px-2.5 py-1 rounded-full border border-gray-700/60 dark:border-gray-300 backdrop-blur-sm">
            {project.category}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        <h4 className="text-xl font-semibold text-white dark:text-gray-900 break-words leading-snug">
          {project.title}
        </h4>

        <p className="text-gray-400 dark:text-gray-600 text-sm leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.techStack?.map((tech, i) => (
            <span
              key={i}
              className="text-[11px] font-semibold bg-gray-700/50 text-yellow-400 dark:bg-gray-100 dark:text-blue-600 px-2.5 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Actions */}
    <div className="p-6 pt-0">
      <div className="flex flex-wrap gap-5 pt-2 border-t border-gray-700/50 dark:border-gray-200">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm hover:text-white dark:hover:text-gray-900 transition text-gray-400 dark:text-gray-600 font-medium"
          >
            <FaGithub />
            Code
          </a>
        )}
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm hover:text-yellow-400 dark:hover:text-blue-600 transition text-gray-400 dark:text-gray-600 font-medium"
          >
            <FaExternalLinkAlt className="text-xs" />
            Live Demo
          </a>
        )}
      </div>
    </div>
  </div>
);

export default Project;
