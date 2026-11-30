import mongoose from "mongoose";
import Project from "../models/project.js";
import { persistUploadedAsset, deleteStoredAsset, parseStringList } from "../utils/fileHelper.js";

const DEFAULT_PROJECT_CATEGORIES = [
  "Web Development",
  "Networking & Cybersecurity",
  "Programming & Coding"
];

// Get All Projects (with optional category filter)
export const getProjects = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All Projects") {
      filter.category = req.query.category;
    }
    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    return res.status(200).json(projects);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Dynamic Project Categories from DB
export const getProjectCategories = async (req, res) => {
  try {
    const distinctCategories = await Project.distinct("category");
    const cleaned = distinctCategories.map((c) => String(c || "").trim()).filter(Boolean);
    const ordered = [
      ...DEFAULT_PROJECT_CATEGORIES.filter((c) => cleaned.includes(c)),
      ...cleaned.filter((c) => !DEFAULT_PROJECT_CATEGORIES.includes(c))
    ];
    return res.status(200).json({
      categories: ordered.length > 0 ? ordered : DEFAULT_PROJECT_CATEGORIES,
      availableOptions: Array.from(new Set([...DEFAULT_PROJECT_CATEGORIES, ...cleaned]))
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create New Project
export const createProject = async (req, res) => {
  try {
    const { title, description, category, github, techStack, liveLink, order } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Project preview image is required" });
    }

    await persistUploadedAsset(req.file);
    const image = `/uploads/images/${req.file.filename}`;
    const parsedTechStack = parseStringList(techStack, /,/);
    const resolvedCategory = String(category || "Web Development").trim();

    let projectOrder = Number(order);
    if (order === undefined || order === "" || isNaN(projectOrder)) {
      const lastProject = await Project.findOne().sort({ order: -1 });
      projectOrder = lastProject ? lastProject.order + 1 : 0;
    }

    const newProject = new Project({
      title: String(title).trim(),
      description: String(description).trim(),
      image,
      category: resolvedCategory,
      github: github ? String(github).trim() : "",
      techStack: parsedTechStack,
      liveLink: liveLink ? String(liveLink).trim() : "",
      order: projectOrder
    });

    await newProject.save();
    return res.status(201).json({ message: "Project created successfully", project: newProject });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Project
export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid project ID format" });
    }

    const { title, description, category, github, techStack, liveLink, order } = req.body;

    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (title !== undefined && String(title).trim()) project.title = String(title).trim();
    if (description !== undefined && String(description).trim()) project.description = String(description).trim();
    if (category !== undefined && String(category).trim()) project.category = String(category).trim();
    if (github !== undefined) project.github = String(github).trim();
    if (liveLink !== undefined) project.liveLink = String(liveLink).trim();

    if (order !== undefined && order !== "") {
      const parsedOrder = Number(order);
      if (!isNaN(parsedOrder)) {
        project.order = parsedOrder;
      }
    }

    if (techStack !== undefined) {
      project.techStack = parseStringList(techStack, /,/);
    }

    if (req.file) {
      await deleteStoredAsset(project.image);
      await persistUploadedAsset(req.file);
      project.image = `/uploads/images/${req.file.filename}`;
    }

    await project.save();
    return res.status(200).json({ message: "Project updated successfully", project });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Project
export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid project ID format" });
    }

    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    await deleteStoredAsset(project.image);
    await Project.findByIdAndDelete(id);
    return res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Reorder Projects
export const reorderProjects = async (req, res) => {
  try {
    const { order } = req.body;
    if (!Array.isArray(order)) {
      return res.status(400).json({ message: "Order must be an array of project IDs" });
    }

    const promises = order.map((id, index) =>
      Project.findByIdAndUpdate(id, { order: index }, { new: true })
    );
    await Promise.all(promises);

    return res.status(200).json({ message: "Projects reordered successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
