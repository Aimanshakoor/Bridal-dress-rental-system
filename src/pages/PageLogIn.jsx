import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';

export function AuthForm({signup}) {
  const go = useNavigate();
  const [message, setMessage] = useState('');
  const box = {padding: 12, borderRadius: 8, border: '1px solid #ccc', fontSize: 16};

  async function submit(e) {
    e.preventDefault();
    setMessage('Please wait...');
    try {
      const res = await fetch(import.meta.env.VITE_API_URL + '/api/' + (signup ? 'register' : 'login'), {
        method: 'POST',
        headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
        body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      });
      const data = await res.json();
      if (!res.ok) return setMessage(data.message);
      localStorage.setItem('token', data.token);
      go(data.user.role === 'admin' ? '/admin-dashboard' : '/dashboard');
    } catch {
      setMessage('Server is not running');
    }
  }

  return (
    <div style={{minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#FBF6EC'}}>
      <form onSubmit={submit} style={{display: 'grid', gap: 14, width: 340, padding: 32, background: 'white', borderRadius: 20, border: '1px solid #A8843A', textAlign: 'center'}}>
        <h1 style={{color: '#6E1423', margin: 0}}>Noor Bridal</h1>
        <b>{signup ? 'Create account' : 'Log in'}</b>
        {signup && <input name="name" placeholder="Full name" required style={box} />}
        <input name="email" type="email" placeholder="Email" required style={box} />
        <input name="password" type="password" placeholder="Password" minLength="6" required style={box} />
        <button style={{...box, background: '#6E1423', color: 'white', cursor: 'pointer'}}>{signup ? 'Sign up' : 'Log in'}</button>
        <div role="alert" style={{color: '#b00020'}}>{message}</div>
        <Link to={signup ? '/log-in' : '/sign-up'}>{signup ? 'I have an account' : 'Create account'}</Link>
      </form>
    </div>
  );
}

export default function PageLogIn() {
  return <AuthForm key="login" />;
}
