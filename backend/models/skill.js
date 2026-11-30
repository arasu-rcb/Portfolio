import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    percentage: {
      type: Number,
      default: 80,
      min: 0,
      max: 100
    },
    mainCategory: {
      type: String,
      required: true,
      enum: ["Networking & Cybersecurity", "Web Development & Programming"],
      default: "Web Development & Programming"
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: "Web Development"
    },
    icon: {
      type: String,
      required: false,
      default: "FaTools"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Skill", skillSchema);
