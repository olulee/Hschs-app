import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token from localStorage
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const authApi = {
  register: (data: { full_name: string; email: string; password: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  forgotPassword: (email: string) =>
    api.post('/auth/forgot-password', { email }),
  getMe: () => api.get('/auth/me'),
};

// Profile
export const profileApi = {
  getMyProfile: () => api.get('/profile/me'),
  updateMyProfile: (data: any) => api.put('/profile/me', data),
  getMembers: (params?: Record<string, string | number>) =>
    api.get('/profile/members', { params }),
  getMemberById: (id: string) => api.get(`/profile/members/${id}`),
};

// Membership
export const membershipApi = {
  getMyMembership: () => api.get('/membership/me'),
  getHistory: () => api.get('/membership/history'),
  initiatePay: (plan_id: string) => api.post('/membership/pay', { plan_id }),
  getPlans: () => api.get('/membership/plans'),
};

// Payments
export const paymentApi = {
  getMyPayments: () => api.get('/payments/my'),
  verifyPayment: (reference: string) => api.get(`/payments/verify/${reference}`),
};

// Admin
export const adminApi = {
  getStats: () => api.get('/admin/stats'),
  getMembers: (params?: Record<string, string | number>) =>
    api.get('/admin/members', { params }),
  updateMemberStatus: (id: string, status: string) =>
    api.patch(`/admin/members/${id}/status`, { status }),
  approveManualPayment: (data: any) => api.post('/admin/manual-payment', data),
  getAllPayments: () => api.get('/admin/payments'),
  getPlans: () => api.get('/admin/plans'),
  createPlan: (data: any) => api.post('/admin/plans', data),
};

