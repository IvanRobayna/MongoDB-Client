import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Pedido } from '../../types'
import { getPedidoById } from '../../services/pedidos.services'
import Header from '../../components/Header'
import ImageComponent from '../../components/ImageComponent'

const PedidoDetails = () => {
    const { id } = useParams()
    const [pedido, setPedido] = useState<Pedido | null>(null)

    async function loadPedido() {
        let p = await getPedidoById(id ?? "")
        setPedido(p)
    }

    useEffect(() => {
        loadPedido()
    }, [])


    return (
        <div>
            <Header />
            <main className="w-full px-4">
                <div className="w-full">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold mb-2">Detalles del Pedido</h1>
                        <hr className="mb-4" />

                        <h3 className="text-lg font-semibold">
                            Fecha del Pedido: {pedido?.fecha.toLocaleString()}
                        </h3>
                        <h3 className="text-lg font-semibold mb-4">
                            Precio Total del Pedido: {pedido?.costeTotal.toFixed(2)} €
                        </h3>

                        <div className="overflow-x-auto">
                            <table className="min-w-full border border-gray-200 mb-8">
                                <thead className="bg-gray-600">
                                    <tr>
                                        <th className="border px-3 py-2 ">Id</th>
                                        <th className="border px-3 py-2 ">Nombre</th>
                                        <th className="border px-3 py-2 ">Precio</th>
                                        <th className="border px-3 py-2 ">Imagen</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pedido?.productos.map((product, index) => (
                                        <tr key={index} className='text-center' >
                                            <td className="border px-4 py-2">
                                                {product.productId}
                                            </td>
                                            <td className="border px-4 py-2">
                                                {product.productName}
                                            </td>
                                            <td className="border px-4 py-2">
                                                {product.productPrice} €
                                            </td>
                                            <td className="border px-4 py-2 h-24">
                                                <ImageComponent imageName={product.productPicture}/>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <Link
                            to="/pedidos"
                            className="inline-block bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
                        >
                            Volver al listado
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default PedidoDetails