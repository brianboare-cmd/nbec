import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { Pool } from "pg";

dotenv.config();

const app = express();

// Set body parser limits FIRST - before any other middleware
const BODY_LIMIT = "100mb";
app.use(express.json({ limit: BODY_LIMIT }));
app.use(express.urlencoded({ limit: BODY_LIMIT, extended: true }));

const port = process.env.PORT || 4000;
const adminUsername = process.env.ADMIN_USERNAME || "nbecompanyltd@gmail.com";
const adminPassword = process.env.ADMIN_PASSWORD || "HARDwork1@";

if (!process.env.DATABASE_URL) {
  console.error("Missing DATABASE_URL in environment.");
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

app.use(cors());

// Debug middleware AFTER body parsing
app.use((req, res, next) => {
  console.log('Request:', req.method, req.path, 'Content-Length:', req.headers['content-length']);
  next();
});

app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body || {};
  if (!adminUsername || !adminPassword) {
    return res.status(500).json({ message: "Admin credentials are not configured" });
  }
  if (username === adminUsername && password === adminPassword) {
    return res.json({ ok: true });
  }
  return res.status(401).json({ message: "Invalid credentials" });
});

const mapProjectRow = (row) => ({
  id: row.id,
  title: row.title,
  description: row.description,
  imageUrl: row.image_url,
  category: row.category,
  year: row.year,
  client: row.client,
  location: row.location,
  duration: row.duration,
  details: row.details,
  gallery: Array.isArray(row.gallery) ? row.gallery : [],
});

const mapPersonRow = (row) => ({
  id: row.id,
  name: row.name,
  role: row.role,
  bio: row.bio,
  imageUrl: row.image_url,
  email: row.email,
  phone: row.phone,
  qualifications: row.qualifications,
  experience: row.experience,
});

app.get("/api/health", async (_req, res) => {
  await pool.query("SELECT 1");
  res.json({ ok: true });
});

app.get("/api/projects", async (_req, res) => {
  const result = await pool.query("SELECT * FROM projects ORDER BY created_at DESC");
  res.json(result.rows.map(mapProjectRow));
});

app.post("/api/projects", async (req, res) => {
  const p = req.body;
  const id = p.id || Date.now().toString();
  const result = await pool.query(
    `INSERT INTO projects (
      id, title, description, image_url, category, year, client, location, duration, details, gallery, updated_at
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,NOW())
    RETURNING *`,
    [
      id,
      p.title || "",
      p.description || "",
      p.imageUrl || "",
      p.category || "",
      p.year || "",
      p.client || "",
      p.location || "",
      p.duration || "",
      p.details || "",
      JSON.stringify(p.gallery || []),
    ],
  );
  res.status(201).json(mapProjectRow(result.rows[0]));
});

app.put("/api/projects/:id", async (req, res) => {
  const p = req.body;
  const { id } = req.params;
  const result = await pool.query(
    `UPDATE projects
     SET title=$2, description=$3, image_url=$4, category=$5, year=$6, client=$7, location=$8, duration=$9, details=$10, gallery=$11, updated_at=NOW()
     WHERE id=$1
     RETURNING *`,
    [
      id,
      p.title || "",
      p.description || "",
      p.imageUrl || "",
      p.category || "",
      p.year || "",
      p.client || "",
      p.location || "",
      p.duration || "",
      p.details || "",
      JSON.stringify(p.gallery || []),
    ],
  );
  if (!result.rows[0]) {
    return res.status(404).json({ message: "Project not found" });
  }
  return res.json(mapProjectRow(result.rows[0]));
});

app.delete("/api/projects/:id", async (req, res) => {
  await pool.query("DELETE FROM projects WHERE id = $1", [req.params.id]);
  res.status(204).send();
});

app.get("/api/people/:type", async (req, res) => {
  const type = req.params.type;
  if (type !== "staff" && type !== "board") return res.status(400).json({ message: "Invalid type" });
  const result = await pool.query("SELECT * FROM people WHERE person_type = $1 ORDER BY created_at DESC", [type]);
  return res.json(result.rows.map(mapPersonRow));
});

app.post("/api/people/:type", async (req, res) => {
  const type = req.params.type;
  if (type !== "staff" && type !== "board") return res.status(400).json({ message: "Invalid type" });
  const p = req.body;
  const id = p.id || Date.now().toString();
  const result = await pool.query(
    `INSERT INTO people (
      id, person_type, name, role, bio, image_url, email, phone, qualifications, experience, updated_at
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,NOW())
    RETURNING *`,
    [id, type, p.name || "", p.role || "", p.bio || "", p.imageUrl || "", p.email || "", p.phone || "", p.qualifications || "", p.experience || ""],
  );
  return res.status(201).json(mapPersonRow(result.rows[0]));
});

app.put("/api/people/:type/:id", async (req, res) => {
  const type = req.params.type;
  if (type !== "staff" && type !== "board") return res.status(400).json({ message: "Invalid type" });
  const p = req.body;
  const result = await pool.query(
    `UPDATE people
     SET name=$3, role=$4, bio=$5, image_url=$6, email=$7, phone=$8, qualifications=$9, experience=$10, updated_at=NOW()
     WHERE id=$1 AND person_type=$2
     RETURNING *`,
    [req.params.id, type, p.name || "", p.role || "", p.bio || "", p.imageUrl || "", p.email || "", p.phone || "", p.qualifications || "", p.experience || ""],
  );
  if (!result.rows[0]) {
    return res.status(404).json({ message: "Person not found" });
  }
  return res.json(mapPersonRow(result.rows[0]));
});

app.delete("/api/people/:type/:id", async (req, res) => {
  const type = req.params.type;
  if (type !== "staff" && type !== "board") return res.status(400).json({ message: "Invalid type" });
  await pool.query("DELETE FROM people WHERE id = $1 AND person_type = $2", [req.params.id, type]);
  return res.status(204).send();
});

// ── Services ──────────────────────────────────────────────
const mapServiceRow = (row) => ({
  id: row.id,
  name: row.name,
  carouselImage: row.carousel_image,
  iconImage: row.icon_image,
  pageImages: Array.isArray(row.page_images) ? row.page_images : [],
});

app.get("/api/services", async (_req, res) => {
  const result = await pool.query("SELECT * FROM services ORDER BY name ASC");
  res.json(result.rows.map(mapServiceRow));
});

app.put("/api/services/:id", async (req, res) => {
  const { id } = req.params;
  const s = req.body;
  // Upsert
  const result = await pool.query(
    `INSERT INTO services (id, name, carousel_image, icon_image, page_images, updated_at)
     VALUES ($1, $2, $3, $4, $5, NOW())
     ON CONFLICT (id) DO UPDATE SET
       name = COALESCE(NULLIF($2,''), services.name),
       carousel_image = CASE WHEN $3 = '' THEN services.carousel_image ELSE $3 END,
       icon_image = CASE WHEN $4 = '' THEN services.icon_image ELSE $4 END,
       page_images = CASE WHEN $5::jsonb = '[]'::jsonb THEN services.page_images ELSE $5::jsonb END,
       updated_at = NOW()
     RETURNING *`,
    [id, s.name || "", s.carouselImage || "", s.iconImage || "", JSON.stringify(s.pageImages || [])],
  );
  res.json(mapServiceRow(result.rows[0]));
});

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});