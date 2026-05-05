import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function LoginPage() {
  const [form, setForm]   = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate          = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      navigate('/notes');
    } catch {
      setError('Invalid email or password');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>SmartNotes</h2>
        <p style={styles.subtitle}>Sign in to your account</p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({...form, email: e.target.value})}
            required
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={e => setForm({...form, password: e.target.value})}
            required
          />
          <button style={styles.button} type="submit">Sign In</button>
        </form>

        <p style={{marginTop: '1rem', textAlign:'center', fontSize:'14px'}}>
          No account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', minHeight:'100vh', background:'#f5f5f5' },
  card:      { background:'white', padding:'2rem', borderRadius:'8px', width:'360px', boxShadow:'0 2px 12px rgba(0,0,0,0.1)' },
  title:     { margin:0, fontSize:'24px', fontWeight:700 },
  subtitle:  { color:'#666', marginTop:'4px', marginBottom:'1.5rem' },
  input:     { display:'block', width:'100%', padding:'10px 12px', marginBottom:'12px', border:'1px solid #ddd', borderRadius:'6px', fontSize:'15px', boxSizing:'border-box' },
  button:    { width:'100%', padding:'11px', background:'#2563eb', color:'white', border:'none', borderRadius:'6px', fontSize:'15px', cursor:'pointer', fontWeight:600 },
  error:     { background:'#fee2e2', color:'#dc2626', padding:'10px', borderRadius:'6px', marginBottom:'12px', fontSize:'14px' }
};