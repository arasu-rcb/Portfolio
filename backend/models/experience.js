import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    duration: {
      type: String,
      default: "",
      trim: true
    },
    location: {
      type: String,
      default: "",
      trim: true
    },
    employmentType: {
      type: String,
      default: "",
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      required: true,
      default: "On-Site" // Work mode: On-Site, Remote, Hybrid
    },
    experienceType: {
      type: String,
      required: true,
      enum: ["Work", "Internship"],
      default: "Internship"
    },
    category: {
      type: String,
      enum: ["", "Networking & Cybersecurity", "Web Development & Programming"],
      default: ""
    },
    responsibilities: {
      type: [String],
      default: []
    },
    technologies: {
      type: [String],
      default: []
    },
    achievements: {
      type: String,
      default: ""
    },
    certificateUrl: {
      type: String,
      default: "" // Path to the uploaded PDF certificate if any
    }
  },
  { timestamps: true }
);

export default mongoose.model("Experience", experienceSchema);
