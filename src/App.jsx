import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { CartProvider } from './Context/createContext';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import Loader from './components/Loader';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import OrderPage from './pages/OrderPage';
import OffersPage from './pages/OfferPage';
import ScrollToTop from './components/ScrollToTop';


export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <Router>
      <ScrollToTop/>
      <CartProvider>
        <Navbar />
        <CartSidebar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/offers" element={<OffersPage />} />
          {/* <Route path="/admin/tables" element={<TableQRPage />} /> */}
        </Routes>
        <Toaster position="top-right" />
      </CartProvider>
    </Router>
  );
}
