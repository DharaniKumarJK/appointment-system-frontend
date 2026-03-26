import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '1rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient">Admin Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>System administration and overview.</p>
      </header>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>System Status</h2>
        <p>All core services are running optimally.</p>
        
        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ color: 'var(--secondary)' }}>Quick Actions</h3>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            {/* The actual registration is on /register, but this could link to a dedicated admin register page */}
            <a href="/register" className="btn-primary">Register New Staff</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
