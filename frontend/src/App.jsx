import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Recommendations from './pages/Recommendations';
import Navbar from './components/Navbar';
import ProductDetails from "./pages/ProductDetails";
import Order from './pages/Order'; // ✅ Add Order page
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/order" element={<Order />} /> {/* ✅ Order route */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
