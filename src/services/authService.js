import { apiCall } from './api';

export const authService = {
  login: async (email, password) => {
    return apiCall('/auth/authenticate', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },
  
  registerPatient: async (data) => {
    return apiCall('/auth/register/patient', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  
  registerDoctor: async (data) => {
    return apiCall('/auth/register/doctor', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  
  registerAdmin: async (data) => {
    return apiCall('/auth/register/admin', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
};
