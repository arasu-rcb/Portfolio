import Skill from "../models/skill.js";

export const NETWORKING_CYBER_SKILLS = [
  // 1. Networking Fundamentals
  { name: "Computer Networking Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaNetworkWired" },
  { name: "Network Types (LAN, WAN, MAN, PAN)", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaSitemap" },
  { name: "Network Topologies", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaProjectDiagram" },
  { name: "OSI Model (7 Layers)", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaLayerGroup" },
  { name: "TCP/IP Model", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaLayerGroup" },
  { name: "Network Devices and Their Functions", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaServer" },
  { name: "Network Communication Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Fundamentals", icon: "FaExchangeAlt" },

  // 2. IP Addressing & Network Configuration
  { name: "IPv4 Addressing", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaGlobe" },
  { name: "IP Address Classes", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaGlobe" },
  { name: "Public and Private IP Addresses", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaNetworkWired" },
  { name: "Subnet Masks", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaServer" },
  { name: "Subnetting Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaSitemap" },
  { name: "MAC Addressing", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaMicrochip" },
  { name: "Default Gateway", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaNetworkWired" },
  { name: "Basic Network Configuration", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "IP Addressing & Network Configuration", icon: "FaTools" },

  // 3. Networking Protocols
  { name: "TCP and UDP", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaExchangeAlt" },
  { name: "ARP", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaNetworkWired" },
  { name: "ICMP", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaTerminal" },
  { name: "DNS", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaGlobe" },
  { name: "DHCP", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaServer" },
  { name: "HTTP and HTTPS", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaLock" },
  { name: "FTP", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaExchangeAlt" },
  { name: "SSH", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaTerminal" },
  { name: "Common Network Ports and Protocols", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking Protocols", icon: "FaNetworkWired" },

  // 4. Routing & Switching
  { name: "Routing Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaSitemap" },
  { name: "Switching Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaServer" },
  { name: "VLAN Configuration Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaNetworkWired" },
  { name: "VLAN Trunking", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaExchangeAlt" },
  { name: "Inter-VLAN Routing Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaProjectDiagram" },
  { name: "Basic Router and Switch Configuration", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Routing & Switching", icon: "FaTools" },

  // 5. Network Security & Troubleshooting
  { name: "ACL Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaLock" },
  { name: "Firewall Fundamentals", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaShieldAlt" },
  { name: "NAT", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaExchangeAlt" },
  { name: "LAN Troubleshooting", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaTools" },
  { name: "Network Connectivity Troubleshooting", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaNetworkWired" },
  { name: "Basic Network Diagnostics", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaTerminal" },
  { name: "Network Troubleshooting Methodology", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Network Security & Troubleshooting", icon: "FaTools" },

  // B. Tools & Technologies
  { name: "Cisco Packet Tracer", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Tools & Technologies", icon: "SiCisco" },
  { name: "Windows Command Prompt", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Tools & Technologies", icon: "FaWindows" },
  { name: "Linux Commands", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Tools & Technologies", icon: "FaLinux" },

  // C. Cybersecurity (grounded in existing degree, Teachnook internship & ICS ANN project)
  { name: "Cyber Security (Basics)", percentage: 85, mainCategory: "Networking & Cybersecurity", category: "Cybersecurity", icon: "FaShieldAlt" },
  { name: "Cyber Threat Intelligence", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Cybersecurity", icon: "FaShieldAlt" },
  { name: "Network Behavior Analysis", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Cybersecurity", icon: "FaNetworkWired" },
  { name: "Cyber Attack Detection Concepts", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Cybersecurity", icon: "FaLock" },

  // D. Hardware & Troubleshooting (existing portfolio support skills)
  { name: "Hardware Assembly", percentage: 75, mainCategory: "Networking & Cybersecurity", category: "Hardware & Troubleshooting", icon: "FaMicrochip" },
  { name: "Troubleshooting", percentage: 90, mainCategory: "Networking & Cybersecurity", category: "Hardware & Troubleshooting", icon: "FaTools" }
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
