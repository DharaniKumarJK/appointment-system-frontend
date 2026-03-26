import React, { useState } from 'react';
import DoctorAppointments from './DoctorAppointments';
import DoctorAvailability from './DoctorAvailability';

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState('appointments'); // 'appointments' | 'availability'

  return (
    <div className="animate-fade-in" style={{ padding: '1rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient">Doctor Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage your appointments and set your availability.</p>
      </header>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('appointments')} 
          className={activeTab === 'appointments' ? 'btn-primary' : 'btn-secondary'}
        >
          My Appointments
        </button>
        <button 
          onClick={() => setActiveTab('availability')} 
          className={activeTab === 'availability' ? 'btn-primary' : 'btn-secondary'}
        >
          Manage Availability
        </button>
      </div>

      <main>
        {activeTab === 'appointments' && <DoctorAppointments />}
        {activeTab === 'availability' && <DoctorAvailability />}
      </main>
    </div>
  );
};

export default DoctorDashboard;
