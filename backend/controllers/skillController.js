import mongoose from "mongoose";
import Skill from "../models/skill.js";
import { persistUploadedAsset, deleteStoredAsset } from "../utils/fileHelper.js";

const VALID_MAIN_CATEGORIES = [
  "Networking & Cybersecurity",
  "Web Development & Programming"
];

const inferMainCategory = (category = "") => {
  const c = String(category).toLowerCase();
  if (
    c.includes("network") ||
    c.includes("cyber") ||
    c.includes("security") ||
    c.includes("hardware") ||
    c.includes("support") ||
    c.includes("troubleshoot")
  ) {
    return "Networking & Cybersecurity";
  }
  return "Web Development & Programming";
};

// Get All Skills (optionally filtered by mainCategory)
export const getSkills = async (req, res) => {
  try {
    const filter = {};
    if (req.query.mainCategory) {
      filter.mainCategory = req.query.mainCategory;
    }
    const skills = await Skill.find(filter).sort({ createdAt: 1 });
    return res.status(200).json(skills);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create New Skill
export const createSkill = async (req, res) => {
  try {
    const { name, percentage, category, mainCategory, icon } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ message: "Skill name is required" });
    }

    const subCategory = String(category || "Web Development").trim();
    const resolvedMainCategory = mainCategory || inferMainCategory(subCategory);

    if (!VALID_MAIN_CATEGORIES.includes(resolvedMainCategory)) {
      return res.status(400).json({ message: "Invalid main category" });
    }

    const parsedPercentage =
      percentage !== undefined && percentage !== "" ? Number(percentage) : 80;
    if (isNaN(parsedPercentage) || parsedPercentage < 0 || parsedPercentage > 100) {
      return res.status(400).json({ message: "Percentage must be between 0 and 100" });
    }

    let resolvedIcon = icon || "FaTools";
    if (req.file) {
      await persistUploadedAsset(req.file);
      resolvedIcon = `/uploads/images/${req.file.filename}`;
    }

    const newSkill = new Skill({
      name: String(name).trim(),
      percentage: parsedPercentage,
      mainCategory: resolvedMainCategory,
      category: subCategory,
      icon: resolvedIcon
    });

    await newSkill.save();
    return res.status(201).json({ message: "Skill added successfully", skill: newSkill });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Skill
export const updateSkill = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid skill ID format" });
    }

    const { name, percentage, category, mainCategory, icon } = req.body;
    const skill = await Skill.findById(id);
    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    if (name !== undefined && String(name).trim()) {
      skill.name = String(name).trim();
    }
    if (percentage !== undefined && percentage !== "") {
      const parsedPercentage = Number(percentage);
      if (isNaN(parsedPercentage) || parsedPercentage < 0 || parsedPercentage > 100) {
        return res.status(400).json({ message: "Percentage must be between 0 and 100" });
      }
      skill.percentage = parsedPercentage;
    }
    if (category !== undefined && String(category).trim()) {
      skill.category = String(category).trim();
    }
    if (mainCategory !== undefined) {
      if (!VALID_MAIN_CATEGORIES.includes(mainCategory)) {
        return res.status(400).json({ message: "Invalid main category" });
      }
      skill.mainCategory = mainCategory;
    }

    if (req.file) {
      await deleteStoredAsset(skill.icon);
      await persistUploadedAsset(req.file);
      skill.icon = `/uploads/images/${req.file.filename}`;
    } else if (icon !== undefined && String(icon).trim()) {
      if (skill.icon && skill.icon.startsWith("/uploads/") && icon !== skill.icon) {
        await deleteStoredAsset(skill.icon);
      }
      skill.icon = String(icon).trim();
    }

    await skill.save();
    return res.status(200).json({ message: "Skill updated successfully", skill });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Skill
export const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid skill ID format" });
    }

    const skill = await Skill.findById(id);
    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    await deleteStoredAsset(skill.icon);
    await Skill.findByIdAndDelete(id);
    return res.status(200).json({ message: "Skill deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
