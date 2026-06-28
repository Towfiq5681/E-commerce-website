import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard'; // Import the card
import './TrendingProducts.css';
import { apiUrl } from '../config/api';

// Keep data separate from presentation
// Fallback static data if API not reachable
const fallbackData = [
  { img: '/Images/bag1.jpg.jpg', title: 'Jute Handbag', price: 'Rs500-Rs600', tag: 'sale' },
  { img: '/Images/bag2.jpg.jpg', title: 'Shelf Ethnic Bohemian Handmade', price: 'Rs300-Rs480', tag: 'new' },
  { img: '/Images/bag3.jpg.jpg', title: 'Ladies Bag Banjara Handmade', price: 'Rs700-Rs850', tag: null },
  { img: '/Images/cloth1.jpg', title: 'Fancy Handmade Cardigan', price: 'Rs2000-Rs2500', tag: 'hot' }
];

function TrendingProducts() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true); setError('');
      try {
        const res = await fetch(apiUrl('/api/products?sort=rating_desc&limit=6'));
        if (!res.ok) throw new Error('Failed to load trending products');
        const data = await res.json();
        if (active) setItems(data);
      } catch (e) {
        if (active) { setError(e.message); setItems(fallbackData); }
      } finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, []);

  return (
    <section className="trending-product" id="trending">
      <div className="center-text">
        <h2>Our Trending <span>Products</span></h2>
      </div>
      <br />
      <br />
      <div className="products">
        {loading && <div>Loading...</div>}
        {error && <div className="text-red-600 text-sm mb-2">{error}</div>}
        {items.map((product, index) => (
          <div key={product._id || index} onClick={() => product._id && navigate(`/product/${product._id}`)} style={{ cursor: 'pointer' }}>
            <ProductCard
              img={product.imageUrl || product.img || '/Images/placeholder.png'}
              title={product.name || product.title}
              price={product.price ? `₹${product.price}` : product.price}
              tag={product.tag || (product.averageRating ? `⭐ ${product.averageRating}` : null)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrendingProducts;