import React from 'react';
import {Link} from 'react-router-dom';
import a2 from '../assets/a2.jpg';
import a4 from '../assets/a4.jpg';
export default function PageAdminDashboard(){return <main className="nb-page">
 <header className="nb-header"><Link className="nb-brand" to="/home">Noor Bridal</Link><nav className="nb-nav"><Link to="/inventory">Inventory</Link><Link to="/returns">Returns</Link><Link to="/reports">Reports</Link><Link to="/admin-login">Log out</Link></nav></header>
 <section className="nb-dashboard"><h1 className="nb-title">Admin dashboard</h1>
  <div className="nb-stat-grid"><div className="nb-stat">Total dresses<strong>15</strong></div><div className="nb-stat">Bookings<strong>11</strong></div><div className="nb-stat">Pending<strong>4</strong></div><div className="nb-stat">Revenue (sample)<strong>Rs 215k</strong></div></div>
  <nav className="nb-admin-links"><Link to="/inventory">Manage inventory</Link><Link to="/returns">Manage returns</Link><Link to="/reports">View reports</Link></nav>
  <h2 className="nb-title" style={{fontSize:32}}>Featured dresses</h2><div className="nb-grid"><article className="nb-card"><img src={a2} alt="Zarnigar Lehenga"/><h2>Zarnigar Lehenga</h2><p>Rs 12,000 per rental</p><Link to="/dress-details">View details</Link></article><article className="nb-card"><img src={a4} alt="Mehrunisa Maxi"/><h2>Mehrunisa Maxi</h2><p>Rs 17,000 per rental</p><Link to="/dress-details-mehrunisa-maxi">View details</Link></article></div>
 </section></main>}
