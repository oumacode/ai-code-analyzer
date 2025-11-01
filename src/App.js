import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Form from './Pages/Form'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <Home />
        <main className="min-h-screen flex items-center justify-center">
          <Form onSubmit={(data) => console.log(data)} />
        </main>
      </div>
    </div>
  )
}
