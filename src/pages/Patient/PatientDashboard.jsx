import React, { useState } from 'react';
import DoctorList from './DoctorList';
import PatientAppointments from './PatientAppointments';

const PatientDashboard = () => {
  const [activeTab, setActiveTab] = useState('appointments'); // 'appointments' | 'doctors'

  return (
    <div className="animate-fade-in" style={{ padding: '1rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient">Welcome to your Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage your appointments and browse available doctors.</p>
      </header>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('appointments')} 
          className={activeTab === 'appointments' ? 'btn-primary' : 'btn-secondary'}
        >
          My Appointments
        </button>
        <button 
          onClick={() => setActiveTab('doctors')} 
          className={activeTab === 'doctors' ? 'btn-primary' : 'btn-secondary'}
        >
          Book Appointment
        </button>
      </div>

      <main>
        {activeTab === 'appointments' && <PatientAppointments />}
        {activeTab === 'doctors' && <DoctorList onBookingSuccess={() => setActiveTab('appointments')} />}
      </main>
    </div>
  );
};

export default PatientDashboard;
