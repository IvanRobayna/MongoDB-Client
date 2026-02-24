import { Link, useParams } from 'react-router-dom'
import Header from '../../components/Header'
import { useEffect, useState } from 'react'
import type { Producto } from '../../types'
import { getProductoById } from '../../services/productos.services'
import ImageComponent from '../../components/ImageComponent'

const ProductoDetails = () => {
    const { id } = useParams()
    const [product, setProduct] = useState<Producto | null>(null)

    async function loadProduct() {
        let p = await getProductoById(id ?? "")
        setProduct(p)
    }

    useEffect(() => {
        loadProduct()
    }, [])

    return (
        <div>
            <Header />
            <main className="p-6">
                <div className="max-w-5xl mx-auto">

                    <h1 className="text-3xl font-bold mb-4">Detalles</h1>
                    <hr className="mb-6" />

                    <ul className="space-y-2 text-lg">
                        <li><span className="font-semibold">Id:</span> {product?.productId}</li>
                        <li><span className="font-semibold">Nombre:</span> {product?.productName}</li>
                        <li><span className="font-semibold">Precio:</span> {product?.productPrice} €</li>
                        <li><span className="font-semibold">Stock:</span> {product?.productStock}</li>
                    </ul>

                    <div className="mt-6 max-w-md">
                        <p className="font-semibold mb-2">Imagen</p>
                        <ImageComponent imageName={product?.productPicture ?? ""}/>
                    </div>

                    <div className="mt-8">
                        <Link
                            to="/productos"
                            className="inline-block bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded transition"
                        >
                            Volver al listado
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default ProductoDetails