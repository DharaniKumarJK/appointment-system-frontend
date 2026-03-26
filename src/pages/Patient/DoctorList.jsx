import React, { useEffect, useState } from 'react';
import { patientService } from '../../services/patientService';

const DoctorList = ({ onBookingSuccess }) => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [availability, setAvailability] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await patientService.getAllDoctors();
        // Since API returns User objects for doctors, filter or assume all returned are doctors
        setDoctors(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const handleSelectDoctor = async (id) => {
    setSelectedDoctorId(id);
    setAvailability([]);
    try {
      const data = await patientService.getDoctorAvailability(id);
      setAvailability(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBook = async (timeSlotId) => {
    try {
      await patientService.bookAppointment(timeSlotId);
      alert('Appointment booked successfully!');
      if (onBookingSuccess) onBookingSuccess();
    } catch (err) {
      alert('Failed to book appointment');
    }
  };

  if (loading) return <div>Loading doctors...</div>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
      <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Available Doctors</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {doctors.map(doc => (
            <div 
              key={doc.id}
              onClick={() => handleSelectDoctor(doc.id)}
              className="glass-card" 
              style={{ 
                padding: '1rem', 
                cursor: 'pointer', 
                border: selectedDoctorId === doc.id ? '2px solid var(--primary)' : undefined 
              }}
            >
              <h3 style={{ margin: 0 }}>Dr. {doc.name}</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{doc.email}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--secondary)' }}>Availability Slots</h2>
        {!selectedDoctorId ? (
          <p style={{ color: 'var(--text-secondary)' }}>Select a doctor to view their availability.</p>
        ) : availability.length === 0 ? (
          <p>This doctor has no available slots at the moment.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {availability.map(slot => (
              <div key={slot.id} className="glass-card" style={{ padding: '1rem' }}>
                <div style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  {slot.availability?.date}
                </div>
                <div style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {slot.slotStartTime?.hour}:{slot.slotStartTime?.minute} - {slot.slotEndTime?.hour}:{slot.slotEndTime?.minute}
                </div>
                {slot.status === 'AVAILABLE' ? (
                  <button onClick={() => handleBook(slot.id)} className="btn-primary" style={{ width: '100%', padding: '0.5rem' }}>
                    Book Slot
                  </button>
                ) : (
                  <button disabled className="btn-secondary" style={{ width: '100%', padding: '0.5rem', opacity: 0.5, cursor: 'not-allowed' }}>
                    Booked
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
