import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface LoginResponse {
  message: string;
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
    preferences: {
      language: string;
      theme: 'light' | 'dark';
      fontSize: number;
    };
  };
}

export interface RegisterResponse {
  message: string;
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
    preferences: {
      language: string;
      theme: 'light' | 'dark';
      fontSize: number;
    };
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  preferences: {
    language: string;
    theme: 'light' | 'dark';
    fontSize: number;
  };
  bookmarks: Array<{
    surah: number;
    ayah: number;
    timestamp: Date;
  }>;
  readingProgress: Array<{
    surah: number;
    ayah: number;
    completed: boolean;
    timestamp: Date;
  }>;
}

export const authService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  async register(name: string, email: string, password: string): Promise<RegisterResponse> {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },

  async getCurrentUser(token: string): Promise<User> {
    const response = await api.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data.user;
  },

  async updatePreferences(preferences: {
    language?: string;
    theme?: 'light' | 'dark';
    fontSize?: number;
  }): Promise<User> {
    const response = await api.put('/user/preferences', preferences);
    return response.data;
  },

  async addBookmark(surah: number, ayah: number): Promise<any[]> {
    const response = await api.post('/user/bookmarks', { surah, ayah });
    return response.data;
  },

  async removeBookmark(surah: number, ayah: number): Promise<any[]> {
    const response = await api.delete(`/user/bookmarks/${surah}/${ayah}`);
    return response.data;
  },

  async getBookmarks(): Promise<any[]> {
    const response = await api.get('/user/bookmarks');
    return response.data;
  },

  async updateReadingProgress(surah: number, ayah: number, completed: boolean): Promise<any[]> {
    const response = await api.post('/user/reading-progress', { surah, ayah, completed });
    return response.data;
  },

  async getReadingProgress(): Promise<any[]> {
    const response = await api.get('/user/reading-progress');
    return response.data;
  },

  async getStatistics(): Promise<{
    completedAyahs: number;
    totalBookmarks: number;
    lastRead: any[];
  }> {
    const response = await api.get('/user/statistics');
    return response.data;
  }
}; 