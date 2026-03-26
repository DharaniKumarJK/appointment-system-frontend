import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CalendarHeart, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-panel" style={{ margin: '1rem 2rem', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.25rem' }}>
        <CalendarHeart color="var(--primary)" size={28} />
        <span className="text-gradient">MedPoint</span>
      </Link>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {!auth.token ? (
          <>
            <Link to="/login" className="btn-secondary">Log In</Link>
            <Link to="/register" className="btn-primary">Register</Link>
          </>
        ) : (
          <>
            {auth.role === 'PATIENT' && <Link to="/patient/dashboard" style={{ marginRight: '1rem' }}>Dashboard</Link>}
            {auth.role === 'DOCTOR' && <Link to="/doctor/dashboard" style={{ marginRight: '1rem' }}>Dashboard</Link>}
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '2rem' }}>
              <User size={18} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{auth.email}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{auth.role}</span>
              </div>
            </div>
            <button onClick={handleLogout} className="btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }} title="Log out">
              <LogOut size={18} />
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
