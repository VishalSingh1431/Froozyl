import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import WaterDropsBackground from './components/WaterDropsBackground';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { fetchCompany, fetchProducts, DEFAULT_COMPANY, DEFAULT_PRODUCTS } from './services/api';

export default function App() {
  const [company, setCompany] = useState(DEFAULT_COMPANY);
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);

  const loadData = async () => {
    const [comp, prods] = await Promise.all([fetchCompany(), fetchProducts()]);
    setCompany(comp);
    setProducts(prods);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col relative">
          <WaterDropsBackground />
          <Navbar company={company} />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home company={company} products={products} />} />
              <Route path="/products" element={<Products company={company} products={products} />} />
              <Route path="/about" element={<About company={company} />} />
              <Route path="/contact" element={<Contact company={company} products={products} />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard onDataChange={loadData} />} />
            </Routes>
          </main>
          <Footer company={company} />
          <ScrollToTopButton />
          <WhatsAppButton company={company} />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}
