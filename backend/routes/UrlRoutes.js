import express from "express";
import Url from "../models/Url.js";
import { customAlphabet } from "nanoid";

const router = express.Router();
const nanoid = customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 7);

// Normalize URLs (ensure http/https prefix)
const normalizeUrl = (url) => {
  if (!url) return "";
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
};

// POST /shorten → create or return existing short URL
router.post("/shorten", async (req, res) => {
  try {
    const { longUrl, customCode } = req.body;
    if (!longUrl) return res.status(400).json({ error: "longUrl is required" });

    const normalizedUrl = normalizeUrl(longUrl);
    const baseUrl = `${req.protocol}://${req.get("host")}`;

    // Reuse existing short URL
    const existing = await Url.findOne({ longUrl: normalizedUrl });
    if (existing)
      return res.json({
        message: "Already shortened",
        shortUrl: `${baseUrl}/${existing.shortCode}`,
      });

    // Custom code
    let code = customCode ? customCode.trim() : nanoid();
    if (!/^[a-zA-Z0-9-_]+$/.test(code))
      return res.status(400).json({ error: "Invalid custom alias." });

    // Prevent duplicate shortCode
    const taken = await Url.findOne({ shortCode: code });
    if (taken) return res.status(400).json({ error: "Alias already taken" });

    // Save new record
    const newUrl = new Url({ longUrl: normalizedUrl, shortCode: code });
    await newUrl.save();

    return res.json({ shortUrl: `${baseUrl}/${code}` });
  } catch (err) {
    console.error("Error in /shorten:", err.message);
    return res.status(500).json({ error: "Server error" });
  }
});

// GET /:code → redirect to original long URL
router.get("/:code", async (req, res) => {
  try {
    const { code } = req.params;
    const url = await Url.findOne({ shortCode: code });

    if (!url) return res.status(404).json({ error: "URL not found" });

    // update click count asynchronously
    Url.updateOne({ _id: url._id }, { $inc: { clicks: 1 } }).catch(() => {});

    return res.redirect(url.longUrl);
  } catch (err) {
    console.error("Redirect error:", err.message);
    return res.status(500).json({ error: "Server error" });
  }
});

export default router;
