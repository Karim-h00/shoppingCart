import './App.css'
import Shop from './pages/Shop'
import Navbar from './components/Navbar'
import Cart from './pages/Cart'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:productId" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  )
}

export default App
