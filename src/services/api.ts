import axios from "axios"
import { jwtDecode } from "jwt-decode"
import type { JwtPayload } from "../auth/auth.types"

export const API_URL = "http://localhost:8080"

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    "withCredentials": true // importante si backend usa cookies
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")

    if (!token) return config

    try {
      const decoded = jwtDecode<JwtPayload>(token)
      const isExpired = decoded.exp * 1000 < Date.now()

      if (isExpired) {
        localStorage.removeItem("token")
        window.location.href = "/login"
        return Promise.reject(new Error("Token expirado"))
      }

      config.headers.Authorization = `Bearer ${token}`
      return config
    } catch (error) {
      localStorage.removeItem("token")
      window.location.href = "/"
      return Promise.reject(new Error("Token inválido"))
    }
  },
  (error) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem("token")
      window.location.href = "/"
    }
    return Promise.reject(error)
  },
)

export default api
