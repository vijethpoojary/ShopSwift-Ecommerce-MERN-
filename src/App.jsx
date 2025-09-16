import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Login from './components/Login'
import Signup from './components/Signup'
import ContactUs from './components/ContactUs'
import AboutUs from './components/About'
import Cart from './pages/Cart'
import ProductHome from './components/ProductHome'
import CreateProduct from './pages/CreateProduct'
import ShowProduct from './pages/ShowProduct'
import EditProduct from './pages/EditProduct'
import DeleteProduct from './pages/DeleteProduct'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import Account from "./pages/Account"
import CartConfirmation from "./pages/CartConfirmation";



function App() {

  return (
   <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/shop' element={<Shop/>}></Route>
    <Route path='/login' element={<Login/>}></Route>
    <Route path='/signup' element={<Signup/>}></Route>
    <Route path="/contact" element={<ContactUs />} />
    <Route path="/about" element={<AboutUs />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/productHome" element={<ProductHome/>}/>
    <Route path="/products/create" element={<CreateProduct/>}/>
    <Route path="/products/details/:id" element={<ShowProduct/>}/>
    <Route path="/products/edit/:id" element={<EditProduct/>}/>
    <Route path="/products/delete/:id" element={<DeleteProduct/>}/>
    <Route path="/product/:id" element={<ProductDetail/>} /> 
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/account" element={<Account />} />
    <Route path="/cart-confirmation" element={<CartConfirmation />} />

    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
