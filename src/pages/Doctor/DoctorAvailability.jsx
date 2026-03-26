import React, { useState } from 'react';
import { doctorService } from '../../services/doctorService';

const DoctorAvailability = () => {
  const [formData, setFormData] = useState({
    date: '', 
    startTime: '', 
    endTime: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Append seconds if missing, backend might need HH:mm:ss format depending on LocalTime parsing.
      // Usually "HH:mm" is sufficient for LocalTime format in spring if configured, but let's append :00 just in case.
      const payload = {
        date: formData.date,
        startTime: formData.startTime.length === 5 ? `${formData.startTime}:00` : formData.startTime,
        endTime: formData.endTime.length === 5 ? `${formData.endTime}:00` : formData.endTime
      };
      await doctorService.setAvailability(payload);
      setStatus({ type: 'success', message: 'Availability slots created successfully.' });
      setFormData({ date: '', startTime: '', endTime: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to set availability.' });
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', maxWidth: '600px' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--secondary)' }}>Set Availability</h2>
      
      {status.message && (
        <div style={{ 
          marginBottom: '1rem', 
          padding: '1rem', 
          borderRadius: '0.5rem', 
          background: status.type === 'success' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
          color: status.type === 'success' ? 'var(--success)' : 'var(--danger)'
        }}>
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Date</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} className="input-field" required min={new Date().toISOString().split('T')[0]} />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
            <label>Start Time</label>
            <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} className="input-field" required />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
            <label>End Time</label>
            <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} className="input-field" required />
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Generate Time Slots</button>
      </form>
    </div>
  );
};

export default DoctorAvailability;
