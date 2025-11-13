const pool = require('../db');

// 🟢 ربط عنصر بتصنيف
const addItemToCategory = async (req, res) => {
  const { itemId, categoryId } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO item_categories (item_id, category_id)
       VALUES ($1, $2) RETURNING *`,
      [itemId, categoryId]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// 🟢 جلب التصنيفات لعنصر معين
const getCategoriesForItem = async (req, res) => {
  const { itemId } = req.params;
  try {
    const result = await pool.query(
      `SELECT c.* FROM categories c
       JOIN item_categories ic ON c.id = ic.category_id
       WHERE ic.item_id = $1`,
      [itemId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// 🟢 حذف الربط بين عنصر وتصنيف
const removeItemFromCategory = async (req, res) => {
  const { itemId, categoryId } = req.body;
  try {
    const result = await pool.query(
      `DELETE FROM item_categories 
       WHERE item_id = $1 AND category_id = $2 RETURNING *`,
      [itemId, categoryId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Relation not found' });
    }
    res.json({ message: 'Relation deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  addItemToCategory,
  getCategoriesForItem,
  removeItemFromCategory
};