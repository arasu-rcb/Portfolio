import mongoose from "mongoose";
import Experience from "../models/experience.js";
import { persistUploadedAsset, deleteStoredAsset, parseStringList } from "../utils/fileHelper.js";

const VALID_EXPERIENCE_TYPES = ["Work", "Internship"];
const VALID_CATEGORIES = [
  "Networking & Cybersecurity",
  "Web Development & Programming"
];

// Get All Experiences (with optional experienceType & category filters)
export const getExperiences = async (req, res) => {
  try {
    const filter = {};
    if (req.query.experienceType) {
      filter.experienceType = req.query.experienceType;
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }
    const experiences = await Experience.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(experiences);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create Experience
export const createExperience = async (req, res) => {
  try {
    const {
      company,
      role,
      duration,
      location,
      employmentType,
      description,
      type,
      experienceType,
      category,
      responsibilities,
      technologies,
      achievements
    } = req.body;

    if (!company || !role) {
      return res.status(400).json({ message: "Company/Organization and designation are required" });
    }

    const resolvedExperienceType = experienceType || "Internship";
    if (!VALID_EXPERIENCE_TYPES.includes(resolvedExperienceType)) {
      return res.status(400).json({ message: "Experience type must be Work or Internship" });
    }

    let resolvedCategory = category ? String(category).trim() : "";
    if (resolvedExperienceType === "Internship") {
      if (!resolvedCategory) resolvedCategory = "Web Development & Programming";
      if (!VALID_CATEGORIES.includes(resolvedCategory)) {
        return res.status(400).json({ message: "Invalid internship technical category" });
      }
    } else if (resolvedCategory && !VALID_CATEGORIES.includes(resolvedCategory)) {
      return res.status(400).json({ message: "Invalid technical category" });
    }

    let certificateUrl = "";
    if (req.file) {
      await persistUploadedAsset(req.file);
      certificateUrl = `/uploads/resume/${req.file.filename}`;
    }

    const newExperience = new Experience({
      company: String(company).trim(),
      role: String(role).trim(),
      duration: duration ? String(duration).trim() : "",
      location: location ? String(location).trim() : "",
      employmentType: employmentType ? String(employmentType).trim() : "",
      description: description ? String(description).trim() : "",
      type: type || "On-Site",
      experienceType: resolvedExperienceType,
      category: resolvedCategory,
      responsibilities: parseStringList(responsibilities, /\n/),
      technologies: parseStringList(technologies, /,/),
      achievements: achievements ? String(achievements).trim() : "",
      certificateUrl
    });

    await newExperience.save();
    return res.status(201).json({ message: "Experience created successfully", experience: newExperience });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Experience
export const updateExperience = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid experience ID format" });
    }

    const {
      company,
      role,
      duration,
      location,
      employmentType,
      description,
      type,
      experienceType,
      category,
      responsibilities,
      technologies,
      achievements
    } = req.body;

    const experience = await Experience.findById(id);
    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }

    if (company !== undefined && String(company).trim()) experience.company = String(company).trim();
    if (role !== undefined && String(role).trim()) experience.role = String(role).trim();
    if (duration !== undefined) experience.duration = String(duration).trim();
    if (location !== undefined) experience.location = String(location).trim();
    if (employmentType !== undefined) experience.employmentType = String(employmentType).trim();
    if (description !== undefined) experience.description = String(description).trim();
    if (type !== undefined && String(type).trim()) experience.type = String(type).trim();

    if (experienceType !== undefined) {
      if (!VALID_EXPERIENCE_TYPES.includes(experienceType)) {
        return res.status(400).json({ message: "Experience type must be Work or Internship" });
      }
      experience.experienceType = experienceType;
    }

    if (category !== undefined) {
      const cleanedCategory = String(category).trim();
      if (cleanedCategory && !VALID_CATEGORIES.includes(cleanedCategory)) {
        return res.status(400).json({ message: "Invalid experience technical category" });
      }
      experience.category = cleanedCategory;
    }

    if (responsibilities !== undefined) {
      experience.responsibilities = parseStringList(responsibilities, /\n/);
    }
    if (technologies !== undefined) {
      experience.technologies = parseStringList(technologies, /,/);
    }
    if (achievements !== undefined) {
      experience.achievements = String(achievements).trim();
    }

    if (req.file) {
      await deleteStoredAsset(experience.certificateUrl);
      await persistUploadedAsset(req.file);
      experience.certificateUrl = `/uploads/resume/${req.file.filename}`;
    }

    await experience.save();
    return res.status(200).json({ message: "Experience updated successfully", experience });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Experience
export const deleteExperience = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid experience ID format" });
    }

    const experience = await Experience.findById(id);
    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }

    await deleteStoredAsset(experience.certificateUrl);
    await Experience.findByIdAndDelete(id);
    return res.status(200).json({ message: "Experience deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
