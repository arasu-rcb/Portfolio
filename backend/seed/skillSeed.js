import Skill from "../models/skill.js";

export const NETWORKING_CYBER_SKILLS = [
  // 1. Networking Fundamentals
  { name: "Computer Networking Basics", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaNetworkWired" },
  { name: "Network Types (LAN, WAN, MAN, PAN)", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaSitemap" },
  { name: "Network Topologies", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaProjectDiagram" },
  { name: "OSI Model (7 Layers)", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaLayerGroup" },
  { name: "Network Devices and Their Functions", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaServer" },
  { name: "Network Cables and Connectors", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaExchangeAlt" },

  // 2. IP Addressing & Network Configuration
  { name: "IPv4 Addressing Basics", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaGlobe" },
  { name: "IP Address and Subnet Mask Basics", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaServer" },
  { name: "Subnetting Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaSitemap" },
  { name: "MAC Addressing", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaMicrochip" },
  { name: "Basic Network Configuration", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaTools" },

  // 3. Networking Tools & Commands
  { name: "Cisco Packet Tracer", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Tools & Commands", icon: "SiCisco" },
  { name: "Windows Command Prompt", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Tools & Commands", icon: "FaWindows" },
  { name: "Linux Commands", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Tools & Commands", icon: "FaLinux" },
  { name: "Basic Network Commands (ipconfig, ping, tracert, nslookup)", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Tools & Commands", icon: "FaTerminal" },

  // 4. Cybersecurity Fundamentals
  { name: "Cybersecurity Basics", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Cybersecurity Fundamentals", icon: "FaShieldAlt" },
  { name: "Common Cyber Attacks", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Cybersecurity Fundamentals", icon: "FaLock" },
  { name: "Basic Attack Prevention Methods", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Cybersecurity Fundamentals", icon: "FaShieldAlt" },
  { name: "Network Security Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Cybersecurity Fundamentals", icon: "FaNetworkWired" },

  // 5. Hardware & Technical Support
  { name: "Computer Hardware Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaMicrochip" },
  { name: "Hardware Assembly", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaMicrochip" },
  { name: "Desktop and Peripheral Support", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaTools" },
  { name: "Printer and Scanner Troubleshooting", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaTools" },
  { name: "Basic Hardware Troubleshooting", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaTools" },
  { name: "Basic Internet Connectivity Troubleshooting", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Hardware & Technical Support", icon: "FaGlobe" }
];

export const seedSkills = async () => {
  try {
    const skillsCount = await Skill.countDocuments();
    if (skillsCount === 0) {
      const defaultSkills = [
        ...NETWORKING_CYBER_SKILLS,
        // Web Development & Programming (unchanged)
        { name: "HTML", percentage: 95, mainCategory: "Web Development & Programming", category: "Web Development", icon: "FaHtml5" },
        { name: "CSS", percentage: 90, mainCategory: "Web Development & Programming", category: "Web Development", icon: "FaCss3Alt" },
        { name: "React.js", percentage: 80, mainCategory: "Web Development & Programming", category: "Web Development", icon: "FaReact" },
        { name: "Tailwind CSS", percentage: 85, mainCategory: "Web Development & Programming", category: "Web Development", icon: "SiTailwindcss" },
        { name: "Node.js", percentage: 75, mainCategory: "Web Development & Programming", category: "Web Development", icon: "FaNodeJs" },
        { name: "MongoDB", percentage: 75, mainCategory: "Web Development & Programming", category: "Web Development", icon: "SiMongodb" },
        { name: "MySQL", percentage: 80, mainCategory: "Web Development & Programming", category: "Web Development", icon: "SiMysql" },
        { name: "Python", percentage: 80, mainCategory: "Web Development & Programming", category: "Programming Languages", icon: "FaPython" },
        { name: "Java", percentage: 75, mainCategory: "Web Development & Programming", category: "Programming Languages", icon: "FaJava" },
        { name: "GitHub", percentage: 85, mainCategory: "Web Development & Programming", category: "Tools", icon: "FaGithub" },
        { name: "Vercel", percentage: 80, mainCategory: "Web Development & Programming", category: "Tools", icon: "SiVercel" },
        { name: "Netlify", percentage: 80, mainCategory: "Web Development & Programming", category: "Tools", icon: "SiNetlify" }
      ];
      await Skill.insertMany(defaultSkills);
      console.log("Skills list seeded successfully.");
    } else {
      console.log("Skills database is already populated.");
    }
  } catch (error) {
    console.error("Error seeding Skills:", error.message);
    throw error;
  }
};
