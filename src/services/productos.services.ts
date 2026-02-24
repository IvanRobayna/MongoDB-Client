import type { Producto, ProductoDTO, Type } from "../types";
import api from "./api";

export const getProductos = async () => {
  const { data } = await api.get("/producto");

  return data as Producto[];
};

export const getProductoById = async (id: string) => {
  const { data } = await api.get(`/producto/detalles/${id}`);

  return data as Producto;
};

export const getProductoByTypeName = async (type: string) => {
  const { data } = await api.get(`/producto/tipo/${type}`);

  return data as Producto[];
};

export const getProductoTypes = async () => {
  const { data } = await api.get(`/producto/tipo`);

  return data as Type[];
};

export const createProducto = async (
  producto: ProductoDTO,
  image: File | null,
) => {
  const fd: FormData = new FormData();
  fd.append("model", JSON.stringify(producto));
  if (image) fd.append("image", image);

  await api.post(`/producto/crear`, fd, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const updateProducto = async (
  id: string,
  producto: ProductoDTO,
  image: File | null,
) => {
  const fd: FormData = new FormData();
  fd.append("model", JSON.stringify(producto));
  if (image) fd.append("image", image);

  await api.put(`/producto/editar/${id}`, fd, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deleteProducto = async (id: string) => {
  await api.delete(`/producto/eliminar/${id}`);
};
