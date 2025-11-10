import React, { useState } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { login } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await API.post('/auth/signup', form);
      login(res.data); // will store token and user and redirect
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form">
      <h2>Create account</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} type="email" required />
        <label>Password</label>
        <input name="password" value={form.password} onChange={handleChange} type="password" minLength="6" required />
        <button type="submit" disabled={loading}>{loading ? 'Creating…' : 'Signup'}</button>
        {error && <div className="message">{error}</div>}
      </form>
    </div>
  );
}