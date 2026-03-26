import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, UserPlus, FileText, ChevronRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '4rem', marginTop: '2rem' }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
        <div style={{ background: 'rgba(79, 70, 229, 0.2)', color: 'var(--primary)', padding: '0.5rem 1rem', borderRadius: '2rem', fontSize: '0.875rem', fontWeight: 600, border: '1px solid rgba(79,70,229,0.3)' }}>
          Welcome to the Future of Healthcare
        </div>
        <h1 style={{ fontSize: '3.5rem', lineHeight: 1.1 }}>
          Modern solutions for <span className="text-gradient">care management</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px' }}>
          Streamline your medical appointments with MedPoint. A secure, role-based platform for doctors and patients.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Link to="/register" className="btn-primary">
            Get Started <ChevronRight size={18} />
          </Link>
          <Link to="/login" className="btn-secondary">
            Sign In
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
        <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '1rem', color: 'var(--secondary)' }}>
            <Calendar size={32} />
          </div>
          <h3>Easy Booking</h3>
          <p style={{ color: 'var(--text-secondary)' }}>View doctor availability in real-time and book slots instantly with no hassle.</p>
        </div>

        <div className="glass-card delay-100" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
          <div style={{ background: 'rgba(79, 70, 229, 0.2)', padding: '1rem', borderRadius: '1rem', color: 'var(--primary)' }}>
            <UserPlus size={32} />
          </div>
          <h3>Role-Based Access</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Dedicated portals configured specifically for patients, doctors, and administrators.</p>
        </div>

        <div className="glass-card delay-200" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '1rem', borderRadius: '1rem', color: 'var(--warning)' }}>
            <FileText size={32} />
          </div>
          <h3>Secure Records</h3>
          <p style={{ color: 'var(--text-secondary)' }}>All data is encrypted via JWT authentication ensuring complete privacy.</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
