import type { Pedido } from "../types"
import api from "./api"

export const getPedidos = async () => {
  const { data } = await api.get("/pedido")

  return data as Pedido[]
}

export const getPedidoById = async (id: string) => {
  const { data } = await api.get(`/pedido/detalles/${id}`)

  return data as Pedido
}

export const addPedido = async () => {
  await api.post(`/pedido/add`)
}