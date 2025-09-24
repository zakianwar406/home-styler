import React from 'react';
import data from '../data/data.json';

export default function Designers(){
  const {designers} = data;
  return (
    <main className="container">
      <h2>Professional Designers</h2>
      <div className="grid">
        {designers.map(d=> (
          <article key={d.id} className="card">
            <img src={d.image} alt={d.name} />
            <div className="card-body">
              <h4>{d.name}</h4>
              <p>{d.experience} • {d.rate}</p>
              <p>{d.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}