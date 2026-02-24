import api from "../services/api"
import type { User } from "../types"

export const loginRequest = async (email: string, password: string) => {
  const { data } = await api.post("/login", {
    email,
    password,
  })

  return data as string
}

export const registerRequest = async (
  name: string,
  email: string,
  password: string,
) => {
  const { data } = await api.post("/register", {
    name,
    email,
    password,
  })

  return data as string
}

export const getUsers = async () => {
  const { data } = await api.get("/users")

  return data as User[]
}

export const removeUser = async (id:string) => {
  await api.delete(`/users/eliminar/${id}`)
}