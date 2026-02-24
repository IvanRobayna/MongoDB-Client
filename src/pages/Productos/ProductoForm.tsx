import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Header from '../../components/Header'
import type { ProductoDTO, Type } from '../../types'
import { createProducto, getProductoById, getProductoTypes, updateProducto } from '../../services/productos.services'

const ProductoForm = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [categorias, setCategorias] = useState<Type[]>([])
  const isEditMode = Boolean(id)

  const [productName, setProductName] = useState("")
  const [productPrice, setProductPrice] = useState<number>(0)
  const [productStock, setProductStock] = useState<number>(0)
  const [selectedCategoria, setSelectedCategoria] = useState<string>("second")
  const [image, setImage] = useState<File | null>(null)

  useEffect(() => {
    loadProductoTypes()
    if (isEditMode) {
      loadEditingProduct(id as string)
    }
  }, [])

  async function loadProductoTypes() {
    const arr = await getProductoTypes()
    setCategorias(arr)
  }

  async function loadEditingProduct(id: string) {
    const product = await getProductoById(id)

    setProductName(product.productName)
    setProductPrice(product.productPrice)
    setProductStock(product.productStock)
    setSelectedCategoria(product.type.typeId)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    let Producto: ProductoDTO = {
      productName, productPrice, productStock,
      type: selectedCategoria
    }

    if (isEditMode) {
      updateProducto(id ?? "", Producto, image)
    } else {
      createProducto(Producto, image)
    }

    navigate("/productos")
    window.location.reload(); // fuerza recarga de la tabla
  };

  return (
    <div>
      <Header />
      <main className="p-6">
        <div className="max-w-xl mx-auto">

          <h1 className="text-3xl font-bold mb-6">
            {isEditMode ? "Editar producto" : "Crear nuevo producto"}
          </h1>
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            {/* Nombre */}
            <div>
              <label className="block font-medium">Nombre</label>
              <input
                type="text"
                required
                placeholder='Nombre'
                className="w-full border rounded px-3 py-2"
                value={productName}
                onChange={e => setProductName(e.target.value)}
              />
            </div>

            {/* Precio */}
            <div>
              <label className="block font-medium">Precio</label>
              <input
                type="number"
                required
                className="w-full border rounded px-3 py-2"
                value={productPrice}
                onChange={e => setProductPrice(+e.target.value)}
              />
            </div>

            {/* Stock */}
            <div>
              <label className="block font-medium">Stock</label>
              <input
                type="number"
                required
                className="w-full border rounded px-3 py-2"
                value={productStock}
                onChange={e => setProductStock(+e.target.value)}
              />
            </div>

            {/* Categoría */}
            <div>
              <label className="block font-medium">Municipio</label>
              <select
                required
                className="w-full border rounded px-3 py-2"
                value={selectedCategoria}
                onChange={e => setSelectedCategoria(e.target.value)}
              >
                <option value="">-- Elige una opción --</option>
                {categorias
                  .map(c => (
                    <option key={c.typeId} value={c.typeName}>
                      {c.typeName}
                    </option>
                  ))}
              </select>
            </div>

            {/* Imagen */}
            <div>
              <label className="block font-medium">Imagen del producto</label>
              <input
                type="file"
                accept="image/*"
                className="w-full"
                onChange={e => setImage(e.target.files?.[0] || null)}
              />
            </div>

            {/* Botones */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
              >
                {isEditMode ? "Actualizar" : "Crear"}
              </button>

              <Link
                to="/productos"
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded"
              >
                Cancelar
              </Link>
            </div>

          </form>
        </div>
      </main>
    </div>
  )
}

export default ProductoForm