import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import clothes from '../../data';
import './ProductDetails.css';

export default function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const product = clothes.find(p => p.id === Number(id));
  const [size, setSize] = useState('');
  const [added, setAdded] = useState(false);
  if (!product) return <section className="page">Товар не знайдено <Link to="/Shop">До каталогу</Link></section>;
  const labels = { material: 'Матеріал', color: 'Колір', season: 'Сезон', style: 'Стиль', country: 'Країна' };
  return <section className="product-details">
    <Link to="/Shop" className="back-link">← Назад до каталогу</Link>
    <div className="product-details__grid">
      <div className="product-details__image-box"><img src={product.img} onError={e => { if (!e.currentTarget.dataset.fallback) { e.currentTarget.dataset.fallback = "1"; e.currentTarget.src = product.localImg; } }} alt={product.title} /></div>
      <div className="product-details__info">
        <p className="product-details__category">{product.category}</p><h1>{product.title}</h1>
        <p className="product-details__price">{product.price} грн</p>
        <p className="product-details__description">{product.description}</p>
        <div className="product-details__sizes"><p>Розмір:</p><div className="size-list">
          {product.sizes.map(s => <button key={s} className={'size-btn ' + (size === s ? 'active' : '')}
            aria-pressed={size === s} onClick={() => { setSize(s); setAdded(false); }}>{s}</button>)}
        </div></div>
        <button className="add-to-cart-btn" disabled={!size} onClick={() => { addToCart(product, size); setAdded(true); }}>Додати в кошик</button>
        {added && <p role="status">Додано до кошика</p>}
        <div className="product-details__specs"><h2>Характеристики</h2>
          <table className="specs-table"><tbody>{Object.entries(product.characteristics).map(([k,v]) =>
            <tr key={k}><th>{labels[k]}</th><td>{v}</td></tr>)}</tbody></table>
        </div>
      </div>
    </div>
  </section>;
}
