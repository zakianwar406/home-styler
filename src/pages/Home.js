import React from 'react';
import data from '../data/data.json';

export default function Home(){
  const {designs} = data;
  return (
    <main className="container">
      <section className="hero">
        <h2>Inspire your home</h2>
        <p>Curated interior designs & cost estimations.</p>
      </section>

      <section>
        <h3>Trending Designs</h3>
        <div className="grid">
          {designs.map(d=> (
            <article key={d.id} className="card">
              <img src={d.image} alt={d.title} />
              <div className="card-body">
                <h4>{d.title}</h4>
                <p>{d.category} • {d.style}</p>
                <p className="price">${d.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h3>Quick Cost Estimations</h3>
        <table className="est-table">
          <thead><tr><th>Category</th><th>Low</th><th>Average</th><th>High</th></tr></thead>
          <tbody>
            <tr><td>Living Room</td><td>$800</td><td>$1,400</td><td>$3,500</td></tr>
            <tr><td>Kitchen</td><td>$1,200</td><td>$2,500</td><td>$7,000</td></tr>
            <tr><td>Bedroom</td><td>$600</td><td>$1,200</td><td>$3,000</td></tr>
          </tbody>
        </table>
      </section>

    </main>
  )
}