import { Link } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

const Header = () => {
    const { user, isAuthenticated, logout } = useAuth()

    const isntManagerOrAdmin =
        user?.roles.includes("ROLE_MANAGER") ||
        user?.roles.includes("ROLE_ADMIN")
    return (
        <header>
            <nav className="bg-gray-600 mb-4">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between h-16">

                        <h2 className="text-white text-xl font-bold">
                            <Link to="/" className="text-white text-xl font-bold hover:underline">
                                Myikea
                            </Link>
                        </h2>

                        {isAuthenticated ? (
                            <div className="flex items-center justify-between w-full ml-8">

                                <ul className="flex gap-x-6 items-center text-white">
                                    <li>
                                        <Link to="/productos" className="hover:underline">
                                            Muebles
                                        </Link>
                                    </li>

                                    {!isntManagerOrAdmin && (
                                        <>
                                            <li>
                                                <Link to="/pedidos" className="hover:underline">
                                                    Pedidos
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/carrito" className="hover:underline">
                                                    Carrito
                                                </Link>
                                            </li>
                                        </>
                                    )}

                                    {user?.roles.includes("ROLE_ADMIN") && (
                                        <li>
                                            <Link to="/usuarios" className="hover:underline">
                                                Usuarios
                                            </Link>
                                        </li>
                                    )}
                                </ul>

                                {/* Right menu */}
                                <ul className="flex gap-x-4 items-center text-white">
                                    <li>
                                        <p className="text-sm">
                                            Bienvenido <span className="font-semibold">{user?.email}</span>
                                        </p>
                                    </li>
                                    <li>
                                        <button
                                            onClick={logout}
                                            className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-2 rounded"
                                        >
                                            Salir
                                        </button>
                                    </li>
                                </ul>

                            </div>
                        ) : (
                            <div className="flex gap-x-4">
                                <Link to="/register">
                                    <button className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-2 rounded">
                                        Registrarme
                                    </button>
                                </Link>
                                <Link to="/login">
                                    <button className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-2 rounded">
                                        Entrar
                                    </button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header