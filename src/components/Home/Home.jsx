import { Link } from 'react-router-dom';
import Card from '../Card/Card';
import clothes from '../../data';
import './Home.css';

export default function Home({ addToCart }) {
  return <div className="page home">
    <section className="hero">
      <div className="hero_content">
        <h1>СТИЛЬНИЙ ОДЯГ<br />НА КОЖЕН ДЕНЬ</h1>
        <p>Сучасні колекції для тих, хто цінує комфорт і стиль.</p>
        <Link to="/Shop" className="btn">Перейти до товарів →</Link>
      </div>
    </section>
    <section className="brands"><span>NIKE</span><span>adidas</span><span>PUMA</span><span>ZARA</span><span>H&M</span></section>
    <h2 className="catalog-title">Каталог товарів</h2>
    <div className="product-grid">{clothes.map(product => <Card key={product.id} product={product} addToCart={addToCart} />)}</div>
  </div>;
}
