/**
 * API service layer - handles all REST API communication
 * Uses environment-based API URL for different deployments
 */

import axios, { type AxiosInstance, type AxiosError } from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

// Create axios instance with default config
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor - attach auth token
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("klipy_token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

// Response interceptor - handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("klipy_token")
        localStorage.removeItem("klipy_user")
        window.location.href = "/login"
      }
    }
    return Promise.reject(error)
  }
)

// Types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

export interface Video {
  id: string
  title: string
  status: "pending" | "processing" | "completed" | "failed"
  thumbnailUrl?: string
  videoUrl?: string
  duration?: number
  createdAt: string
  updatedAt: string
}

export interface CreateVideoRequest {
  script: string
  voiceId: string
}

export interface CreateVideoResponse {
  id: string
  status: string
  message?: string
}

export interface Voice {
  id: string
  name: string
  avatarUrl?: string
  accent?: string
}

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ token: string; user: User }>("/auth/login", { email, password }),

  signup: (email: string, password: string, name: string) =>
    api.post<{ token: string; user: User }>("/auth/signup", {
      email,
      password,
      name,
    }),

  me: () => api.get<User>("/auth/me"),
}

// Videos API
export const videosApi = {
  list: () => api.get<Video[]>("/videos"),

  get: (id: string) => api.get<Video>(`/videos/${id}`),

  create: (data: CreateVideoRequest) =>
    api.post<CreateVideoResponse>("/videos", data),

  delete: (id: string) => api.delete(`/videos/${id}`),
}

// Voices API (for voice selection)
export const voicesApi = {
  list: () => api.get<Voice[]>("/voices"),
}

export default api
