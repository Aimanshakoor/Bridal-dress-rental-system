import React from 'react';
import {Link} from 'react-router-dom';
import a1 from '../assets/a1.jpg';
import a2 from '../assets/a2.jpg';
import a3 from '../assets/a3.jpg';
import a4 from '../assets/a4.jpg';

const dresses = [
  ['Zarnigar Lehenga', '12,000', a1, '/dress-details'],
  ['Mehrunisa Maxi', '17,000', a2, '/dress-details-mehrunisa-maxi'],
  ['Basanti Gharara', '22,000', a3, '/dress-details-basanti-gharara'],
  ['Noorjahan Peshwas', '27,000', a4, '/dress-details-noorjahan-peshwas'],
];
const chips = [['All dresses', '/collection'], ['Barat', '/barat'], ['Walima', '/walima'], ['Mehndi', '/mehndi'], ['Nikkah', '/nikkah']];
const head = {fontFamily: "'Cormorant Garamond', serif", color: '#6E1423'};
const nav = {color: '#FBF6EC', textDecoration: 'none'};

export default function PageCollection() {
  return (
    <div style={{minHeight: '100vh', background: '#FBF6EC'}}>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', background: '#6E1423', padding: '22px 48px'}}>
        <b style={{...head, color: '#FBF6EC', fontSize: 32, marginRight: 'auto'}}>Noor Bridal</b>
        <Link to="/home" style={nav}>Home</Link>
        <Link to="/dashboard" style={nav}>My account</Link>
        <Link to="/log-in" style={nav}>Log in</Link>
      </div>
      <div style={{padding: '20px 48px'}}>
        <h1 style={{...head, fontSize: 42}}>Bridal collection</h1>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 28}}>
          {chips.map(([name, to], i) => (
            <Link key={name} to={to} style={{padding: '10px 28px', borderRadius: 20, textDecoration: 'none', background: i ? 'white' : '#6E1423', color: i ? '#2E2424' : 'white'}}>{name}</Link>
          ))}
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 24}}>
          {dresses.map(([name, price, photo, to]) => (
            <div key={name} style={{background: 'white', borderRadius: 12, padding: 10}}>
              <img src={photo} alt={name} style={{width: '100%', height: 380, objectFit: 'cover', borderRadius: 12}} />
              <h2 style={{...head, color: '#2E2424', fontSize: 22}}>{name}</h2>
              <p style={{color: '#6E1423'}}>Rs {price} per rental</p>
              <Link to={to} style={{color: '#A8843A', textDecoration: 'none'}}>View details</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}