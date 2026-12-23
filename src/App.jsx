import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './components/Home/Home';
import Shop from './components/Shop/Shop';
import AboutUs from './components/AboutUs/AboutUs';
import Contacts from './components/Contacts/Contacts';
import Checkout from './components/Checkout/Checkout';
import ProductDetails from './components/ProductDetails/ProductDetails';
import Cart from './components/Cart/Cart';

function App() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; }
    catch { return []; }
  });
  const [promo, setPromo] = useState(() => sessionStorage.getItem('promo') || '');
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { sessionStorage.setItem('promo', promo); }, [promo]);
  function addToCart(product, size) {
    if (!product.sizes.includes(size)) return;
    setCart(previous => {
      const exists = previous.some(item => item.id === product.id && item.size === size);
      return exists
        ? previous.map(item => item.id === product.id && item.size === size ? { ...item, quantity: item.quantity + 1 } : item)
        : [...previous, { id: product.id, quantity: 1, size }];
    });
  }
  function changeQuantity(id, size, amount) {
    setCart(previous => previous.map(item => item.id === id && item.size === size
      ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  }
  function removeFromCart(id, size) {
    setCart(previous => previous.filter(item => item.id !== id || item.size !== size));
  }
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (loading) return <div className="preloader" role="status"><h1>SHOP.<span>CO</span></h1><div className="loader"></div><p>Завантаження магазину...</p></div>;
  return <BrowserRouter>
    <div className="box"><nav>
      <Link to="/" className="logo">SHOP.<span>CO</span></Link>
      <div className="nav_item">
        <Link to="/">Головна</Link><Link to="/Shop">Товари</Link>
        <Link to="/AboutUs">Про нас</Link><Link to="/Contacts">Контакти</Link>
        <Link to="/Cart">Кошик ({count})</Link>
      </div>
    </nav></div>
    <Routes>
      <Route path="/" element={<Home addToCart={addToCart} />} />
      <Route path="/Shop" element={<Shop addToCart={addToCart} />} />
      <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
      <Route path="/Cart" element={<Cart cart={cart} removeFromCart={removeFromCart}
        changeQuantity={changeQuantity} promo={promo} setPromo={setPromo} />} />
      <Route path="/Checkout" element={<Checkout cart={cart} promo={promo} clearCart={() => { setCart([]); setPromo(''); }} />} />
      <Route path="/AboutUs" element={<AboutUs />} />
      <Route path="/Contacts" element={<Contacts />} />
    </Routes>
  </BrowserRouter>;
}
export default App;
