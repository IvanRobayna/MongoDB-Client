import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"
import { registerRequest } from "../../auth/auth.services";


const Register = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await registerRequest(name, email, password);
            navigate("/login");
        } catch {
            alert("Credenciales incorrectas");
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center">
            <div className="w-full max-w-md">

                <h1 className="text-center text-3xl font-bold mb-6">
                    Regístrate
                </h1>

                <section className="rounded p-6">
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <h2 className="text-lg font-semibold text-center">
                            Crea una nueva cuenta
                        </h2>

                        <hr />

                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium mb-1"
                            >
                                Nombre
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.currentTarget.value)}
                                required
                                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium mb-1"
                            >
                                Correo
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.currentTarget.value)}
                                required
                                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium mb-1"
                            >
                                Contraseña
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.currentTarget.value)}
                                required
                                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                        >
                            Regístrate
                        </button>

                        <p className="text-center text-sm">
                            ¿Ya tienes cuenta?{" "}
                            <Link
                                to="/login"
                                className="text-blue-600 hover:underline"
                            >
                                Inicia sesión
                            </Link>
                        </p>

                    </form>
                </section>
            </div>
        </main>
    )
}

export default Register