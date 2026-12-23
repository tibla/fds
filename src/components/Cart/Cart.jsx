import { useState } from 'react';
import { Link } from 'react-router-dom';
import clothes, { promoCodes } from '../../data';
import './Cart.css';

export default function Cart({ cart, removeFromCart, changeQuantity, promo, setPromo }) {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const products = cart.map(item => ({ ...clothes.find(p => p.id === item.id), ...item })).filter(p => p.title);
  const subtotal = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const discount = Math.round(subtotal * (promoCodes[promo] || 0)) / 100;
  function apply(e) {
    e.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (Object.hasOwn(promoCodes, normalized)) {
      setPromo(normalized);
      setMessage('Промокод застосовано');
    } else {
      setPromo('');
      setMessage('Невірний промокод');
    }
  }
  return <div className="page">
    <h1>Кошик</h1>
    {!products.length && <p>Кошик порожній</p>}
    {products.map(p => <div className="cart-item" key={p.id + '-' + p.size}>
      <img src={p.img} onError={e => { if (!e.currentTarget.dataset.fallback) { e.currentTarget.dataset.fallback = "1"; e.currentTarget.src = p.localImg; } }} alt={p.title} /><div><h3>{p.title}</h3>
        <p>Розмір: {p.size || 'Не вказано'}</p>
        {Object.entries(p.characteristics).map(([key, value]) => <small key={key}>{value} · </small>)}
        <p>{p.price} грн</p>
      </div>
      <div className="cart-item__quantity">
        <button disabled={p.quantity <= 1} onClick={() => changeQuantity(p.id, p.size, -1)}>−</button>
        <span>{p.quantity}</span><button onClick={() => changeQuantity(p.id, p.size, 1)}>+</button>
      </div>
      <button onClick={() => removeFromCart(p.id, p.size)}>Видалити</button>
    </div>)}
    {!!products.length && <form className="promo-form" onSubmit={apply}>
      <label>Промокод <input value={code} onChange={e => setCode(e.target.value)} placeholder="Введіть код" /></label>
      <button>Застосувати</button><p role="status">{message}</p>
    </form>}
    <p>Товари: {subtotal} грн</p><p>Знижка: {discount} грн</p>
    <h2 className="cart-total">Разом: {subtotal - discount} грн</h2>
    <Link className="ggg" to="/Shop">До товарів</Link>
    {!!products.length && <Link className="ggg" to="/Checkout">Оформити замовлення</Link>}
  </div>;
}
