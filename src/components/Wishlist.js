import React from 'react';
export default function Wishlist({items, onRemove}){
  return (
    <div className="wishlist">
      <h4>Wishlist</h4>
      {items.length===0 && <p>No items yet.</p>}
      <table>
        <thead><tr><th>Name</th><th>Price</th><th></th></tr></thead>
        <tbody>
          {items.map(it=> (
            <tr key={it.id}>
              <td>{it.name}</td>
              <td>${it.price}</td>
              <td><button onClick={()=>onRemove(it.id)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}