import React, {useState} from 'react';
import data from '../data/data.json';
import ProductCard from '../components/ProductCard';
import Wishlist from '../components/Wishlist';

export default function Products(){
  const [products] = useState(data.products);
  const [filter,setFilter] = useState('All');
  const [wishlist,setWishlist] = useState([]);

  function handleAdd(p){
    if(!wishlist.find(x=>x.id===p.id)) setWishlist(prev=>[...prev,p]);
  }
  function handleRemove(id){ setWishlist(prev=>prev.filter(x=>x.id!==id)); }

  const filtered = products.filter(p=> filter==='All' || p.category===filter);

  return (
    <main className="container">
      <h2>Products</h2>
      <div className="controls">
        <label>Category: <select value={filter} onChange={e=>setFilter(e.target.value)}>
          <option>All</option>
          <option>Furniture</option>
          <option>Lighting</option>
        </select></label>
      </div>

      <div className="grid">
        {filtered.map(p=> <ProductCard key={p.id} p={p} onAdd={handleAdd} />)}
      </div>

      <Wishlist items={wishlist} onRemove={handleRemove} />
    </main>
  )
}