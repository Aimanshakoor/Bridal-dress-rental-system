import React, {useEffect, useState} from 'react';
import {Link, useSearchParams} from 'react-router-dom';

const API = import.meta.env.VITE_API_URL + '/api';

export default function PageAvailability() {
  const [params] = useSearchParams();
  const [dresses, setDresses] = useState([]);
  const [id, setId] = useState('');
  const [message, setMessage] = useState('');
  const box = {padding: 10, borderRadius: 8, border: '1px solid #ccc'};

  useEffect(() => {
    fetch(API + '/dresses').then(r => r.json()).then(list => {
      setDresses(list);
      setId(list.find(d => d.name === params.get('dress'))?.id || '');
    }).catch(() => setMessage('Server is not running'));
  }, [params]);

  async function book(e) {
    e.preventDefault();
    try {
      const res = await fetch(API + '/bookings', {
        method: 'POST',
        headers: {Accept: 'application/json', 'Content-Type': 'application/json', Authorization: 'Bearer ' + localStorage.getItem('token')},
        body: JSON.stringify({dress_id: id, ...Object.fromEntries(new FormData(e.target))}),
      });
      const data = await res.json();
      setMessage(res.status === 401 ? 'Please log in first' : data.message);
    } catch {
      setMessage('Server is not running');
    }
  }

  return (
    <div style={{minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#FBF6EC'}}>
      <form onSubmit={book} style={{display: 'grid', gap: 14, width: 340, padding: 30, background: 'white', borderRadius: 20, border: '1px solid #A8843A'}}>
        <h1 style={{color: '#6E1423', margin: 0}}>Choose your dates</h1>
        <select value={id} onChange={e => setId(e.target.value)} required style={box}>
          <option value="">Choose a dress</option>
          {dresses.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <label>Event date<br /><input type="date" name="event_date" required style={box} /></label>
        <label>Pickup date<br /><input type="date" name="start_date" required style={box} /></label>
        <label>Return date<br /><input type="date" name="end_date" required style={box} /></label>
        <button style={{...box, background: '#6E1423', color: 'white'}}>Book now</button>
        <b role="alert">{message}</b>
                <Link to="/collection">Back to collection</Link>
      </form>
    </div>
  );
}
