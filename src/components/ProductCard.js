import React from 'react';

export default function ProductCard({p, onAdd}){
  return (
    <div className="card product-card">
      <img src={p.image} alt={p.name} />
      <div className="card-body">
        <h3>{p.name}</h3>
        <p className="muted">{p.category} • {p.subcategory}</p>
        <p className="price">${p.price}</p>
        <p>Rating: {p.rating}</p>
        <button onClick={()=>onAdd(p)}>Add to Wishlist</button>
      </div>
    </div>
  )
}