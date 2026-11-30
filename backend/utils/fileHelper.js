import fs from "fs";
import path from "path";
import Asset from "../models/asset.js";

/**
 * Persist an uploaded Multer file into the MongoDB Asset collection
 * so files survive ephemeral filesystems across restarts.
 */
export const persistUploadedAsset = async (file) => {
  if (!file || !file.path) return;
  try {
    const fileData = fs.readFileSync(file.path);
    await Asset.findOneAndUpdate(
      { filename: file.filename },
      {
        filename: file.filename,
        contentType: file.mimetype,
        data: fileData
      },
      { upsert: true }
    );
  } catch (err) {
    console.error("[Asset Persist Error]:", err.message);
  }
};

/**
 * Remove a previously uploaded asset from disk and MongoDB Asset collection.
 */
export const deleteStoredAsset = async (urlPath) => {
  if (!urlPath || !urlPath.startsWith("/uploads/")) return;
  try {
    const relativePath = urlPath.replace(/^\/+/, "");
    const fullPath = path.join(process.cwd(), relativePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
    const filename = urlPath.split("/").pop();
    if (filename) {
      await Asset.deleteOne({ filename });
    }
  } catch (err) {
    console.error("[Asset Delete Error]:", err.message);
  }
};

/**
 * Parse a stringified JSON array, comma/newline-separated string, or array into a trimmed string array.
 */
export const parseStringList = (value, splitPattern = /[,\n]/) => {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      // Fallback to delimiter splitting
    }
    return trimmed
      .split(splitPattern)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};
