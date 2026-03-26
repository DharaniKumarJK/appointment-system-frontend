import { apiCall } from './api';

export const doctorService = {
  setAvailability: async (data) => {
    return apiCall('/doctor/availability', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  
  getMyAppointments: async () => {
    return apiCall('/doctor/appointments', { method: 'GET' });
  },
  
  updateAppointmentStatus: async (id, status) => {
    return apiCall(`/doctor/appointments/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  }
};
