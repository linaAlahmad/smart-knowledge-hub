import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import React, { useState } from 'react';
import CategoryList from './components/CategoryList';
import KnowledgeList from './components/KnowledgeList';


function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);


  return (
    
    <Router>
      <div style={{ padding: '20px' }}>
      <h1>📚 Knowledge Hub</h1>
      <CategoryList onSelectCategory={setSelectedCategory} />
      <KnowledgeList categoryId={selectedCategory} />
    </div>

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;