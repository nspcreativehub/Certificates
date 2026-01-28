import axios from 'axios'
import Cookies from 'js-cookie'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Add token to requests
api.interceptors.request.use((config) => {
    const token = Cookies.get('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            Cookies.remove('token')
            if (typeof window !== 'undefined') {
                window.location.href = '/admin/login'
            }
        }
        return Promise.reject(error)
    }
)

// Auth APIs
export const authAPI = {
    login: async (email, password) => {
        const formData = new URLSearchParams()
        formData.append('username', email)
        formData.append('password', password)

        const response = await api.post('/api/auth/login', formData, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        })
        return response.data
    },

    getMe: async () => {
        const response = await api.get('/api/auth/me')
        return response.data
    },

    register: async (data) => {
        const response = await api.post('/api/auth/register', data)
        return response.data
    },
}

// Certificate APIs
export const certificateAPI = {
    getStats: async () => {
        const response = await api.get('/api/certificates/stats')
        return response.data
    },

    list: async (skip = 0, limit = 100) => {
        const response = await api.get(`/api/certificates/?skip=${skip}&limit=${limit}`)
        return response.data
    },

    generate: async (data) => {
        const response = await api.post('/api/certificates/generate', data)
        return response.data
    },

    get: async (certificateId) => {
        const response = await api.get(`/api/certificates/${certificateId}`)
        return response.data
    },

    revoke: async (certificateId) => {
        const response = await api.delete(`/api/certificates/${certificateId}`)
        return response.data
    },

    getDownloadUrl: (certificateId) => {
        return `${API_BASE_URL}/api/certificates/download/${certificateId}`
    },
}

// Verification API (public)
export const verifyAPI = {
    verify: async (certificateId) => {
        const response = await api.get(`/api/verify/${certificateId}`)
        return response.data
    },
}

export default api
