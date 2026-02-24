import { createContext, useEffect, useState } from "react"
import { type JwtPayload, type AuthContextType, type User } from "./auth.types"
import { jwtDecode } from "jwt-decode"
import { useNavigate } from "react-router-dom"

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType
)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  )
  const [user, setUser] = useState<User | null>(null)
  const navigate = useNavigate()

  const login = (newToken: string) => {
    localStorage.setItem("token", newToken)
    setToken(newToken)
  }

  const logout = () => {
    navigate("/")
    localStorage.removeItem("token")
    setToken(null)
    setUser(null)
  }

  useEffect(() => {
    if (!token) return

    try {
      const decoded = jwtDecode<JwtPayload>(token)

      const isExpired = decoded.exp * 1000 < Date.now()

      if (isExpired) {
        logout()
        return
      }

      setUser({
        email: decoded.sub,
        roles: decoded.roles
      })

      const timeout = decoded.exp * 1000 - Date.now()

      const logoutTimer = setTimeout(() => {
        logout()
      }, timeout)

      return () => clearTimeout(logoutTimer)
    } catch (err) {
      console.error("Token inválido", err)
      logout()
    }
  }, [token])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}