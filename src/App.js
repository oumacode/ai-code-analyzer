import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Form from './Pages/Form' 

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/review" 
            element={
              <main className="min-h-screen flex items-center justify-center">
                <Form onSubmit={(data) => console.log(data)} />
              </main>
            } 
          />
        </Routes>
      </div>
    </Router>
  )
}