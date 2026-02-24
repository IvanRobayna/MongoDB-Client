export interface User {
  email: string
  roles: string[]
}

export interface AuthContextType {
  user: User | null
  token: string | null
  login: (token: string) => void
  logout: () => void
  isAuthenticated: boolean
}

export interface JwtPayload {
  sub: string
  roles: string[]
  iat: number
  exp: number
}