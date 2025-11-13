const pool = require('../db');

// 🟢 إحضار كل عناصر المعرفة
const getAllKnowledgeItems = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM knowledge_items ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};



// 🟢 إحضار عنصر واحد
const getKnowledgeItemById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM knowledge_items WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// 🟢 إضافة عنصر جديد
const createKnowledgeItem = async (req, res) => {
  const { title, description, content, tags, fileUrl, authorId } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO knowledge_items (title, description, content, tags, file_url, author_id)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [title, description, content, tags, fileUrl, authorId]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// 🟢 تعديل عنصر
const updateKnowledgeItem = async (req, res) => {
  const { id } = req.params;
  const { title, description, content, tags, fileUrl } = req.body;
  try {
    const result = await pool.query(
      `UPDATE knowledge_items 
       SET title = $1, description = $2, content = $3, tags = $4, file_url = $5
       WHERE id = $6 RETURNING *`,
      [title, description, content, tags, fileUrl, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// 🟢 حذف عنصر
const deleteKnowledgeItem = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM knowledge_items WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// 🟢 جلب العناصر حسب التصنيف
const getItemsByCategory = async (req, res) => {
  const { categoryId } = req.params;
  try {
    const result = await pool.query(
      `SELECT ki.* 
       FROM knowledge_items ki
       JOIN item_categories ic ON ki.id = ic.item_id
       WHERE ic.category_id = $1
       ORDER BY ki.created_at DESC`,
      [categoryId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  getAllKnowledgeItems,
  getKnowledgeItemById,
  createKnowledgeItem,
  updateKnowledgeItem,
  deleteKnowledgeItem,
  getItemsByCategory // ← أضفناها هنا
};