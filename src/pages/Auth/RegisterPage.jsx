import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

const RegisterPage = () => {
  const [role, setRole] = useState('PATIENT');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', age: '', gender: 'MALE', specialization: '', experienceYears: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { name, email, password, age, gender, specialization, experienceYears } = formData;
      if (role === 'PATIENT') {
        await authService.registerPatient({ name, email, password, age: parseInt(age), gender });
      } else if (role === 'DOCTOR') {
        await authService.registerDoctor({ name, email, password, specialization, experienceYears: parseInt(experienceYears) });
      }
      setSuccess('Registration successful! Please login.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
      <div className="glass-card" style={{ padding: '2.5rem', width: '100%', maxWidth: '500px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary)' }}>Create Account</h2>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <button type="button" onClick={() => setRole('PATIENT')} className={role === 'PATIENT' ? 'btn-primary' : 'btn-secondary'} style={{ flex: 1 }}>Patient</button>
          <button type="button" onClick={() => setRole('DOCTOR')} className={role === 'DOCTOR' ? 'btn-primary' : 'btn-secondary'} style={{ flex: 1 }}>Doctor</button>
        </div>

        {error && <div style={{ background: 'rgba(239,68,68,0.2)', color: 'var(--danger)', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>{error}</div>}
        {success && <div style={{ background: 'rgba(34,197,94,0.2)', color: 'var(--success)', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>{success}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} className="input-field" required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="input-field" required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="input-field" required />
          
          {role === 'PATIENT' && (
            <>
              <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} className="input-field" required />
              <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </>
          )}

          {role === 'DOCTOR' && (
            <>
              <input type="text" name="specialization" placeholder="Specialization" value={formData.specialization} onChange={handleChange} className="input-field" required />
              <input type="number" name="experienceYears" placeholder="Years of Experience" value={formData.experienceYears} onChange={handleChange} className="input-field" required />
            </>
          )}

          <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Register {role.toLowerCase()}</button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
