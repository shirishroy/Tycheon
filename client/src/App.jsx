import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Login from './components/Login'
import './App.css'
import Navbar from './components/Navbar'
import ProductPage from './pages/ProductPage'
import Cart from './pages/Cart'
import Settings from './pages/Settings'
import CheckoutPage from './pages/CheckoutPage'
import OurCollection from './pages/OurCollection'
import Mood from './pages/Mood'
import SearchResult from './pages/SearchResult'
import Coupon from './pages/Coupon'
import ShippingPolicy from './pages/ShippingPolicy';
import ReturnPolicy from './pages/ReturnPolicy';
import PaymentInfo from './pages/PaymentInfo'

import ExploreAll from './pages/ExploreAll' // adjust path if needed
 // adjust path if needed

// Inside <Routes>...


 // ⬅️ Add this import
 // ✅ Add this line

 import StoriesPage from './pages/StoriesPage'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen w-full bg-[#F6F3EC]">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/story" element={<StoriesPage />} />
        <Route path="/collections" element={<OurCollection />} />
        <Route path="/explore" element={<ExploreAll />} />
        <Route path="/mood" element={<Mood />} />
        <Route path="/search" element={<SearchResult />} />
        <Route path="/coupon" element={<Coupon />} />


        <Route path="/shipping-policy" element={<ShippingPolicy />} />
<Route path="/return-policy" element={<ReturnPolicy />} />
<Route path="/payment-info" element={<PaymentInfo />} />


        

      </Routes>
      <Footer/> 
    </div>
  )
}

export default App
