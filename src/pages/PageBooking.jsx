import React, {useState} from 'react';
import {Link, useSearchParams} from 'react-router-dom';

export default function PageBooking() {
  const [params] = useSearchParams();
  const id = params.get('dress');
  const [message, setMessage] = useState('');
  const box = {padding: 10, borderRadius: 8, border: '1px solid #ccc'};

  async function book(e) {
    e.preventDefault();
    try {
      const res = await fetch(import.meta.env.VITE_API_URL + '/api/bookings', {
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
      <form onSubmit={book} style={{display: 'grid', gap: 14, width: 320, padding: 30, background: 'white', borderRadius: 20, border: '1px solid #A8843A'}}>
        <h1 style={{color: '#6E1423', margin: 0}}>Book your dress</h1>
        {!id && <p>Choose a dress from the collection first.</p>}
        <label>Pickup date<br /><input type="date" name="start_date" required style={box} /></label>
        <label>Return date<br /><input type="date" name="end_date" required style={box} /></label>
        <button disabled={!id} style={{...box, background: '#6E1423', color: 'white'}}>Book now</button>
        <b role="alert">{message}</b>
        <Link to="/collection">Back to collection</Link>
      </form>
    </div>
  );
}


