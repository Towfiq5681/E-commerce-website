import React, { useEffect, useState } from 'react';
import './ShopPage.css';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { apiUrl } from '../config/api';

function ShopPage() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const navigate = useNavigate();

  async function load() {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (q) params.append('q', q);
      if (category) params.append('category', category);
  if (sort) params.append('sort', sort);
  if (minPrice) params.append('minPrice', minPrice);
  if (maxPrice) params.append('maxPrice', maxPrice);
      const res = await fetch(apiUrl(`/api/products?${params.toString()}`));
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load products');
      setProducts(data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  useEffect(()=>{ load(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <header className="shop-header">
        <div className="navmenu">
          <Link to="/">
            <button style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '10px 20px', 
              backgroundColor: '#2563eb', 
              color: 'white', 
              fontWeight: '600', 
              borderRadius: '8px', 
              border: 'none',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1d4ed8';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#2563eb';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            }}>
              <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back
            </button>
          </Link>
        </div>
      </header>

      <section className="trending-product" id="trending" style={{ paddingTop: '100px' }}>
        <div className="center-text">
          <h2>Our <span>Products</span></h2>
        </div>
        <div className="max-w-6xl mx-auto p-4">
          <div className="grid md:grid-cols-6 gap-4 items-end">
            <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search by name" className="p-2 border rounded md:col-span-2" />
            <select value={category} onChange={(e)=>setCategory(e.target.value)} className="p-2 border rounded">
              <option value="">All categories</option>
              <option value="pottery">Pottery</option>
              <option value="textiles">Textiles</option>
              <option value="jewelry">Jewelry</option>
            </select>
            <select value={sort} onChange={(e)=>setSort(e.target.value)} className="p-2 border rounded">
              <option value="">Sort</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Top Rated</option>
            </select>
            <input value={minPrice} onChange={(e)=>setMinPrice(e.target.value)} placeholder="Min Price" className="p-2 border rounded" />
            <input value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} placeholder="Max Price" className="p-2 border rounded" />
            <button onClick={load} className="px-3 py-2 bg-blue-600 text-white rounded md:col-span-6">Apply Filters</button>
          </div>
        </div>

        <div className="products">
          {loading && <div>Loading...</div>}
          {error && <div className="text-red-600">{error}</div>}
          {!loading && !products.length && <div>No products found.</div>}
          {products.map((p) => (
            <div key={p._id} onClick={()=>navigate(`/product/${p._id}`)} style={{ cursor:'pointer' }}>
              <ProductCard
                img={p.imageUrl || '/Images/placeholder.png'}
                title={p.name}
                price={`₹${p.price.toFixed(2)}`}
                tag={p.averageRating ? `⭐ ${p.averageRating}` : null}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default ShopPage;