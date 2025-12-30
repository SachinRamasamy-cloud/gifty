import { Routes, Route } from 'react-router-dom'
import Navbar from './comp/Navbar'
import Hero from './dash/Her'
import Top from './dash/Top'
import CategoryGrid from './dash/Second'
import HowItWorks from './dash/How'
import New from './dash/New'
import Footer from './comp/Footer'
import AllCards from './cards/Allcards'
import Categories from './cards/Categories'
import CardDetails from './cards/CardDetails'
import OrderPage from './order/OrderPage'
import DeliveryPage from './order/DeliveryPage'
import ProfilePage from './profile/Profile'
import LoginPage from './profile/LoginPage'
import { useEffect, useState } from 'react'
import Cart from './order/Cart'
import { jwtDecode } from "jwt-decode";

function App() {

  const [user, setuser] = useState(null)


  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const decoded = jwtDecode(token);
        setuser(decoded);
      } catch (err) {
        console.error("Invalid token");
        localStorage.removeItem("token");
      }
    }
  }, []);

  if (!user) {
    return <LoginPage />
  }

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200">
      <Navbar />

      <Routes>

        <Route path="/" element={
          <>
            <Hero />
            <Top />
            <New />
            <CategoryGrid />
            <HowItWorks />
          </>
        } />

        <Route path="/cards" element={<AllCards />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/card-detial/:id" element={<CardDetails />} />
        <Route path="/checkout" element={<OrderPage />} />
        <Route path="/delivery" element={<DeliveryPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/cart" element={<Cart />} />



      </Routes>

      <Footer />
    </div>
  )
}

export default App