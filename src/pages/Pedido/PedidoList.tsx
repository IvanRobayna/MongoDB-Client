import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Pedido } from '../../types'
import { getPedidos } from '../../services/pedidos.services'
import Header from '../../components/Header'

const PedidoList = () => {
    const [pedidos, setPedidos] = useState<Pedido[]>([])

    useEffect(() => {
        loadPedidos()
    }, [])

    async function loadPedidos() {
        const pedidosList = await getPedidos()
        setPedidos(pedidosList)
    }


    return (
        <div>
            <Header />
            <main className="min-h-screen py-8">
                <div className="max-w-5xl mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-6">
                        Pedidos Realizados
                    </h1>

                    <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-200 mb-8">
                            <thead className="bg-gray-600">
                                <tr>
                                    <th className="px-3 py-2 border">
                                        Id
                                    </th>
                                    <th className="px-3 py-2 border">
                                        Fecha
                                    </th>
                                    <th className="px-3 py-2 border">
                                        Precio Total
                                    </th>
                                    <th className="px-3 py-2 border">
                                        Acciones
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {pedidos.map((pedido) => (
                                    <tr
                                        key={pedido.id}
                                        className="text-center"
                                    >
                                        <td className="border px-2 py-1">
                                            {pedido.id}
                                        </td>
                                        <td className="border px-2 py-1">
                                            {pedido.fecha.toLocaleString()}
                                        </td>
                                        <td className="border px-2 py-1">
                                            {pedido.costeTotal} €
                                        </td>
                                        <td className="border px-2 py-1">
                                            <Link
                                                to={`/pedidos/detalles/${pedido.id}`}
                                                className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                                            >
                                                Detalles
                                            </Link>
                                        </td>
                                    </tr>
                                ))}

                                {pedidos.length === 0 && (
                                    <tr className="text-center">
                                        <td
                                            colSpan={4}
                                            className="border px-2 py-1"
                                        >
                                            No hay pedidos realizados
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default PedidoList