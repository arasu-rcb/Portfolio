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
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      required: true,
      default: "Remote" // Work mode: On-Site, Remote, Hybrid
    },
    experienceType: {
      type: String,
      required: true,
      enum: ["Work", "Internship"],
      default: "Internship"
    },
    category: {
      type: String,
      required: true,
      enum: ["Networking & Cybersecurity", "Web Development & Programming"],
      default: "Web Development & Programming"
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
