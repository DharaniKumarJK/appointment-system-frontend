import { apiCall } from './api';

export const patientService = {
  getAllDoctors: async () => {
    return apiCall('/patient/doctors', { method: 'GET' });
  },
  
  getDoctorAvailability: async (id) => {
    return apiCall(`/patient/doctors/${id}/availability`, { method: 'GET' });
  },
  
  getMyAppointments: async () => {
    return apiCall('/patient/appointments', { method: 'GET' });
  },
  
  bookAppointment: async (timeSlotId) => {
    return apiCall('/patient/appointments', {
      method: 'POST',
      body: JSON.stringify({ timeSlotId })
    });
  },
  
  cancelAppointment: async (id) => {
    return apiCall(`/patient/appointments/${id}`, { method: 'DELETE' });
  }
};
