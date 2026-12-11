require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { pool, initDatabase } = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

function safeJson(val, fallback = []) {
  if (Array.isArray(val)) return val;
  if (typeof val === "string") {
    try {
      return JSON.parse(val);
    } catch (_) {
      return fallback;
    }
  }
  return fallback;
}

function normalizeProject(row) {
  return {
    ...row,
    bullets: safeJson(row.bullets, []),
    technologies: safeJson(row.technologies, []),
  };
}

function normalizeCertification(row) {
  return {
    ...row,
    items: safeJson(row.items, []),
    featured: Boolean(row.featured),
  };
}

// Health check + DB ping
app.get("/", (_req, res) => {
  res.json({
    service: "Krima Patel Portfolio API",
    database: "MySQL",
    endpoints: [
      "/api/health",
      "/api/portfolio",
      "/api/skills",
      "/api/projects",
      "/api/certifications",
      "/api/education",
      "/api/contact",
    ],
  });
});

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({
      status: "ok",
      database: "connected",
      dbName: process.env.DB_NAME || "krima_portfolio",
    });
  } catch (err) {
    res.status(503).json({
      status: "degraded",
      database: "disconnected",
      error: err.message,
    });
  }
});

// Combined portfolio payload
app.get("/api/portfolio", async (_req, res) => {
  try {
    const [skills] = await pool.query(
      "SELECT id, name, category, sort_order FROM skills ORDER BY sort_order ASC, id ASC"
    );
    const [projectRows] = await pool.query(
      "SELECT id, title, tag, category, bullets, technologies, repo_url, live_url, status, created_at FROM projects ORDER BY id ASC"
    );
    const [certRows] = await pool.query(
      "SELECT id, title, issuer, tag, description, items, cert_image, credential_url, featured FROM certifications ORDER BY id ASC"
    );
    const [education] = await pool.query(
      "SELECT id, degree, institution, badge, sort_order FROM education ORDER BY sort_order ASC, id ASC"
    );

    res.json({
      skills,
      projects: projectRows.map(normalizeProject),
      certifications: certRows.map(normalizeCertification),
      education,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to load portfolio data", details: err.message });
  }
});

// GET /api/skills
app.get("/api/skills", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, category, sort_order FROM skills ORDER BY sort_order ASC, id ASC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch skills", details: err.message });
  }
});

// Projects CRUD
app.get("/api/projects", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, tag, category, bullets, technologies, repo_url, live_url, status, created_at FROM projects ORDER BY id ASC"
    );
    res.json(rows.map(normalizeProject));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch projects", details: err.message });
  }
});

app.post("/api/projects", async (req, res) => {
  const {
    title,
    tag = "Full Stack",
    category = "web",
    description,
    bullets,
    technologies = [],
    repo_url = "https://github.com/krishvpatel1308-glitch",
    live_url = "",
    status = "Planned",
  } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Project title is required" });
  }

  const bulletList = Array.isArray(bullets)
    ? bullets.filter(Boolean)
    : description
    ? [description.trim()]
    : ["Project tracked via Portfolio MySQL API."];

  const techList = Array.isArray(technologies)
    ? technologies.filter(Boolean)
    : typeof technologies === "string"
    ? technologies
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const validStatuses = ["Planned", "In progress", "Completed"];
  const safeStatus = validStatuses.includes(status) ? status : "Planned";
  const validCats = ["django", "ai", "web"];
  const safeCat = validCats.includes(category) ? category : "web";

  try {
    const [result] = await pool.query(
      "INSERT INTO projects (title, tag, category, bullets, technologies, repo_url, live_url, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        title.trim(),
        tag.trim(),
        safeCat,
        JSON.stringify(bulletList),
        JSON.stringify(techList),
        repo_url.trim(),
        live_url.trim(),
        safeStatus,
      ]
    );
    const [created] = await pool.query(
      "SELECT id, title, tag, category, bullets, technologies, repo_url, live_url, status, created_at FROM projects WHERE id = ?",
      [result.insertId]
    );
    res.status(201).json(normalizeProject(created[0]));
  } catch (err) {
    res.status(500).json({ error: "Failed to create project", details: err.message });
  }
});

app.patch("/api/projects/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const validStatuses = ["Planned", "In progress", "Completed"];

  if (!id || !validStatuses.includes(status)) {
    return res.status(400).json({ error: "Valid project id and status are required" });
  }

  try {
    const [result] = await pool.query("UPDATE projects SET status = ? WHERE id = ?", [status, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Project not found" });
    }
    const [updated] = await pool.query(
      "SELECT id, title, tag, category, bullets, technologies, repo_url, live_url, status, created_at FROM projects WHERE id = ?",
      [id]
    );
    res.json(normalizeProject(updated[0]));
  } catch (err) {
    res.status(500).json({ error: "Failed to update project", details: err.message });
  }
});

app.delete("/api/projects/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Valid project id is required" });
  }

  try {
    const [result] = await pool.query("DELETE FROM projects WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json({ deleted: true, id });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete project", details: err.message });
  }
});

// Certifications & Education
app.get("/api/certifications", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, issuer, tag, description, items, cert_image, credential_url, featured FROM certifications ORDER BY id ASC"
    );
    res.json(rows.map(normalizeCertification));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch certifications", details: err.message });
  }
});

app.get("/api/education", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, degree, institution, badge, sort_order FROM education ORDER BY sort_order ASC, id ASC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch education", details: err.message });
  }
});

// Contact messages
app.get("/api/contact", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, message, created_at FROM messages ORDER BY created_at DESC LIMIT 25"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages", details: err.message });
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "name, email, and message are all required" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
      [name.trim(), email.trim(), message.trim()]
    );
    res.status(201).json({
      success: true,
      id: result.insertId,
      message: "Message saved to MySQL database successfully",
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to save message", details: err.message });
  }
});

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Portfolio backend running on http://localhost:${PORT}`);
  });
});
