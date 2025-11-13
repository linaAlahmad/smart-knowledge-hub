import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const usersRoutes = require('./routes/users');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Enable JSON parsing for requests
app.use(express.json());

// Routes
app.use('/api/users', usersRoutes);

const knowledgeItemsRoutes = require('./routes/knowledgeItems');
app.use('/api/knowledge-items', knowledgeItemsRoutes);

const categoriesRoutes = require('./routes/categories');
app.use('/api/categories', categoriesRoutes);

const itemCategoriesRoutes = require('./routes/itemCategories');
app.use('/api/item-categories', itemCategoriesRoutes);

// Start the server
app.listen(PORT, () => {
 
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
