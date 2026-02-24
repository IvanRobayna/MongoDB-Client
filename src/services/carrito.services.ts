import type { Producto } from "../types"
import api from "./api"

export const getCarrito = async () => {
  const { data } = await api.get("/carrito")

  return data as Producto[] | string
}

export const addToCarrito = async (id: string) => {
  const { data } = await api.post(`/carrito/add/${id}`)

  return data as Producto[] | string
}

export const removeFromCarrito = async (id: string) => {
  const { data } = await api.get(`/carrito/eliminar/${id}`)

  return data as Producto[]
}