-- Run this script in MySQL Workbench (File -> Open SQL Script -> Execute)
-- It creates the `krima_portfolio` database, tables, and initial resume data.

CREATE DATABASE IF NOT EXISTS krima_portfolio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE krima_portfolio;

CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  sort_order INT DEFAULT 0
);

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
);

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
);

CREATE TABLE IF NOT EXISTS education (
  id INT AUTO_INCREMENT PRIMARY KEY,
  degree VARCHAR(150) NOT NULL,
  institution VARCHAR(180) NOT NULL,
  badge VARCHAR(80) NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial data only if tables are empty
INSERT INTO skills (name, category, sort_order)
SELECT * FROM (
  SELECT 'Python (OOP, File Handling, Modules)', 'Programming & Django', 1 UNION ALL
  SELECT 'Django (Models, Views, Templates, Forms)', 'Programming & Django', 2 UNION ALL
  SELECT 'Django Auth, Admin Panel & ORM', 'Programming & Django', 3 UNION ALL
  SELECT 'HTML5', 'Web Technologies', 4 UNION ALL
  SELECT 'CSS3', 'Web Technologies', 5 UNION ALL
  SELECT 'JavaScript', 'Web Technologies', 6 UNION ALL
  SELECT 'REST APIs', 'Web Technologies', 7 UNION ALL
  SELECT 'PostgreSQL (pgAdmin 4)', 'Databases', 8 UNION ALL
  SELECT 'MySQL (MySQL Workbench)', 'Databases', 9 UNION ALL
  SELECT 'MongoDB', 'Databases', 10 UNION ALL
  SELECT 'SQL Queries & Joins', 'Databases', 11 UNION ALL
  SELECT 'ER Diagrams & Normalization', 'Databases', 12 UNION ALL
  SELECT 'ChatGPT, Gemini & Claude', 'AI Tools & Workflow', 13 UNION ALL
  SELECT 'Replit & Antigravity', 'AI Tools & Workflow', 14 UNION ALL
  SELECT 'Prompt Engineering', 'AI Tools & Workflow', 15 UNION ALL
  SELECT 'AI-Assisted Coding & Debugging', 'AI Tools & Workflow', 16 UNION ALL
  SELECT 'Git, GitHub & VS Code', 'AI Tools & Workflow', 17
) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM skills LIMIT 1);

INSERT INTO projects (title, tag, category, bullets, technologies, repo_url, live_url, status)
SELECT * FROM (
  SELECT
    'Tail Clothing Store',
    'Django Web Application',
    'django',
    JSON_ARRAY(
      'Built an e-commerce style clothing store using Django with product listing and user authentication.',
      'Implemented CRUD operations and managed data through the Django admin panel and ORM.',
      'Designed the database schema and connected it through Django models.'
    ),
    JSON_ARRAY('Python', 'Django', 'HTML', 'CSS'),
    'https://github.com/krishvpatel1308-glitch',
    '',
    'Completed'
  UNION ALL
  SELECT
    'Resume Scanning System',
    'Python & AI',
    'ai',
    JSON_ARRAY(
      'Developed a tool that scans resumes and extracts key details such as skills and qualifications.',
      'Applied AI techniques to analyze resume content and automate candidate screening.'
    ),
    JSON_ARRAY('Python', 'AI'),
    'https://github.com/krishvpatel1308-glitch',
    '',
    'Completed'
  UNION ALL
  SELECT
    'Face Recognition System',
    'Python & AI',
    'ai',
    JSON_ARRAY(
      'Built a face recognition application in Python that detects and identifies faces.',
      'Applied AI and image-processing libraries to train and test recognition accuracy.'
    ),
    JSON_ARRAY('Python', 'AI', 'Image Processing'),
    'https://github.com/krishvpatel1308-glitch',
    '',
    'Completed'
  UNION ALL
  SELECT
    'Personal Portfolio Website',
    'Full Stack',
    'web',
    JSON_ARRAY(
      'Developed a full stack portfolio website showcasing technical projects and skills.',
      'Integrated Express REST API endpoints and a MySQL database to manage projects and contact inquiries.'
    ),
    JSON_ARRAY('React', 'Express', 'MySQL', 'CSS'),
    'https://github.com/krishvpatel1308-glitch',
    '',
    'Completed'
  UNION ALL
  SELECT
    'Zomato Clone',
    'Frontend Project',
    'web',
    JSON_ARRAY(
      'Created a responsive food-ordering interface inspired by Zomato.',
      'Added interactive UI features using JavaScript and styled the layout with CSS.'
    ),
    JSON_ARRAY('HTML', 'CSS', 'JavaScript'),
    'https://github.com/krishvpatel1308-glitch',
    '',
    'Completed'
) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM projects LIMIT 1);

INSERT INTO certifications (title, issuer, tag, description, items, cert_image, credential_url, featured)
SELECT * FROM (
  SELECT
    'Python Internship Completion',
    'Sparks To Ideas',
    'Internship · June – July 2025',
    'Successfully completed the Python Internship Program at Sparks To Ideas (June 3, 2025 – July 3, 2025), building practical foundations in Python programming and application logic.',
    JSON_ARRAY(),
    'python-cert',
    '',
    1
  UNION ALL
  SELECT
    'Artificial Intelligence & AI Agents',
    'IBM SkillsBuild',
    'AI Certifications',
    '',
    JSON_ARRAY(
      'Getting Started with Artificial Intelligence — IBM SkillsBuild (Jul 2025)',
      'The Rise of Multi-Agent Systems — IBM SkillsBuild',
      'Unleashing the Power of AI Agents — IBM SkillsBuild'
    ),
    'ibm-cert',
    'https://www.linkedin.com/in/krima-patel-288794451',
    0
  UNION ALL
  SELECT
    'Employability, Workshops & Seminars',
    'Shreyarth University & Imarticus',
    'Achievement & Workshops',
    '',
    JSON_ARRAY(
      'Third Highest Score, National Employability Test — Imarticus Learning',
      'Full Stack Development and Gen AI Workshop',
      'Seminar: Model Internals and Agentic Development — Shreyarth University',
      'Seminar: AI and Industry 4.0 Tools for Innovators & Entrepreneurs — Shreyarth University',
      'Seminar: MongoDB — Shreyarth University'
    ),
    '',
    '',
    0
) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM certifications LIMIT 1);

INSERT INTO education (degree, institution, badge, sort_order)
SELECT * FROM (
  SELECT 'BSc Information Technology', 'Shreyarth University, Ahmedabad, Gujarat', 'Pursuing', 1 UNION ALL
  SELECT 'Higher Secondary (12th)', 'Shardaba School', '2024 · 80%', 2 UNION ALL
  SELECT 'Secondary (10th)', 'Shardaba School', '2022 · 71%', 3
) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM education LIMIT 1);
