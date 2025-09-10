import Footer from "./components/Footer"
import Landing from "./Page/landing"
import { Route, Routes } from "react-router"
import Navbar from "./components/navbar"
import { Toaster } from "react-hot-toast"



function App() {
 

  return (
    < >
    <Toaster/>
    
    <Navbar />
    <Routes>
      <Route path="/" element={<Landing />} />
      
    </Routes>
    <Footer/>
    </>
  )
}

export default App
