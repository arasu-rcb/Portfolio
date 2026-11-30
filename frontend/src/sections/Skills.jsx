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
  "Network Protocols": <FaNetworkWired className="text-blue-400" />,
  "Routing & Switching": <FaServer className="text-indigo-400" />,
  "Hardware Assembly": <FaMicrochip className="text-purple-400" />,
  "Troubleshooting": <FaTools className="text-yellow-500" />,
  "Cyber Security (Basics)": <FaShieldAlt className="text-red-500" />,
  "Cisco Packet Tracer": <SiCisco className="text-cyan-400" />,
  "Windows Command Prompt": <FaWindows className="text-blue-400" />,
  "Linux Commands": <FaLinux className="text-yellow-500" />,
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

const NETWORKING_CONCEPT_ORDER = [
  "Networking Fundamentals",
  "IP Addressing & Network Configuration",
  "Networking Protocols",
  "Routing & Switching",
  "Network Security & Troubleshooting"
];

const TOOLS_SUBCATEGORY = "Tools & Technologies";

const CYBER_SUPPORT_ORDER = [
  "Cybersecurity",
  "Hardware & Troubleshooting",
  "Networking & Security",
  "Hardware & Networking"
];

const WEB_SUBCATEGORY_ORDER = [
  "Web Development",
  "Programming Languages",
  "Tools"
];

const staticFallbackSkills = [
  // Networking Fundamentals
  { name: "Computer Networking Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaNetworkWired" },
  { name: "Network Types (LAN, WAN, MAN, PAN)", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaSitemap" },
  { name: "Network Topologies", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaProjectDiagram" },
  { name: "OSI Model (7 Layers)", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaLayerGroup" },
  { name: "TCP/IP Model", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaLayerGroup" },
  { name: "Network Devices and Their Functions", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaServer" },
  { name: "Network Communication Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaExchangeAlt" },

  // IP Addressing & Network Configuration
  { name: "IPv4 Addressing", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaGlobe" },
  { name: "IP Address Classes", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaGlobe" },
  { name: "Public and Private IP Addresses", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaNetworkWired" },
  { name: "Subnet Masks", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaServer" },
  { name: "Subnetting Fundamentals", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaSitemap" },
  { name: "MAC Addressing", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaMicrochip" },
  { name: "Default Gateway", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaNetworkWired" },
  { name: "Basic Network Configuration", mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaTools" },

  // Networking Protocols
  { name: "TCP and UDP", mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaExchangeAlt" },
  { name: "ARP", mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaNetworkWired" },
  { name: "ICMP", mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaTerminal" },
  { name: "DNS", mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaGlobe" },
  { name: "DHCP", mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaServer" },
  { name: "HTTP and HTTPS", mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaLock" },
  { name: "FTP", mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaExchangeAlt" },
  { name: "SSH", mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaTerminal" },
  { name: "Common Network Ports and Protocols", mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaNetworkWired" },

  // Routing & Switching
  { name: "Routing Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaSitemap" },
  { name: "Switching Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaServer" },
  { name: "VLAN Configuration Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaNetworkWired" },
  { name: "VLAN Trunking", mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaExchangeAlt" },
  { name: "Inter-VLAN Routing Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaProjectDiagram" },
  { name: "Basic Router and Switch Configuration", mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaTools" },

  // Network Security & Troubleshooting
  { name: "ACL Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaLock" },
  { name: "Firewall Fundamentals", mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaShieldAlt" },
  { name: "NAT", mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaExchangeAlt" },
  { name: "LAN Troubleshooting", mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaTools" },
  { name: "Network Connectivity Troubleshooting", mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaNetworkWired" },
  { name: "Basic Network Diagnostics", mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaTerminal" },
  { name: "Network Troubleshooting Methodology", mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaTools" },

  // Tools & Technologies
  { name: "Cisco Packet Tracer", mainCategory: "Networking & Cybersecurity", category: "Tools & Technologies", icon: "SiCisco" },
  { name: "Windows Command Prompt", mainCategory: "Networking & Cybersecurity", category: "Tools & Technologies", icon: "FaWindows" },
  { name: "Linux Commands", mainCategory: "Networking & Cybersecurity", category: "Tools & Technologies", icon: "FaLinux" },

  // Cybersecurity & Hardware Support
  { name: "Cyber Security (Basics)", mainCategory: "Networking & Cybersecurity", category: "Cybersecurity", icon: "FaShieldAlt" },
  { name: "Cyber Threat Intelligence", mainCategory: "Networking & Cybersecurity", category: "Cybersecurity", icon: "FaShieldAlt" },
  { name: "Network Behavior Analysis", mainCategory: "Networking & Cybersecurity", category: "Cybersecurity", icon: "FaNetworkWired" },
  { name: "Cyber Attack Detection Concepts", mainCategory: "Networking & Cybersecurity", category: "Cybersecurity", icon: "FaLock" },
  { name: "Hardware Assembly", mainCategory: "Networking & Cybersecurity", category: "Hardware & Troubleshooting", icon: "FaMicrochip" },
  { name: "Troubleshooting", mainCategory: "Networking & Cybersecurity", category: "Hardware & Troubleshooting", icon: "FaTools" },

  // Web Development & Programming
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
    cat.includes("troubleshoot") ||
    cat.includes("routing") ||
    cat.includes("ip address") ||
    cat === "tools & technologies"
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

  const uniqueSubcategories = Array.from(
    new Set(filteredSkills.map((s) => s.category || "General"))
  );

  const renderCategoryCards = (categories, compact = false) => (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
      {categories.map((cat) => {
        const catSkills = filteredSkills.filter(
          (s) => (s.category || "General") === cat
        );
        if (catSkills.length === 0) return null;
        return (
          <SkillCard key={cat} title={cat} compact={compact}>
            {catSkills.map((skill, idx) => (
              <Skill
                key={skill._id || `${cat}-${skill.name}-${idx}`}
                icon={renderSkillIcon(skill)}
                name={skill.name}
                compact={compact}
              />
            ))}
          </SkillCard>
        );
      })}
    </div>
  );

  // Split Networking & Cybersecurity cleanly into Networking Concepts, Tools & Technologies, and Cybersecurity & Hardware Support
  const networkingConceptCats = NETWORKING_CONCEPT_ORDER.filter((c) =>
    uniqueSubcategories.includes(c)
  );
  const hasToolsCat = uniqueSubcategories.includes(TOOLS_SUBCATEGORY);
  const cyberSupportCats = [
    ...CYBER_SUPPORT_ORDER.filter((c) => uniqueSubcategories.includes(c)),
    ...uniqueSubcategories.filter(
      (c) =>
        !NETWORKING_CONCEPT_ORDER.includes(c) &&
        c !== TOOLS_SUBCATEGORY &&
        !CYBER_SUPPORT_ORDER.includes(c)
    )
  ];

  // Preserve exact Web Development & Programming order
  const webOrderedCats = [
    ...WEB_SUBCATEGORY_ORDER.filter((c) => uniqueSubcategories.includes(c)),
    ...uniqueSubcategories.filter((c) => !WEB_SUBCATEGORY_ORDER.includes(c))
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

        {/* Skills Content */}
        {uniqueSubcategories.length === 0 ? (
          <div className="border border-gray-700 dark:border-gray-300 rounded-2xl p-8 text-center bg-gray-800 dark:bg-gray-100 text-gray-400 dark:text-gray-600 text-sm">
            No skills added in {activeCategory} yet.
          </div>
        ) : activeCategory === "Networking & Cybersecurity" ? (
          <div
            className={`space-y-10 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* A. Networking Concepts */}
            {networkingConceptCats.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-yellow-400 dark:text-blue-600 mb-4">
                  Networking Concepts
                </h4>
                {renderCategoryCards(networkingConceptCats, true)}
              </div>
            )}

            {/* B. Tools & Technologies (presented separately from networking concepts) */}
            {hasToolsCat && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-yellow-400 dark:text-blue-600 mb-4">
                  Networking Tools & Technologies
                </h4>
                {renderCategoryCards([TOOLS_SUBCATEGORY], false)}
              </div>
            )}

            {/* C. Cybersecurity & Technical Support */}
            {cyberSupportCats.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-yellow-400 dark:text-blue-600 mb-4">
                  Cybersecurity & Technical Support
                </h4>
                {renderCategoryCards(cyberSupportCats, false)}
              </div>
            )}
          </div>
        ) : (
          <div
            className={`grid gap-8 grid-cols-1 md:grid-cols-2 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {webOrderedCats.map((cat) => {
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

const SkillCard = ({ title, children, compact = false }) => (
  <div className="border border-gray-700 dark:border-gray-300 rounded-2xl p-6 transition hover:border-yellow-400/60 dark:hover:border-blue-500/60 bg-gray-800 dark:bg-gray-100">
    <h4 className="text-lg sm:text-xl font-semibold text-white dark:text-gray-900 mb-4">{title}</h4>
    <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2 gap-2.5" : "sm:grid-cols-2 gap-4"}`}>
      {children}
    </div>
  </div>
);

const Skill = ({ icon, name, compact = false }) => (
  <div className={`flex items-center gap-3 ${compact ? "p-1.5" : "p-2"} rounded-md hover:bg-gray-700/40 dark:hover:bg-gray-200 transition`}>
    <span className={`${compact ? "text-lg" : "text-2xl"} flex-shrink-0`}>{icon}</span>
    <p className={`text-white dark:text-gray-900 font-medium ${compact ? "text-xs sm:text-sm leading-snug" : "text-sm sm:text-base"}`}>
      {name}
    </p>
  </div>
);

export default Skills;
