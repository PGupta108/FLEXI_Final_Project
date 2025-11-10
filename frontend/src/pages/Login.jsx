import React, { useState } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await API.post('/auth/login', form);
      login(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} type="email" required />
        <label>Password</label>
        <input name="password" value={form.password} onChange={handleChange} type="password" required />
        <button type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Login'}</button>
        {error && <div className="message">{error}</div>}
      </form>
    </div>
  );
}