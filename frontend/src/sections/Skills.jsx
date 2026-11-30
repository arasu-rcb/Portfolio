import React, { useEffect, useRef, useState } from "react";
import { API_URL, getAssetUrl } from "../utils/api";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaPython,
  FaJava,
  FaTools,
  FaNetworkWired,
  FaMicrochip,
  FaServer,
  FaShieldAlt,
  FaPhp,
  FaRust,
  FaDocker,
  FaAws,
  FaLinux,
  FaWindows,
  FaApple,
  FaTerminal,
  FaCode,
  FaDatabase,
  FaCloud,
  FaLaptopCode,
  FaMobileAlt,
  FaGlobe,
  FaBrain,
  FaJs,
  FaGitAlt,
  FaMicrosoft,
  FaSitemap,
  FaLayerGroup,
  FaExchangeAlt,
  FaLock,
  FaProjectDiagram
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiVercel,
  SiNetlify,
  SiBootstrap,
  SiSvelte,
  SiVuedotjs,
  SiAngular,
  SiTypescript,
  SiJquery,
  SiCplusplus,
  SiSharp,
  SiRuby,
  SiSwift,
  SiKotlin,
  SiPostgresql,
  SiRedis,
  SiSqlite,
  SiOracle,
  SiKubernetes,
  SiFirebase,
  SiGooglecloud,
  SiHeroku,
  SiDigitalocean,
  SiFigma,
  SiGo,
  SiCisco
} from "react-icons/si";

const skillIconMap = {
  "Cisco Packet Tracer": <SiCisco className="text-cyan-400" />,
  "Windows Command Prompt": <FaWindows className="text-blue-400" />,
  "Linux Commands": <FaLinux className="text-yellow-500" />,
  "Hardware Assembly": <FaMicrochip className="text-purple-400" />,
  "HTML": <FaHtml5 className="text-orange-500" />,
  "CSS": <FaCss3Alt className="text-blue-500" />,
  "React.js": <FaReact className="text-cyan-400" />,
  "Tailwind CSS": <SiTailwindcss className="text-blue-400" />,
  "Node.js": <FaNodeJs className="text-green-500" />,
  "MongoDB": <SiMongodb className="text-green-600" />,
  "MySQL": <SiMysql className="text-blue-600" />,
  "Python": <FaPython className="text-yellow-400" />,
  "Java": <FaJava className="text-red-600" />,
  "GitHub": <FaGithub className="text-gray-400" />,
  "Vercel": <SiVercel className="text-white dark:text-gray-900" />,
  "Netlify": <SiNetlify className="text-cyan-300" />
};

const skillIconNameMap = {
  // Web Development
  FaHtml5: <FaHtml5 className="text-orange-500" />,
  FaCss3Alt: <FaCss3Alt className="text-blue-500" />,
  FaReact: <FaReact className="text-cyan-400" />,
  SiTailwindcss: <SiTailwindcss className="text-blue-400" />,
  FaNodeJs: <FaNodeJs className="text-green-500" />,
  SiMongodb: <SiMongodb className="text-green-600" />,
  SiMysql: <SiMysql className="text-blue-600" />,
  SiBootstrap: <SiBootstrap className="text-purple-600" />,
  SiSvelte: <SiSvelte className="text-orange-600" />,
  SiVuedotjs: <SiVuedotjs className="text-green-500" />,
  SiAngular: <SiAngular className="text-red-600" />,
  SiTypescript: <SiTypescript className="text-blue-500" />,
  FaJs: <FaJs className="text-yellow-400" />,
  SiJquery: <SiJquery className="text-blue-400" />,

  // Programming Languages
  FaPython: <FaPython className="text-yellow-400" />,
  FaJava: <FaJava className="text-red-600" />,
  FaPhp: <FaPhp className="text-indigo-400" />,
  FaRust: <FaRust className="text-orange-500" />,
  SiGo: <SiGo className="text-cyan-500" />,
  SiCplusplus: <SiCplusplus className="text-blue-600" />,
  SiSharp: <SiSharp className="text-blue-500" />,
  SiRuby: <SiRuby className="text-red-500" />,
  SiSwift: <SiSwift className="text-orange-500" />,
  SiKotlin: <SiKotlin className="text-indigo-500" />,

  // Infrastructure, Networking & Security
  SiCisco: <SiCisco className="text-cyan-400" />,
  FaNetworkWired: <FaNetworkWired className="text-blue-400" />,
  FaSitemap: <FaSitemap className="text-cyan-400" />,
  FaLayerGroup: <FaLayerGroup className="text-indigo-400" />,
  FaExchangeAlt: <FaExchangeAlt className="text-emerald-400" />,
  FaLock: <FaLock className="text-amber-400" />,
  FaProjectDiagram: <FaProjectDiagram className="text-sky-400" />,
  FaServer: <FaServer className="text-indigo-400" />,
  FaMicrochip: <FaMicrochip className="text-purple-400" />,
  FaTools: <FaTools className="text-yellow-500" />,
  FaShieldAlt: <FaShieldAlt className="text-red-500" />,
  FaDocker: <FaDocker className="text-blue-400" />,
  SiKubernetes: <SiKubernetes className="text-blue-500" />,
  FaAws: <FaAws className="text-yellow-500" />,
  SiFirebase: <SiFirebase className="text-orange-500" />,
  SiGooglecloud: <SiGooglecloud className="text-blue-400" />,
  FaMicrosoft: <FaMicrosoft className="text-blue-600" />,
  SiHeroku: <SiHeroku className="text-purple-500" />,
  SiDigitalocean: <SiDigitalocean className="text-blue-400" />,

  // Databases
  SiPostgresql: <SiPostgresql className="text-blue-400" />,
  SiRedis: <SiRedis className="text-red-600" />,
  SiSqlite: <SiSqlite className="text-blue-500" />,
  SiOracle: <SiOracle className="text-red-600" />,

  // Tools & Collaboration
  FaGithub: <FaGithub className="text-gray-400" />,
  FaGitAlt: <FaGitAlt className="text-orange-600" />,
  SiVercel: <SiVercel className="text-white dark:text-gray-900" />,
  SiNetlify: <SiNetlify className="text-cyan-300" />,
  SiFigma: <SiFigma className="text-pink-500" />,

  // General OS & Utilities
  FaLinux: <FaLinux className="text-yellow-500" />,
  FaWindows: <FaWindows className="text-blue-500" />,
  FaApple: <FaApple className="text-gray-300 dark:text-gray-800" />,
  FaTerminal: <FaTerminal className="text-green-400" />,
  FaCode: <FaCode className="text-gray-400" />,
  FaDatabase: <FaDatabase className="text-blue-400" />,
  FaCloud: <FaCloud className="text-blue-300" />,
  FaLaptopCode: <FaLaptopCode className="text-indigo-400" />,
  FaMobileAlt: <FaMobileAlt className="text-gray-400" />,
  FaGlobe: <FaGlobe className="text-blue-400" />,
  FaBrain: <FaBrain className="text-pink-400" />
};

const renderSkillIcon = (skill) => {
  if (skill.icon && (skill.icon.startsWith("/uploads/") || skill.icon.startsWith("http"))) {
    return (
      <img
        src={getAssetUrl(skill.icon)}
        alt={skill.name}
        className="w-6 h-6 object-contain inline-block"
      />
    );
  }
  return (
    skillIconNameMap[skill.icon] ||
    skillIconMap[skill.name] ||
    <FaTools className="text-yellow-500" />
  );
};

const SKILL_CATEGORIES = [
  "Networking & Cybersecurity",
  "Web Development & Programming"
];

const SUBCATEGORY_ORDER = {
  "Networking & Cybersecurity": [
    "Networking Fundamentals",
    "IP Addressing & Network Configuration",
    "Networking Tools & Commands",
    "Cybersecurity Fundamentals",
    "Hardware & Technical Support"
  ],
  "Web Development & Programming": [
    "Web Development",
    "Programming Languages",
    "Tools"
  ]
};

const staticFallbackSkills = [
  // 1. Networking Fundamentals
  { name: "Computer Networking Basics", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaNetworkWired" },
  { name: "Network Types (LAN, WAN, MAN, PAN)", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaSitemap" },
  { name: "Network Topologies", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaProjectDiagram" },
  { name: "OSI Model (7 Layers)", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaLayerGroup" },
  { name: "Network Devices and Their Functions", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaServer" },
  { name: "Network Cables and Connectors", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaExchangeAlt" },

  // 2. IP Addressing & Network Configuration
  { name: "IPv4 Addressing Basics", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaGlobe" },
  { name: "IP Address and Subnet Mask Basics", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaServer" },
  { name: "Subnetting Fundamentals", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaSitemap" },
  { name: "MAC Addressing", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaMicrochip" },
  { name: "Basic Network Configuration", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaTools" },

  // 3. Networking Tools & Commands
  { name: "Cisco Packet Tracer", mainCategory: "Networking & Cybersecurity", category: "Networking Tools & Commands", icon: "SiCisco" },
  { name: "Windows Command Prompt", mainCategory: "Networking & Cybersecurity", category: "Networking Tools & Commands", icon: "FaWindows" },
  { name: "Linux Commands", mainCategory: "Networking & Cybersecurity", category: "Networking Tools & Commands", icon: "FaLinux" },
  { name: "Basic Network Commands (ipconfig, ping, tracert, nslookup)", mainCategory: "Networking & Cybersecurity", category: "Networking Tools & Commands", icon: "FaTerminal" },

  // 4. Cybersecurity Fundamentals
  { name: "Cybersecurity Basics", mainCategory: "Networking & Cybersecurity", category: "Cybersecurity Fundamentals", icon: "FaShieldAlt" },
  { name: "Common Cyber Attacks", mainCategory: "Networking & Cybersecurity", category: "Cybersecurity Fundamentals", icon: "FaLock" },
  { name: "Basic Attack Prevention Methods", mainCategory: "Networking & Cybersecurity", category: "Cybersecurity Fundamentals", icon: "FaShieldAlt" },
  { name: "Network Security Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Cybersecurity Fundamentals", icon: "FaNetworkWired" },

  // 5. Hardware & Technical Support
  { name: "Computer Hardware Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaMicrochip" },
  { name: "Hardware Assembly", mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaMicrochip" },
  { name: "Desktop and Peripheral Support", mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaTools" },
  { name: "Printer and Scanner Troubleshooting", mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaTools" },
  { name: "Basic Hardware Troubleshooting", mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaTools" },
  { name: "Basic Internet Connectivity Troubleshooting", mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaGlobe" },

  // Web Development & Programming (unchanged)
  { name: "HTML", mainCategory: "Web Development & Programming", category: "Web Development", icon: "FaHtml5" },
  { name: "CSS", mainCategory: "Web Development & Programming", category: "Web Development", icon: "FaCss3Alt" },
  { name: "React.js", mainCategory: "Web Development & Programming", category: "Web Development", icon: "FaReact" },
  { name: "Tailwind CSS", mainCategory: "Web Development & Programming", category: "Web Development", icon: "SiTailwindcss" },
  { name: "Node.js", mainCategory: "Web Development & Programming", category: "Web Development", icon: "FaNodeJs" },
  { name: "MongoDB", mainCategory: "Web Development & Programming", category: "Web Development", icon: "SiMongodb" },
  { name: "MySQL", mainCategory: "Web Development & Programming", category: "Web Development", icon: "SiMysql" },
  { name: "Python", mainCategory: "Web Development & Programming", category: "Programming Languages", icon: "FaPython" },
  { name: "Java", mainCategory: "Web Development & Programming", category: "Programming Languages", icon: "FaJava" },
  { name: "GitHub", mainCategory: "Web Development & Programming", category: "Tools", icon: "FaGithub" },
  { name: "Vercel", mainCategory: "Web Development & Programming", category: "Tools", icon: "SiVercel" },
  { name: "Netlify", mainCategory: "Web Development & Programming", category: "Tools", icon: "SiNetlify" }
];

const resolveSkillMainCategory = (skill) => {
  if (skill.mainCategory && SKILL_CATEGORIES.includes(skill.mainCategory)) {
    return skill.mainCategory;
  }
  const cat = (skill.category || "").toLowerCase();
  if (
    cat.includes("network") ||
    cat.includes("cyber") ||
    cat.includes("security") ||
    cat.includes("hardware") ||
    cat.includes("support") ||
    cat.includes("ip address")
  ) {
    return "Networking & Cybersecurity";
  }
  return "Web Development & Programming";
};

const Skills = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [skillList, setSkillList] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Networking & Cybersecurity");

  useEffect(() => {
    fetch(`${API_URL}/skills`)
      .then((res) => {
        if (!res.ok) throw new Error("API not active");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setSkillList(data);
        } else {
          setSkillList(staticFallbackSkills);
        }
      })
      .catch(() => {
        console.log("Using static Skills fallback data.");
        setSkillList(staticFallbackSkills);
      });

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
      clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, []);

  const filteredSkills = skillList.filter(
    (s) => resolveSkillMainCategory(s) === activeCategory
  );

  const preferredOrder = SUBCATEGORY_ORDER[activeCategory] || [];
  const uniqueSubcategories = Array.from(
    new Set(filteredSkills.map((s) => s.category || "General"))
  );
  const orderedCategories = [
    ...preferredOrder.filter((c) => uniqueSubcategories.includes(c)),
    ...uniqueSubcategories.filter((c) => !preferredOrder.includes(c))
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="w-full bg-gray-900 dark:bg-gray-200 text-gray-300 dark:text-gray-800 py-20 px-6 overflow-hidden scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h3
          className={`text-3xl font-bold text-white dark:text-gray-900 mb-8 text-center flex items-center justify-center gap-3 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <FaTools className="text-xl text-white dark:text-gray-900" />
          My Skills
        </h3>

        {/* Interactive Category Buttons */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-10 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          role="tablist"
          aria-label="Skill categories"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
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

        {/* Skills Grid */}
        {orderedCategories.length === 0 ? (
          <div className="border border-gray-700 dark:border-gray-300 rounded-2xl p-8 text-center bg-gray-800 dark:bg-gray-100 text-gray-400 dark:text-gray-600 text-sm">
            No skills added in {activeCategory} yet.
          </div>
        ) : (
          <div
            className={`grid gap-8 grid-cols-1 md:grid-cols-2 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {orderedCategories.map((cat) => {
              const catSkills = filteredSkills.filter(
                (s) => (s.category || "General") === cat
              );
              if (catSkills.length === 0) return null;
              return (
                <SkillCard key={cat} title={cat}>
                  {catSkills.map((skill, idx) => (
                    <Skill
                      key={skill._id || `${cat}-${skill.name}-${idx}`}
                      icon={renderSkillIcon(skill)}
                      name={skill.name}
                    />
                  ))}
                </SkillCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

/* ---------- Reusable Components ---------- */

const SkillCard = ({ title, children }) => (
  <div className="border border-gray-700 dark:border-gray-300 rounded-2xl p-6 transition transform hover:scale-[1.02] bg-gray-800 dark:bg-gray-100 h-full">
    <h4 className="text-xl font-semibold text-white dark:text-gray-900 mb-5">{title}</h4>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">{children}</div>
  </div>
);

const Skill = ({ icon, name }) => (
  <div className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700/40 dark:hover:bg-gray-200 transition">
    <span className="text-xl flex-shrink-0">{icon}</span>
    <p className="text-white dark:text-gray-900 text-sm sm:text-base font-medium leading-snug">{name}</p>
  </div>
);

export default Skills;
