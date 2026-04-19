import axios, { AxiosInstance, AxiosError } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use(
      (config) => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async getJobs(params?: {
    page?: number;
    limit?: number;
    search?: string;
    location?: string;
    type?: string;
    remote?: boolean;
  }) {
    const response = await this.client.get('/jobs', { params });
    return response.data;
  }

  async getJob(id: string) {
    const response = await this.client.get(`/jobs/${id}`);
    return response.data;
  }

  async createJob(job: Record<string, unknown>) {
    const response = await this.client.post('/jobs', job);
    return response.data;
  }

  async updateJob(id: string, job: Record<string, unknown>) {
    const response = await this.client.put(`/jobs/${id}`, job);
    return response.data;
  }

  async deleteJob(id: string) {
    const response = await this.client.delete(`/jobs/${id}`);
    return response.data;
  }

  async applyToJob(jobId: string, application: {
    resume?: string;
    coverLetter?: string;
  }) {
    const response = await this.client.post(`/jobs/${jobId}/apply`, application);
    return response.data;
  }

  async getApplications() {
    const response = await this.client.get('/applications');
    return response.data;
  }

  async getDashboardStats() {
    const response = await this.client.get('/dashboard/stats');
    return response.data;
  }

  async sendAgentMessage(message: string, sessionId?: string) {
    const response = await this.client.post('/agent/chat', { message, sessionId });
    return response.data;
  }

  async getUserProfile() {
    const response = await this.client.get('/users/me');
    return response.data;
  }

  async updateUserProfile(data: Record<string, unknown>) {
    const response = await this.client.put('/users/me', data);
    return response.data;
  }
}

export const api = new ApiClient();
export default api;