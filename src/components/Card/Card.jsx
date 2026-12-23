import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Card.css';

export default function Card({ product, addToCart }) {
  const [size, setSize] = useState('');
  const [added, setAdded] = useState(false);
  function add() {
    if (!size) return;
    addToCart(product, size);
    setAdded(true);
  }
  return <article className="Card">
    <Link to={'/product/' + product.id}><img src={product.img} onError={e => { if (!e.currentTarget.dataset.fallback) { e.currentTarget.dataset.fallback = "1"; e.currentTarget.src = product.localImg; } }} alt={product.title} loading="lazy" /></Link>
    <small>{product.category}</small>
    <h2><Link to={'/product/' + product.id}>{product.title}</Link></h2>
    <p>{product.description}</p>
    <strong>{product.price} грн</strong>
    <label>Розмір
      <select value={size} onChange={e => { setSize(e.target.value); setAdded(false); }}>
        <option value="">Оберіть розмір</option>
        {product.sizes.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
    </label>
    <button disabled={!size} onClick={add}>Додати в кошик</button>
    {added && <small role="status">Додано до кошика</small>}
  </article>;
}
