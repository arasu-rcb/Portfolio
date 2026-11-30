import Skill from "../models/skill.js";

export const seedSkills = async () => {
  try {
    const skillsCount = await Skill.countDocuments();
    if (skillsCount === 0) {
      const defaultSkills = [
        // Networking & Cybersecurity
        { name: "Network Protocols", percentage: 85, mainCategory: "Networking & Cybersecurity", category: "Networking & Security", icon: "FaNetworkWired" },
        { name: "Routing & Switching", percentage: 80, mainCategory: "Networking & Cybersecurity", category: "Networking & Security", icon: "FaServer" },
        { name: "Cyber Security (Basics)", percentage: 85, mainCategory: "Networking & Cybersecurity", category: "Networking & Security", icon: "FaShieldAlt" },
        { name: "Hardware Assembly", percentage: 75, mainCategory: "Networking & Cybersecurity", category: "Hardware & Troubleshooting", icon: "FaMicrochip" },
        { name: "Troubleshooting", percentage: 90, mainCategory: "Networking & Cybersecurity", category: "Hardware & Troubleshooting", icon: "FaTools" },
        // Web Development & Programming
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
