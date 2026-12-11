require("dotenv").config();
const mysql = require("mysql2/promise");

const DB_HOST = process.env.DB_HOST || "localhost";
const DB_PORT = Number(process.env.DB_PORT || 3306);
const DB_USER = process.env.DB_USER || "root";
const DB_PASSWORD = process.env.DB_PASSWORD || "";
const DB_NAME = process.env.DB_NAME || "krima_portfolio";

const pool = mysql.createPool({
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const SEED_SKILLS = [
  ["Python (OOP, File Handling, Modules)", "Programming & Django", 1],
  ["Django (Models, Views, Templates, Forms)", "Programming & Django", 2],
  ["Django Auth, Admin Panel & ORM", "Programming & Django", 3],
  ["HTML5", "Web Technologies", 4],
  ["CSS3", "Web Technologies", 5],
  ["JavaScript", "Web Technologies", 6],
  ["REST APIs", "Web Technologies", 7],
  ["PostgreSQL (pgAdmin 4)", "Databases", 8],
  ["MySQL (MySQL Workbench)", "Databases", 9],
  ["MongoDB", "Databases", 10],
  ["SQL Queries & Joins", "Databases", 11],
  ["ER Diagrams & Normalization", "Databases", 12],
  ["ChatGPT, Gemini & Claude", "AI Tools & Workflow", 13],
  ["Replit & Antigravity", "AI Tools & Workflow", 14],
  ["Prompt Engineering", "AI Tools & Workflow", 15],
  ["AI-Assisted Coding & Debugging", "AI Tools & Workflow", 16],
  ["Git, GitHub & VS Code", "AI Tools & Workflow", 17],
];

const SEED_PROJECTS = [
  {
    title: "Tail Clothing Store",
    tag: "Django Web Application",
    category: "django",
    bullets: [
      "Built an e-commerce style clothing store using Django with product listing and user authentication.",
      "Implemented CRUD operations and managed data through the Django admin panel and ORM.",
      "Designed the database schema and connected it cleanly through Django models.",
    ],
    technologies: ["Python", "Django", "HTML", "CSS"],
    repo_url: "https://github.com/krishvpatel1308-glitch",
    live_url: "",
    status: "Completed",
  },
  {
    title: "Resume Scanning System",
    tag: "Python & AI",
    category: "ai",
    bullets: [
      "Developed a tool that scans resumes and extracts key details such as skills and qualifications.",
      "Applied AI techniques to analyze resume content and automate candidate screening.",
    ],
    technologies: ["Python", "AI"],
    repo_url: "https://github.com/krishvpatel1308-glitch",
    live_url: "",
    status: "Completed",
  },
  {
    title: "Face Recognition System",
    tag: "Python & AI",
    category: "ai",
    bullets: [
      "Built a face recognition application in Python that detects and identifies faces.",
      "Applied AI and image-processing libraries to train and test recognition accuracy.",
    ],
    technologies: ["Python", "AI", "Image Processing"],
    repo_url: "https://github.com/krishvpatel1308-glitch",
    live_url: "",
    status: "Completed",
  },
  {
    title: "Personal Portfolio Website",
    tag: "Full Stack",
    category: "web",
    bullets: [
      "Developed a full stack portfolio website showcasing technical projects and skills.",
      "Integrated Express REST API endpoints and a MySQL database to manage projects and contact inquiries.",
    ],
    technologies: ["React", "Express", "MySQL", "CSS"],
    repo_url: "https://github.com/krishvpatel1308-glitch",
    live_url: "",
    status: "Completed",
  },
  {
    title: "Zomato Clone",
    tag: "Frontend Project",
    category: "web",
    bullets: [
      "Created a responsive food-ordering interface inspired by Zomato.",
      "Added interactive UI features using JavaScript and styled the layout with CSS.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    repo_url: "https://github.com/krishvpatel1308-glitch",
    live_url: "",
    status: "Completed",
  },
];

const SEED_CERTIFICATIONS = [
  {
    title: "Python Internship Completion",
    issuer: "Sparks To Ideas",
    tag: "Internship · June – July 2025",
    description:
      "Successfully completed the Python Internship Program at Sparks To Ideas (June 3, 2025 – July 3, 2025), building practical foundations in Python programming and application logic.",
    items: [],
    cert_image: "python-cert",
    credential_url: "",
    featured: 1,
  },
  {
    title: "Artificial Intelligence & AI Agents",
    issuer: "IBM SkillsBuild",
    tag: "AI Certifications",
    description: "",
    items: [
      "Getting Started with Artificial Intelligence — IBM SkillsBuild (Jul 2025)",
      "The Rise of Multi-Agent Systems — IBM SkillsBuild",
      "Unleashing the Power of AI Agents — IBM SkillsBuild",
    ],
    cert_image: "ibm-cert",
    credential_url: "https://www.linkedin.com/in/krima-patel-288794451",
    featured: 0,
  },
  {
    title: "Employability, Workshops & Seminars",
    issuer: "Shreyarth University & Imarticus",
    tag: "Achievement & Workshops",
    description: "",
    items: [
      "Third Highest Score, National Employability Test — Imarticus Learning",
      "Full Stack Development and Gen AI Workshop",
      "Seminar: Model Internals and Agentic Development — Shreyarth University",
      "Seminar: AI and Industry 4.0 Tools for Innovators & Entrepreneurs — Shreyarth University",
      "Seminar: MongoDB — Shreyarth University",
    ],
    cert_image: "",
    credential_url: "",
    featured: 0,
  },
];

const SEED_EDUCATION = [
  ["BSc Information Technology", "Shreyarth University, Ahmedabad, Gujarat", "Pursuing", 1],
  ["Higher Secondary (12th)", "Shardaba School", "2024 · 80%", 2],
  ["Secondary (10th)", "Shardaba School", "2022 · 71%", 3],
];

async function initDatabase() {
  let bootstrapConn;
  try {
    bootstrapConn = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASSWORD,
    });

    await bootstrapConn.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await bootstrapConn.end();

    await pool.query(`
      CREATE TABLE IF NOT EXISTS skills (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        category VARCHAR(80) NOT NULL,
        sort_order INT DEFAULT 0
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        tag VARCHAR(80) NOT NULL,
        category VARCHAR(40) NOT NULL DEFAULT 'web',
        bullets JSON NOT NULL,
        technologies JSON NOT NULL,
        repo_url VARCHAR(255) DEFAULT 'https://github.com/krishvpatel1308-glitch',
        live_url VARCHAR(255) DEFAULT '',
        status ENUM('Planned', 'In progress', 'Completed') NOT NULL DEFAULT 'Completed',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS certifications (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(180) NOT NULL,
        issuer VARCHAR(140) NOT NULL,
        tag VARCHAR(80) NOT NULL,
        description TEXT,
        items JSON,
        cert_image VARCHAR(255) DEFAULT '',
        credential_url VARCHAR(255) DEFAULT '',
        featured TINYINT(1) DEFAULT 0
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS education (
        id INT AUTO_INCREMENT PRIMARY KEY,
        degree VARCHAR(150) NOT NULL,
        institution VARCHAR(180) NOT NULL,
        badge VARCHAR(80) NOT NULL,
        sort_order INT DEFAULT 0
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        email VARCHAR(160) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const [[{ count: skillCount }]] = await pool.query("SELECT COUNT(*) AS count FROM skills");
    if (skillCount === 0) {
      await pool.query("INSERT INTO skills (name, category, sort_order) VALUES ?", [SEED_SKILLS]);
    }

    const [[{ count: projectCount }]] = await pool.query("SELECT COUNT(*) AS count FROM projects");
    if (projectCount === 0) {
      for (const p of SEED_PROJECTS) {
        await pool.query(
          "INSERT INTO projects (title, tag, category, bullets, technologies, repo_url, live_url, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
          [
            p.title,
            p.tag,
            p.category,
            JSON.stringify(p.bullets),
            JSON.stringify(p.technologies),
            p.repo_url,
            p.live_url,
            p.status,
          ]
        );
      }
    }

    const [[{ count: certCount }]] = await pool.query("SELECT COUNT(*) AS count FROM certifications");
    if (certCount === 0) {
      for (const c of SEED_CERTIFICATIONS) {
        await pool.query(
          "INSERT INTO certifications (title, issuer, tag, description, items, cert_image, credential_url, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
          [
            c.title,
            c.issuer,
            c.tag,
            c.description,
            JSON.stringify(c.items),
            c.cert_image,
            c.credential_url,
            c.featured,
          ]
        );
      }
    }

    const [[{ count: eduCount }]] = await pool.query("SELECT COUNT(*) AS count FROM education");
    if (eduCount === 0) {
      await pool.query("INSERT INTO education (degree, institution, badge, sort_order) VALUES ?", [
        SEED_EDUCATION,
      ]);
    }

    console.log(`Connected to MySQL (${DB_NAME}) and verified tables.`);
    return true;
  } catch (err) {
    if (bootstrapConn) {
      try {
        await bootstrapConn.end();
      } catch (_) {}
    }
    console.error("MySQL initialization error:", err.message);
    return false;
  }
}

module.exports = { pool, initDatabase };
