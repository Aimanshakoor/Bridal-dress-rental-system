
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function PageAdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(180deg, #fbf6ec 0%, #ebcbc6 100%)',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '560px',
        padding: '55px 40px',
        background: 'white',
        border: '1px solid #a8843a',
        borderRadius: '28px',
        boxShadow: '0 16px 40px rgba(77,13,20,0.18)',
        boxSizing: 'border-box',
        textAlign: 'center'
      }}>
        <h1 style={{
          color: '#6e1423',
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '40px',
          margin: '0 0 35px'
        }}>
          Noor Bridal
        </h1>

        <h2 style={{
          fontFamily: 'Cormorant Garamond, serif',
          color: '#2e2424'
        }}>
          Admin login
        </h2>

        <p style={{ color: '#7a6a66', marginBottom: '35px' }}>
          Your dream wedding look awaits
        </p>

        <input
          type="email"
          placeholder="Admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: '100%',
            height: '52px',
            padding: '0 16px',
            marginBottom: '14px',
            border: '1px solid #eadfcf',
            borderRadius: '8px',
            fontSize: '15px',
            boxSizing: 'border-box',
            background: 'white',
            color: '#2e2424',
            position: 'relative',
            zIndex: 2,
            pointerEvents: 'auto'
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            height: '52px',
            padding: '0 16px',
            marginBottom: '35px',
            border: '1px solid #eadfcf',
            borderRadius: '8px',
            fontSize: '15px',
            boxSizing: 'border-box',
            background: 'white',
            color: '#2e2424',
            position: 'relative',
            zIndex: 2,
            pointerEvents: 'auto'
          }}
        />

        <Link
          to="/admin-dashboard"
          style={{
            display: 'flex',
            height: '48px',
            justifyContent: 'center',
            alignItems: 'center',
            background: '#6e1423',
            color: 'white',
            borderRadius: '24px',
            textDecoration: 'none',
            marginBottom: '14px'
          }}
        >
          Log in
        </Link>

        <Link
          to="/home"
          style={{
            display: 'flex',
            height: '48px',
            justifyContent: 'center',
            alignItems: 'center',
            background: '#fbf6ec',
            color: '#6e1423',
            borderRadius: '24px',
            textDecoration: 'none'
          }}
        >
          Back to shop
        </Link>
      </div>
    </div>
  );
}
