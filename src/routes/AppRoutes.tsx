import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import ProtectedRoute from "./ProtectedRoutes"
import ProductoList from "../pages/Productos/ProductoList"
import Register from "../pages/Auth/Register"
import Login from "../pages/Auth/Login"
import ProductoDetails from "../pages/Productos/ProductoDetails"
import ProductoForm from "../pages/Productos/ProductoForm"
import Carrito from "../pages/Carrito/Carrito"
import PedidoList from "../pages/Pedido/PedidoList"
import PedidoDetails from "../pages/Pedido/PedidoDetails"
import UsersList from "../pages/Auth/UsersList"

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedRoute />}>
                <Route path="/productos" element={<ProductoList />} />
                <Route path="/productos/new" element={<ProductoForm />} />
                <Route path="/productos/detalles/:id" element={<ProductoDetails />} />
                <Route path="/productos/edit/:id" element={<ProductoForm />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/pedidos" element={<PedidoList />} />
                <Route path="/pedidos/detalles/:id" element={<PedidoDetails />} />
                <Route path="/usuarios" element={<UsersList />} />
            </Route>
        </Routes>
    )
}

export default AppRoutes