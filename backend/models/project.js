import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: "Web Development"
    },
    github: {
      type: String,
      default: ""
    },
    techStack: {
      type: [String],
      required: true
    },
    liveLink: {
      type: String,
      default: ""
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
