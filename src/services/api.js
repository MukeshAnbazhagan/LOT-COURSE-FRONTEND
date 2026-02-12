import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// ==================== AUTH API ====================
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (email, password) => api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

// ==================== COURSES API ====================
export const coursesAPI = {
  getAll: (filters) => api.get('/courses', { params: filters }),
  getById: (id) => api.get(`/courses/${id}`),
  enroll: (courseId) => api.post(`/courses/${courseId}/enroll`),
  getProgress: (courseId) => api.get(`/courses/${courseId}/progress`),
  createReview: (courseId, data) => api.post(`/courses/${courseId}/reviews`, data),
  // NEW: Get instructors list for filter
  getInstructors: () => api.get('/courses/instructors/list'),
  // NEW: Get course FAQs
  getFAQs: (courseId) => api.get(`/courses/${courseId}/faqs`),
};

// ==================== EVENTS API ====================
export const eventsAPI = {
  getAll: (filters) => api.get('/events', { params: filters }),
  getById: (id) => api.get(`/events/${id}`),
  rsvp: (eventId) => api.post(`/events/${eventId}/rsvp`),
  getSchedule: () => api.get('/events/my-schedule'),
  // NEW: Get event agenda
  getAgenda: (eventId) => api.get(`/events/${eventId}/agenda`),
  // NEW: Get event registrants
  getRegistrants: (eventId) => api.get(`/events/${eventId}/registrants`),
  // NEW: Download calendar file
  getCalendar: (eventId) => api.get(`/events/${eventId}/calendar`),
};

// ==================== DASHBOARD API ====================
export const dashboardAPI = {
  getOverview: () => api.get('/dashboard/overview'),
  getMyCourses: () => api.get('/dashboard/my-courses'),
  getProgress: () => api.get('/dashboard/progress'),
  getCertificates: () => api.get('/dashboard/certificates'),
};

// ==================== PAYMENTS API ====================
export const paymentsAPI = {
  createPayment: (data) => api.post('/payments/create', data),
  verifyPayment: (data) => api.post('/payments/verify', data),
  getTransactions: () => api.get('/payments/transactions'),
};

// ==================== HOME API (NEW) ====================
export const homeAPI = {
  getHeroSlides: () => api.get('/home/hero-slides'),
  getStats: () => api.get('/home/stats'),
  getFeaturedCourses: () => api.get('/home/featured-courses'),
  getUpcomingEvents: () => api.get('/home/upcoming-events'),
  getTestimonials: () => api.get('/home/testimonials'),
};

// ==================== WISHLIST API (NEW) ====================
export const wishlistAPI = {
  add: (courseId) => api.post(`/wishlist/add/${courseId}`),
  remove: (courseId) => api.delete(`/wishlist/remove/${courseId}`),
  getAll: () => api.get('/wishlist'),
};

// ==================== LECTURE PROGRESS API (NEW) ====================
export const lectureProgressAPI = {
  update: (lectureId, data) => api.post(`/progress/lectures/${lectureId}`, data),
  getCourseProgress: (courseId) => api.get(`/progress/courses/${courseId}`),
};

// ==================== CERTIFICATES API (NEW) ====================
export const certificatesAPI = {
  generate: (courseId) => api.post(`/certificates/generate/${courseId}`),
  getMyCertificates: () => api.get('/certificates/my-certificates'),
  verify: (certificateNumber) => api.get(`/certificates/verify/${certificateNumber}`),
};

// ==================== ADMIN API (NEW) ====================
export const adminAPI = {
  // Analytics
  getOverview: () => api.get('/admin/analytics/overview'),
  getRevenue: (days = 30) => api.get(`/admin/analytics/revenue?days=${days}`),
  getEnrollments: (days = 30) => api.get(`/admin/analytics/enrollments?days=${days}`),
  getPopularCourses: (limit = 10) => api.get(`/admin/analytics/popular-courses?limit=${limit}`),
  
  // User Management
  getUsers: (filters) => api.get('/admin/users', { params: filters }),
  updateUserRole: (userId, newRole) => api.put(`/admin/users/${userId}/role`, { new_role: newRole }),
  
  // Payment Management
  getPayments: (filters) => api.get('/admin/payments', { params: filters }),
};

// ==================== FAQ & AGENDA API (NEW) ====================
export const faqAgendaAPI = {
  // Course FAQs
  createFAQ: (courseId, data) => api.post(`/courses/${courseId}/faqs`, data),
  updateFAQ: (faqId, data) => api.put(`/faqs/${faqId}`, data),
  deleteFAQ: (faqId) => api.delete(`/faqs/${faqId}`),
  
  // Event Agenda
  getEventAgenda: (eventId) => api.get(`/events/${eventId}/agenda`),
  createAgenda: (eventId, data) => api.post(`/events/${eventId}/agenda`, data),
};