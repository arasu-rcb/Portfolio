import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";
import connectDB from "./config/db.js";
import Asset from "./models/asset.js";

import contactRoutes from "./routes/contactRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import aboutRoutes from "./routes/aboutRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import experienceRoutes from "./routes/experienceRoutes.js";
import educationRoutes from "./routes/educationRoutes.js";

dotenv.config();
connectDB();

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://localhost:4173",
  "https://arasumurali.vercel.app",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("CORS policy: origin not allowed"));
  },
  credentials: true
}));
app.use(express.json());

// Serve assets from database as a fallback for ephemeral storage (e.g. on Render)
app.get("/uploads/:folder/:filename", async (req, res, next) => {
  try {
    const { folder, filename } = req.params;
    const localPath = path.join(process.cwd(), "uploads", folder, filename);

    // If file exists on local disk, serve it directly
    if (fs.existsSync(localPath)) {
      return res.sendFile(localPath);
    }

    // Try finding the file in MongoDB
    const asset = await Asset.findOne({ filename });
    if (asset) {
      // Ensure local folder exists
      const folderPath = path.dirname(localPath);
      if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
      }
      // Cache the file to local disk
      fs.writeFileSync(localPath, asset.data);

      // Serve the file
      res.setHeader("Content-Type", asset.contentType);
      return res.send(asset.data);
    }
  } catch (err) {
    console.error(`[Asset Server Error] Failed to serve ${req.params.filename}:`, err.message);
  }
  next();
});

// Serve static uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// API Routes
app.use("/api/contact", contactRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/experience", experienceRoutes);
app.use("/api/education", educationRoutes);

app.get("/", (req, res) => {
  res.send("Portfolio Backend is Running");
});

app.get("/health", async (req, res) => {
  try {
    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = parseInt(process.env.SMTP_PORT || "587", 10);
    const user = process.env.EMAIL_USER || process.env.SMTP_USER;
    const pass = process.env.EMAIL_PASS || process.env.SMTP_PASS;
    const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;

    if (!user || !pass) {
      return res.status(500).json({
        status: "error",
        message: "Missing SMTP credentials",
        smtp: { host, port, userConfigured: !!user, passConfigured: !!pass },
        adminEmail
      });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000
    });

    console.log("[Health] Verifying SMTP connection to", host, 'port', port);
    await transporter.verify();
    console.log("[Health] SMTP verification successful");
    
    return res.status(200).json({
      status: "ok",
      resendConfigured: !!process.env.RESEND_API_KEY,
      message: "SMTP connection successful",
      smtp: { host, port, secure: port === 465 },
      adminEmail
    });
  } catch (error) {
    console.error("[Health] SMTP verification failed:", error.message);
    console.error("[Health] Error code:", error.code);
    return res.status(200).json({
      status: "error",
      resendConfigured: !!process.env.RESEND_API_KEY,
      message: "SMTP verification failed",
      error: error.message,
      code: error.code
    });
  }
});

// Global error handler (handles Multer upload errors & unexpected exceptions cleanly as JSON)
app.use((err, req, res, next) => {
  console.error("[Server Error]:", err.message);
  if (err.name === "MulterError") {
    return res.status(400).json({ success: false, message: err.message });
  }
  return res.status(err.status || 400).json({
    success: false,
    message: err.message || "Unexpected server error"
  });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
