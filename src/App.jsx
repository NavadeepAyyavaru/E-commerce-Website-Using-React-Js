import './App.css'
import Home from './Pages/Home/Home'
import StoreNavbar from './Components/Navbar/Navbar'
import Product from './Components/Product/product'
import { Routes,Route } from 'react-router-dom'
import CartPage from './Pages/CartPage/Cart'
function App() {
  

  return (
    <div style={{overflow:'hidden'}}>
      <StoreNavbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product/:id' element={<Product/>}/>
        <Route path='/MyCart/:id' element={<CartPage/>}/>
      </Routes>
      {/* <Product/> */}
      {/* <Home/> */}
    </div>
  )
}

export default App
