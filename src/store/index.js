import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,
  
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setLoading: (loading) => set({ loading }),
  logout: () => {
    localStorage.removeItem('access_token');
    set({ user: null, isAuthenticated: false });
  },
}));

export const useCourseStore = create((set) => ({
  courses: [],
  filters: {
    category: '',
    level: '',
    priceRange: [0, 10000],
    duration: '',
    instructor: '',
  },
  
  setCourses: (courses) => set({ courses }),
  setFilters: (filters) => set({ filters }),
}));

export const useEventStore = create((set) => ({
  events: [],
  viewMode: 'month',
  selectedDate: new Date(),
  
  setEvents: (events) => set({ events }),
  setViewMode: (viewMode) => set({ viewMode }),
  setSelectedDate: (date) => set({ selectedDate: date }),
}));

export const useDashboardStore = create((set) => ({
  overview: null,
  myCourses: [],
  mySchedule: [],
  progress: {},
  certificates: [],
  activeTab: 'overview',
  
  setOverview: (overview) => set({ overview }),
  setMyCourses: (myCourses) => set({ myCourses }),
  setMySchedule: (mySchedule) => set({ mySchedule }),
  setProgress: (progress) => set({ progress }),
  setCertificates: (certificates) => set({ certificates }),
  setActiveTab: (activeTab) => set({ activeTab }),
}));

export const usePaymentStore = create((set) => ({
  paymentStatus: null,
  paymentMethod: 'rupay',
  
  setPaymentStatus: (status) => set({ paymentStatus: status }),
  setPaymentMethod: (method) => set({ paymentMethod: method }),
}));