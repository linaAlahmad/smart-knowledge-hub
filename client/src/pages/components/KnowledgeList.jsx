import React, { useEffect, useState } from 'react';

export default function KnowledgeList({ categoryId }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let url = 'http://localhost:3000/api/knowledge-items';
    if (categoryId) {
      url =` http://localhost:3000/api/knowledge-items/category/${categoryId}`;
    }
    fetch(url)
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error(err));
  }, [categoryId]);

  return (
    <div>
      {items.length === 0 && <p>No items found.</p>}
      {items.map(item => (
        <div key={item.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}