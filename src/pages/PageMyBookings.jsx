import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';

const API = import.meta.env.VITE_API_URL + '/api';

export default function PageMyBookings() {
  const [list, setList] = useState([]);
  const [message, setMessage] = useState('');
  const headers = {Accept: 'application/json', 'Content-Type': 'application/json', Authorization: 'Bearer ' + localStorage.getItem('token')};

  async function call(path, method = 'GET', body) {
    try {
      const res = await fetch(API + path, {method, headers, body});
      const data = await res.json();
      if (res.status === 401) return setMessage('Please log in first');
      if (method === 'GET') return setList(data);
      setMessage(data.message);
      call('/my-bookings');
    } catch {
      setMessage('Server is not running');
    }
  }
  useEffect(() => { call('/my-bookings'); }, []);

  function update(e, id) {
    e.preventDefault();
    call('/bookings/' + id, 'PUT', JSON.stringify(Object.fromEntries(new FormData(e.target))));
  }

  return (
    <div style={{minHeight: '100vh', background: '#FBF6EC', padding: 40}}>
      <h1 style={{color: '#6E1423'}}>My bookings</h1>
      <Link to="/dashboard">Dashboard</Link> | <Link to="/collection">Collection</Link>
      <h3 role="alert">{message}</h3>
      {list.length === 0 && <p>No bookings found.</p>}
      {list.map(b => (
        <form key={b.id} onSubmit={e => update(e, b.id)} style={{background: 'white', border: '1px solid #A8843A', borderRadius: 12, padding: 16, marginBottom: 12, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center'}}>
          <b>{b.dress} ({b.status})</b>
          <input type="date" name="start_date" defaultValue={b.start_date} required />
          <input type="date" name="end_date" defaultValue={b.end_date} required />
          <button>Update</button>
          <button type="button" onClick={() => window.confirm('Delete this booking?') && call('/bookings/' + b.id, 'DELETE')}>Delete</button>
        </form>
      ))}
    </div>
  );
}
