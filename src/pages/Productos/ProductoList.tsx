import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import Header from "../../components/Header"
import { useEffect, useState } from "react";
import { deleteProducto, getProductos } from "../../services/productos.services";
import type { Producto } from "../../types";
import { addToCarrito } from '../../services/carrito.services';
import ImageComponent from "../../components/ImageComponent";

const ProductoList = () => {
  const { user } = useAuth();
  const navigate = useNavigate()
  const [productos, setproductos] = useState<Producto[]>([])

  useEffect(() => {
    loadProductos()
  }, [])

  async function loadProductos() {
    let products = await getProductos()
    setproductos(products)
  }

  async function add(id: string) {
    await addToCarrito(id)
    navigate("/carrito")
  }

  async function deleteProduct(id: string) {
    await deleteProducto(id)
    loadProductos()
  }

  const isManagerOrAdmin =
    user?.roles.includes("ROLE_MANAGER") ||
    user?.roles.includes("ROLE_ADMIN")

  return (
    <div>
      <Header />
      <main className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-6">Listado de productos</h1>

        {isManagerOrAdmin && (
          <div className="mb-4">
            <Link
              to="/productos/new"
              className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Crear nuevo producto
            </Link>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 mb-8">
            <thead className="bg-gray-600">
              <tr>
                <th className="px-3 py-2 border">Nombre</th>
                <th className="px-3 py-2 border">Precio</th>
                <th className="px-3 py-2 border">Stock</th>
                <th className="px-3 py-2 border">Imagen</th>
                <th className="px-3 py-2 border">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {productos.map((product) => (
                <tr key={product.productId} className="text-center">
                  <td className="border px-2 py-1">{product.productName}</td>
                  <td className="border px-2 py-1">{product.productPrice.toFixed(2)} €</td>
                  <td className="border px-2 py-1">{product.productStock}</td>
                  <td className="border px-2 py-1">
                    <ImageComponent imageName={product.productPicture} />
                  </td>
                  <td className="border px-2 py-1 space-x-2">
                    <Link
                      to={`/productos/detalles/${product.productId}`}
                      className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      Detalles
                    </Link>

                    {isManagerOrAdmin && (
                      <>
                        <Link
                          to={`/productos/edit/${product.productId}`}
                          className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                          Editar
                        </Link>

                        <button
                          onClick={() => { deleteProduct(product.productId) }}
                          className="inline-block bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"

                        >
                          Eliminar
                        </button>
                      </>
                    )}

                    {!isManagerOrAdmin && (
                      <button
                        className="inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                        onClick={() => { add(product.productId) }}
                      >
                        Comprar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default ProductoList