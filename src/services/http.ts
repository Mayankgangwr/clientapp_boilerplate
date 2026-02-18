// src/services/http.ts
import axios from 'axios'
import { API_BASE_URL } from '../utils/constants'
import { tokenService } from '@/features/auth/utils/token';

const http = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

// Request interceptor (attach token if available)
http.interceptors.request.use(
  (config) => {
    
    const token = tokenService.getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor for common error handling
http.interceptors.response.use(
  (res) => res,
  (err) => {
    // Could add global error handling/logging here
    return Promise.reject(err)
  }
)

export default http
