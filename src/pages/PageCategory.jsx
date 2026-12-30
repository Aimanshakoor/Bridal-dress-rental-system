import React from 'react';
import {Link} from 'react-router-dom';

const categories = [
  ['All dresses','/collection'],['Barat','/barat'],['Walima','/walima'],
  ['Mehndi','/mehndi'],['Nikkah','/nikkah'],['Mayun','/mayun'],['Engagement','/engagement']
];

const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function PageCategory({category, dresses}) {
  return <main className="nb-page">
    <header className="nb-header">
      <Link className="nb-brand" to="/home">Noor Bridal</Link>
      <nav className="nb-nav"><Link to="/home">Home</Link><Link to="/collection">All dresses</Link><Link to="/log-in">Log in</Link></nav>
    </header>
    <section className="nb-content">
      <h1 className="nb-title">{category} dresses</h1>
      <nav className="nb-chips">{categories.map(([name,path])=><Link key={name} className={name===category?'active':''} to={path}>{name}</Link>)}</nav>
      <div className="nb-grid">{dresses.map(([name,price,img])=>{
        const slug = `${slugify(category)}-${slugify(name)}`;
        return <article className="nb-card" key={name}>
          <img src={img} alt={`${name} ${category} dress`}/>
          <h2>{name}</h2><p>Rs {price} per rental</p>
          <Link to={`/dress/${slug}`} state={{dress:{name,price,image:img,category,slug}}}>View details</Link>
        </article>;
      })}</div>
    </section>
    <footer className="nb-footer">Noor Bridal · Bridal dress rental across Pakistan</footer>
  </main>;
}
