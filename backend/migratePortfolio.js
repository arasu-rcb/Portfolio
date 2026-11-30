import mongoose from "mongoose";
import dotenv from "dotenv";

import About from "./models/about.js";
import Skill from "./models/skill.js";
import Experience from "./models/experience.js";
import Project from "./models/project.js";
import { WORK_EXPERIENCE_ENTRY } from "./seed/experienceSeed.js";
import { NETWORKING_CYBER_SKILLS } from "./seed/skillSeed.js";

dotenv.config();

const UPDATED_ABOUT_DESCRIPTION =
  "I am a Computer Science and Engineering graduate specializing in Cyber Security from Bharath Institute of Higher Education and Research, with a strong foundation in Networking, IT Infrastructure, Cybersecurity, Hardware & Technical Support, and Full-Stack Web Development.\n\nThrough academic projects, internships, and continuous hands-on practice, I have worked with network protocols, routing and switching fundamentals, hardware assembly and troubleshooting, as well as software and web technologies including React.js, Node.js, Express.js, MongoDB, MySQL, Python, Java, and GitHub.\n\nI am committed to writing reliable, secure code and continuously expanding my technical capabilities across Networking, Cybersecurity, Technical Support, and Software Development roles.";

const classifyExperience = (exp) => {
  const role = (exp.role || "").toLowerCase();
  const desc = (exp.description || "").toLowerCase();
  const isNetworkCyber =
    role.includes("cyber") ||
    role.includes("security") ||
    role.includes("network") ||
    desc.includes("cyber") ||
    desc.includes("network");

  return {
    experienceType: exp.experienceType || "Internship",
    category: isNetworkCyber
      ? "Networking & Cybersecurity"
      : "Web Development & Programming"
  };
};

const classifyProject = (project) => {
  const title = (project.title || "").toLowerCase();
  const stack = (project.techStack || []).join(" ").toLowerCase();

  if (
    title.includes("cyber") ||
    title.includes("attack") ||
    title.includes("network") ||
    title.includes("security")
  ) {
    return "Networking & Cybersecurity";
  }

  if (
    stack.includes("react") ||
    stack.includes("html") ||
    stack.includes("php") ||
    stack.includes("node") ||
    stack.includes("express")
  ) {
    return "Web Development";
  }

  return "Programming & Coding";
};

const migrate = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in backend/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for non-destructive migration.");

    // 1. Update About description while preserving all other fields & assets
    const about = await About.findOne();
    if (about) {
      about.description = UPDATED_ABOUT_DESCRIPTION;
      await about.save();
      console.log("Updated About Me description.");
    }

    // 2. Migrate Networking & Cybersecurity skills without touching Web Development & Programming skills
    // Update the two old generic labels in-place to avoid duplicates with new subcategories
    await Skill.findOneAndUpdate(
      { name: "Network Protocols", mainCategory: "Networking & Cybersecurity" },
      {
        name: "Computer Networking Fundamentals",
        mainCategory: "Networking & Cybersecurity",
        category: "Networking Fundamentals",
        icon: "FaNetworkWired"
      }
    );
    await Skill.findOneAndUpdate(
      { name: "Routing & Switching", mainCategory: "Networking & Cybersecurity" },
      {
        name: "Routing Fundamentals",
        mainCategory: "Networking & Cybersecurity",
        category: "Routing & Switching",
        icon: "FaSitemap"
      }
    );
    await Skill.findOneAndUpdate(
      { name: "Cyber Security (Basics)" },
      {
        mainCategory: "Networking & Cybersecurity",
        category: "Cybersecurity",
        icon: "FaShieldAlt"
      }
    );

    let addedNetworkingCount = 0;
    for (const skillData of NETWORKING_CYBER_SKILLS) {
      const existing = await Skill.findOne({
        name: skillData.name,
        mainCategory: skillData.mainCategory
      });
      if (!existing) {
        await new Skill(skillData).save();
        addedNetworkingCount++;
      } else {
        existing.category = skillData.category;
        existing.icon = skillData.icon;
        await existing.save();
      }
    }
    const totalSkills = await Skill.countDocuments();
    console.log(`Skills migrated (${addedNetworkingCount} added, ${totalSkills} total; Web Development & Programming untouched).`);

    // 3. Migrate Experiences to experienceType + category and ensure real Work Experience entry exists
    const experiences = await Experience.find();
    for (const exp of experiences) {
      if (exp.experienceType === "Work") continue;
      const { experienceType, category } = classifyExperience(exp);
      exp.experienceType = experienceType;
      exp.category = category;
      await exp.save();
    }

    const workExists = await Experience.findOne({
      company: WORK_EXPERIENCE_ENTRY.company,
      role: WORK_EXPERIENCE_ENTRY.role,
      experienceType: "Work"
    });
    if (!workExists) {
      await new Experience(WORK_EXPERIENCE_ENTRY).save();
      console.log("Added Work Experience entry: Residential Desktop Service Engineer.");
    }
    console.log(`Migrated ${experiences.length} experience documents.`);

    // 4. Migrate Projects to category
    const projects = await Project.find();
    for (const project of projects) {
      if (!project.category || project.category === "Web Development") {
        project.category = classifyProject(project);
        await project.save();
      }
    }
    console.log(`Migrated ${projects.length} project documents.`);

    console.log("Non-destructive migration completed successfully.");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Migration error:", error.message);
    process.exit(1);
  }
};

migrate();
