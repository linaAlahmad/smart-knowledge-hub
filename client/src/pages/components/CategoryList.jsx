import React, { useEffect, useState } from 'react';

export default function CategoryList({ onSelectCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/categories') // Endpoint التصنيفات
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ marginBottom: '20px' }}>
      <button onClick={() => onSelectCategory(null)}>All</button>
      {categories.map(cat => (
        <button key={cat.id} onClick={() => onSelectCategory(cat.id)}>
          {cat.name}
        </button>
      ))}
    </div>
  );
}