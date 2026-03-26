import React, { useEffect, useState } from 'react';
import { doctorService } from '../../services/doctorService';

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const data = await doctorService.getMyAppointments();
      setAppointments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await doctorService.updateAppointmentStatus(id, status);
      fetchAppointments();
    } catch (err) {
      alert(`Failed to mark appointment as ${status}`);
    }
  };

  if (loading) return <div>Loading appointments...</div>;

  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>My Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {appointments.map(apt => (
            <div key={apt.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ margin: '0 0 0.5rem' }}>Patient: {apt.patient?.name || 'Unknown'} <span style={{fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 'normal'}}>({apt.patient?.email})</span></h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  Date: {apt.timeSlot?.availability?.date} | Time: {apt.timeSlot?.slotStartTime?.hour}:{apt.timeSlot?.slotStartTime?.minute}
                </p>
                <div style={{ marginTop: '0.5rem' }}>
                  <strong>Status: </strong>
                  <span style={{ 
                    padding: '0.2rem 0.5rem', 
                    borderRadius: '1rem', 
                    fontSize: '0.8rem',
                    background: apt.status === 'BOOKED' ? 'rgba(79, 70, 229, 0.2)' : apt.status === 'COMPLETED' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                    color: apt.status === 'BOOKED' ? 'var(--primary)' : apt.status === 'COMPLETED' ? 'var(--success)' : 'var(--danger)'
                  }}>
                    {apt.status}
                  </span>
                </div>
              </div>
              
              {apt.status === 'BOOKED' && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => handleUpdateStatus(apt.id, 'COMPLETED')} className="btn-primary" style={{ background: 'var(--success)' }}>
                    Complete
                  </button>
                  <button onClick={() => handleUpdateStatus(apt.id, 'CANCELLED')} className="btn-secondary" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorAppointments;
