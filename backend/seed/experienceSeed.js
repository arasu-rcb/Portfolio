import Experience from "../models/experience.js";

export const seedExperience = async () => {
  try {
    const experienceCount = await Experience.countDocuments();
    if (experienceCount === 0) {
      const defaultExperience = [
        {
          company: "Teachnook",
          role: "Cyber Security",
          duration: "November 2022 – December 2022",
          description: "Gained foundational experience in cyber threat intelligence and network behaviors.",
          type: "Remote",
          experienceType: "Internship",
          category: "Networking & Cybersecurity",
          technologies: ["Cyber Security", "Network Analysis"],
          certificateUrl: "/uploads/resume/Teachnook.pdf"
        },
        {
          company: "VCodesz Innovated Ideas, Chennai",
          role: "Java Full Stack Development",
          duration: "April 2025 – June 2025",
          description: "Developed and built full-stack web platforms using Java core technologies.",
          type: "On-Site",
          experienceType: "Internship",
          category: "Web Development & Programming",
          technologies: ["Java", "Web Development", "SQL"],
          certificateUrl: "/uploads/resume/Vcodez.pdf"
        },
        {
          company: "CodeTech IT Solutions, Telangana",
          role: "MERN Stack Development",
          duration: "September 2025 – December 2025",
          description: "Constructed responsive layouts and secure database interfaces using the MERN stack.",
          type: "Remote",
          experienceType: "Internship",
          category: "Web Development & Programming",
          technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
          certificateUrl: "/uploads/resume/CodeTech.pdf"
        }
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
