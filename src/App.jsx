import './App.css'
import Navbar from './Components/Navbar';
import ListingPage from './Components/ListingPage';
import Cart from './Components/Cart';
import Checkout from './Components/Checkout';
import ProductDetails from './Components/ProductDetails';
import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route index element={<ListingPage />} />
          <Route path="Product/:id" element={<ProductDetails />} />
          <Route path="Cart" element={<Cart />} />
          <Route path="Checkout" element={<Checkout />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}
export default App
