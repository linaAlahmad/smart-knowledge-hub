const express = require('express');
const router = express.Router();
const {
  addItemToCategory,
  getCategoriesForItem,
  removeItemFromCategory
} = require('../controllers/itemCategoriesController');

// ربط عنصر بتصنيف
router.post('/', addItemToCategory);

// جلب التصنيفات لعنصر
router.get('/:itemId', getCategoriesForItem);

// حذف الربط
router.delete('/', removeItemFromCategory);

module.exports = router;