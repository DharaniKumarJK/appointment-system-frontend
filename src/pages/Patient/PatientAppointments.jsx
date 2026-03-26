import React, { useEffect, useState } from 'react';
import { patientService } from '../../services/patientService';

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const data = await patientService.getMyAppointments();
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

  const handleCancel = async (id) => {
    try {
      await patientService.cancelAppointment(id);
      fetchAppointments();
    } catch (err) {
      alert('Failed to cancel appointment');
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
            <div key={apt.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: '0 0 0.5rem' }}>Dr. {apt.doctor?.name || 'Unknown'}</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  Date: {apt.timeSlot?.availability?.date} | Time: {apt.timeSlot?.slotStartTime?.hour}:{apt.timeSlot?.slotStartTime?.minute}
                </p>
                <span style={{ 
                  display: 'inline-block', 
                  marginTop: '0.5rem', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '1rem', 
                  fontSize: '0.8rem',
                  background: apt.status === 'BOOKED' ? 'rgba(79, 70, 229, 0.2)' : apt.status === 'COMPLETED' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                  color: apt.status === 'BOOKED' ? 'var(--primary)' : apt.status === 'COMPLETED' ? 'var(--success)' : 'var(--danger)'
                }}>
                  {apt.status}
                </span>
              </div>
              {apt.status === 'BOOKED' && (
                <button onClick={() => handleCancel(apt.id)} className="btn-secondary" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
                  Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientAppointments;
