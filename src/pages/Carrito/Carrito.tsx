import { useEffect, useState } from "react"
import type { Producto } from "../../types"
import { getCarrito, removeFromCarrito } from "../../services/carrito.services"
import Header from "../../components/Header"
import { addPedido } from "../../services/pedidos.services"
import { useNavigate } from "react-router-dom"
import ImageComponent from "../../components/ImageComponent"


const Carrito = () => {
    const [carrito, setCarrito] = useState<Producto[]>([])
    const costeTotal = carrito.reduce(
        (total, producto) => total + producto.productPrice,
        0
    )

    const navigate = useNavigate()

    useEffect(() => {
        loadCarrito()
    }, [])

    async function loadCarrito() {
        const carritoList = await getCarrito()
        if (typeof carritoList !== 'string')
            setCarrito([...carritoList])
    }

    async function removeItem(id: string) {
        const carritoList = await removeFromCarrito(id)
        setCarrito(carritoList)
    }

    async function createPedido() {
        if (carrito.length === 0){
            alert("Tu carrito esta vacío")
            return
        }

        addPedido()
        navigate("/pedidos")
    }

    return (
        <div>
            <Header />
            <main className="min-h-screen py-10">
                <div className="max-w-6xl mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-6">Carrito</h1>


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
                                {carrito.length === 0 &&
                                    <tr>
                                        <td colSpan={5} className="border px-2 py-5 text-center">El carrito esta vacío</td>
                                    </tr>
                                }
                                {carrito.map((product, index) => (
                                    <tr key={index} className="text-center">
                                        <td className="border px-2 py-1">{product.productName}</td>
                                        <td className="border px-2 py-1">{product.productPrice.toFixed(2)} €</td>
                                        <td className="border px-2 py-1">{product.productStock}</td>
                                        <td className="border px-2 py-1">
                                            <ImageComponent imageName={product.productPicture}/>
                                        </td>
                                        <td className="border px-2 py-1 space-x-2">
                                            <button
                                                onClick={() => { removeItem(product.productId) }}
                                                className="inline-block bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                                            >
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>


                    <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <h2 className="text-2xl font-semibold">
                            Coste Total: <span className="text-green-600">{costeTotal.toFixed(2)} €</span>
                        </h2>


                        <button
                            onClick={createPedido}
                            className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                        >
                            Finalizar pedido
                        </button>
                    </div>
                </div>
            </main >
        </div >
    )
}

export default Carrito