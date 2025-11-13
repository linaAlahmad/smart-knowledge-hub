import express from "express";
import { pool } from "../db.js"; // اتصال قاعدة البيانات
import authMiddleware from "../middleware/authMiddleware.js"; // للتحقق من JWT

const router = express.Router();

// إنشاء مشروع جديد
router.post("/", authMiddleware, async (req, res) => {
  const { name, shortSummary, fullDescription, tags } = req.body;

  if (!name || !shortSummary) {
    return res.status(400).json({ message: "Name and summary are required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO projects (name, shortSummary, fullDescription, tags, ownerId, createdAt) 
       VALUES ($1, $2, $3, $4, $5, NOW()) RETURNING *`,
      [name, shortSummary, fullDescription, tags || [], req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// عرض مشاريعي الخاصة
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM projects WHERE ownerId = $1",
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// تعديل مشروع
router.put("/:id", authMiddleware, async (req, res) => {
  const { name, shortSummary, fullDescription, tags } = req.body;

  try {
    const result = await pool.query(
      `UPDATE projects 
       SET name=$1, shortSummary=$2, fullDescription=$3, tags=$4 
       WHERE id=$5 AND ownerId=$6 RETURNING *`,
      [name, shortSummary, fullDescription, tags || [], req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Project not found or not yours" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// حذف مشروع
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM projects WHERE id=$1 AND ownerId=$2 RETURNING *",
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Project not found or not yours" });
    }

    res.json({ message: "Project deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;