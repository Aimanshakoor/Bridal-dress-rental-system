import React from 'react';
import {Link} from 'react-router-dom';
import a0 from '../assets/a0.jpg'; import a1 from '../assets/a1.jpg'; import a2 from '../assets/a2.jpg'; import a3 from '../assets/a3.jpg';
const featured=[['Zarnigar Lehenga','12,000',a1,'/dress-details'],['Mehrunisa Maxi','17,000',a2,'/dress-details-mehrunisa-maxi'],['Basanti Gharara','22,000',a3,'/dress-details-basanti-gharara']];
export default function PageHome(){return <main className="nb-page">
 <div style={{background:'#A8843A',color:'#fff',textAlign:'center',padding:'8px 12px',fontSize:13}}>Bridal dress rental across Pakistan · Prices in PKR</div>
 <header className="nb-header"><Link className="nb-brand" to="/home">Noor Bridal</Link><nav className="nb-nav"><Link to="/home">Home</Link><Link to="/collection">Collection</Link><Link to="/wishlist">Wishlist</Link><Link to="/dashboard">My account</Link><Link to="/log-in">Log in</Link><Link to="/sign-up">Sign up</Link></nav></header>
 <section className="nb-hero"><div className="nb-hero-copy"><h1>Wear the jora. Return the worry.</h1><p>Barat, walima and mehndi dresses for your big day.</p><div className="nb-hero-actions"><Link className="nb-button" to="/collection">Browse dresses</Link><Link className="nb-button secondary" to="/sign-up">Create account</Link></div></div><div className="nb-hero-image" style={{backgroundImage:`url(${a0})`}}/></section>
 <section className="nb-section"><h2>Trending this wedding season</h2><div className="nb-grid">{featured.map(([name,price,img,to])=><article className="nb-card" key={name}><img src={img} alt={name}/><h2>{name}</h2><p>Rs {price} per rental</p><Link to={to}>View details</Link></article>)}</div></section>
 <footer className="nb-footer">Noor Bridal&nbsp; | &nbsp;Rental policy&nbsp; | &nbsp;Contact&nbsp; | &nbsp;FAQs</footer>
 </main>}
