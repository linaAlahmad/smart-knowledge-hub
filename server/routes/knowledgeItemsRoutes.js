const express = require('express');
const router = express.Router();
const {
  getAllKnowledgeItems,
  getKnowledgeItemById,
  createKnowledgeItem,
  updateKnowledgeItem,
  deleteKnowledgeItem
  getItemsByCategory // ← أضفناها
} = require('../controllers/knowledgeItemsController');




// Routes
router.get('/', getAllKnowledgeItems);
router.get('/:id', getKnowledgeItemById);
router.post('/', createKnowledgeItem);
router.put('/:id', updateKnowledgeItem);
router.delete('/:id', deleteKnowledgeItem);
router.get('/category/:categoryId', getItemsByCategory);


module.exports = router;