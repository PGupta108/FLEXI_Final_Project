import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    API.get('/home')
      .then(res => {
        if (mounted) setData(res.data);
      })
      .catch(e => {
        console.error(e);
        if (mounted) setErr(e.response?.data?.message || 'Failed to load data');
      })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  return (
    <div className="homeCard">
      <h2>Home</h2>
      <p>Signed in as: <strong>{user?.email}</strong></p>

      {loading ? <p>Loading home data…</p> : err ? <p className="message">{err}</p> : (
        <>
          <p>{data?.message}</p>
          <pre style={{ background:'#f1f1f5', padding:12, borderRadius:6 }}>{JSON.stringify(data, null, 2)}</pre>
        </>
      )}

      <section style={{ marginTop: 18 }}>
        <h3>Invoice actions (coming next)</h3>
        <p>Create invoices, store them in DB, download as PDF — add forms & templates here.</p>
      </section>
    </div>
  );
}