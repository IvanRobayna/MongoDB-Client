import Header from "../components/Header"

const Home = () => {
    return (
        <div>
            <Header/>

            <main className="flex items-center justify-between w-full">
                <h1 className="text-center w-full mx-8">Bienvenido</h1>
            </main>
        </div>
    )
}

export default Home