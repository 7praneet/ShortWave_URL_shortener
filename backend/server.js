import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { config } from "dotenv";
import urlRoutes from "./routes/UrlRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

config(); // Load .env
const app = express();
const PORT = process.env.PORT || 5000;
app.use("/api", urlRoutes);

/* ---------- CORS (Express v5 safe) ---------- */
const ALLOWED_ORIGINS = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  // add your prod origin e.g. "https://yourdomain.com"
]);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true); // curl/Postman/same-origin
    if (ALLOWED_ORIGINS.has(origin)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  credentials: false,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
// ❌ Do NOT use app.options("*", ...) on Express v5

/* ---------- Body parsing ---------- */
app.use(express.json());

/* ---------- MongoDB ---------- */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err.message));

/* ---------- Health ---------- */
app.get("/", (_req, res) => res.status(200).send("API OK"));
app.get("/test", (_req, res) => res.status(200).send("Test route working!"));

/* ---------- API Routes ---------- */
app.use("/", urlRoutes);

/* ---------- Serve React build in production ---------- */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (process.env.NODE_ENV === "production") {
  const clientPath = path.resolve(__dirname, "../client-dist");
  app.use(express.static(clientPath));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(clientPath, "index.html"));
  });
}

/* ---------- Start ---------- */
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
