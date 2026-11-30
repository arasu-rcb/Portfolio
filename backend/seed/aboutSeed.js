import About from "../models/about.js";

export const seedAbout = async () => {
  try {
    const aboutExists = await About.findOne();
    if (!aboutExists) {
      const defaultAbout = new About({
        name: "Arasu Murali",
        title: "Networking Engineer | Web Developer | CyberSecurity Enthusiast",
        description: "I am a Computer Science and Engineering graduate specializing in Cyber Security from Bharath Institute of Higher Education and Research, with a strong foundation in Networking, IT Infrastructure, Cybersecurity, Hardware & Technical Support, and Full-Stack Web Development.\n\nThrough academic projects, internships, and continuous hands-on practice, I have worked with network protocols, routing and switching fundamentals, hardware assembly and troubleshooting, as well as software and web technologies including React.js, Node.js, Express.js, MongoDB, MySQL, Python, Java, and GitHub.\n\nI am committed to writing reliable, secure code and continuously expanding my technical capabilities across Networking, Cybersecurity, Technical Support, and Software Development roles.",
        email: "arasumurali014@gmail.com",
        phone: "8608166921",
        location: "Chennai, India",
        github: "https://github.com/arasu-rcb",
        linkedin: "https://www.linkedin.com/in/arasu-murali/",
        profileImage: "/uploads/images/profile.png",
        resumeUrl: "/uploads/resume/resume.pdf"
      });
      await defaultAbout.save();
      console.log("About details seeded successfully.");
    } else {
      console.log("About details already exist.");
    }
  } catch (error) {
    console.error("Error seeding About:", error.message);
    throw error;
  }
};
