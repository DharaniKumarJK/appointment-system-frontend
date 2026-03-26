import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await authService.login(email, password);
      // We need to fetch the role after login, or the backend should return it.
      // Based on API, it returns { token: "..." }. Since role is not in response, decoding JWT might be needed.
      // For now, let's parse JWT manually as payload is base64
      const token = response.token;
      const payload = JSON.parse(atob(token.split('.')[1]));
      const role = payload.roles || payload.role || (payload.authorities && payload.authorities[0]?.authority?.replace('ROLE_', '')) || 'PATIENT'; // Best effort fallback
      
      login(token, role, email);
      
      if (role === 'DOCTOR') navigate('/doctor/dashboard');
      else if (role === 'ADMIN') navigate('/admin/dashboard');
      else navigate('/patient/dashboard');
      
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
      <form onSubmit={handleLogin} className="glass-card" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--primary)' }}>Welcome Back</h2>
        
        {error && <div style={{ background: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)', padding: '0.75rem', borderRadius: '0.5rem', textAlign: 'center' }}>{error}</div>}
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input-field" required />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="input-field" required />
        </div>
        
        <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Sign In</button>
      </form>
    </div>
  );
};

export default LoginPage;
