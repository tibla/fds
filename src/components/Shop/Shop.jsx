import { useState } from 'react';
import Card from '../Card/Card';
import clothes from '../../data';
import './Shop.css';
export default function Shop({ addToCart }) {
  const [category, setCategory] = useState('Всі');
  const [search, setSearch] = useState('');
  const [price, setPrice] = useState('all');
  const categories = ['Всі', ...new Set(clothes.map(p => p.category))];
  const products = clothes.filter(p => (category === 'Всі' || p.category === category)
    && p.title.toLowerCase().includes(search.toLowerCase())
    && (price === 'all' || (price === 'low' && p.price <= 500)
      || (price === 'mid' && p.price > 500 && p.price <= 1000) || (price === 'high' && p.price > 1000)));
  return <div className="page shop"><h1>ТОВАРИ</h1>
    <div className="filters"><input placeholder="Пошук одягу..." value={search} onChange={e => setSearch(e.target.value)} /></div>
    <div className="category-filters">{categories.map(c => <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>{c}</button>)}</div>
    <div className="price-filters">{[['all','Всі ціни'],['low','До 500 грн'],['mid','500–1000 грн'],['high','Понад 1000 грн']].map(([v,t]) =>
      <button key={v} className={price === v ? 'active' : ''} onClick={() => setPrice(v)}>{t}</button>)}</div>
    <div className="product-grid">{products.map(p => <Card key={p.id} product={p} addToCart={addToCart} />)}</div>
    {!products.length && <p>Товарів не знайдено</p>}
  </div>;
}