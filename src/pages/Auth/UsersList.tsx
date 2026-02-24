import { useEffect, useState } from "react"
import Header from "../../components/Header"
import type { User } from "../../types"
import { getUsers, removeUser } from "../../auth/auth.services"

const UsersList = () => {
    const [userList, setUserList] = useState<User[]>([])

    useEffect(() => {
        loadUsers()
    }, [])

    async function loadUsers() {
        const users = await getUsers()
        setUserList(users)
    }

    async function deleteUser(user: User) {
        await removeUser(user.id)
        await loadUsers()
    }

    return (
        <div>
            <Header />
            <main className="w-full px-4">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-3xl font-bold mb-6">Usuarios</h1>

                    <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-200 mb-8">
                            <thead className="bg-gray-600">
                                <tr>
                                    <th className="border px-4 py-2">Id</th>
                                    <th className="border px-4 py-2">Nombre</th>
                                    <th className="border px-4 py-2">Email</th>
                                    <th className="border px-4 py-2">Roles</th>
                                    <th className="border px-4 py-2">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userList.map((usu) => (
                                    <tr key={usu.id} className="text-center">
                                        <td className="border px-4 py-2">{usu.id}</td>
                                        <td className="border px-4 py-2">{usu.name}</td>
                                        <td className="border px-4 py-2">{usu.email}</td>
                                        <td className="border px-4 py-2">
                                            {usu.roles.map((rol, index) => (
                                                <span key={index}>
                                                    {rol.name}
                                                    {index < usu.roles.length - 1 && ", "}
                                                </span>
                                            ))}
                                        </td>
                                        <td className="border px-4 py-2">
                                            <button
                                                onClick={() => deleteUser(usu)}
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
                </div>
            </main>
        </div>
    )
}

export default UsersList