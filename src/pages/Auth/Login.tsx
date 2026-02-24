import { useNavigate, Link } from 'react-router-dom'
import { useState } from "react"
import { useAuth } from '../../auth/useAuth'
import { loginRequest } from '../../auth/auth.services'

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const token = await loginRequest(email, password)
      login(token)
      if (!isAuthenticated)
        return

      navigate("/")
    } catch {
      alert("Credenciales incorrectas")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md">

        <h1 className="text-center text-3xl font-bold mb-6">
          Iniciar sesión
        </h1>

        <section className="rounded p-6">
          <form className="space-y-4" onSubmit={handleSubmit}>

            <h2 className="text-lg font-semibold text-center">
              Inicia sesión con tu cuenta
            </h2>

            <hr />

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-1"
              >
                Correo
              </label>
              <input
                id="email"
                name="username"
                type="email"
                required
                value={email} onChange={(e) => setEmail(e.target.value)}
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
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Log in
            </button>

            <p className="text-center text-sm">
              ¿Aún no tienes cuenta?{" "}
              <Link
                to="/register"
                className="text-blue-600 hover:underline"
              >
                Regístrate
              </Link>
            </p>

          </form>
        </section>
      </div>
    </div>
  )
}
export default Login