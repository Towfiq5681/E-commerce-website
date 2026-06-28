import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiUrl } from '../config/api';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ReviewForm from '../components/ReviewForm';

export default function SingleProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        console.log('Fetching product with ID:', id);
        const res = await fetch(apiUrl(`/api/products/${id}`));
        console.log('Response status:', res.status);
        const data = await res.json();
        console.log('Response data:', data);
        if (!res.ok) throw new Error(data.error || 'Failed to fetch product');
        setProduct(data);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.message);
        // Auto redirect to shop after 3 seconds
        setTimeout(() => navigate('/shop'), 3000);
      } finally {
        setLoading(false);
      }
    })();
  }, [id, navigate]);

  function onReviewSubmitted(updated) {
    setProduct(updated);
  }

  if (loading) return (
    <div>
      <Header />
      <div className="p-8">Loading...</div>
      <Footer />
    </div>
  );
  
  if (error || !product) return (
    <div>
      <Header />
      <div className="p-8 text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Product not found</h1>
        <p className="text-gray-600 mb-2">
          {error || 'The product you are looking for does not exist or has been removed.'}
        </p>
        <p className="text-gray-500 mb-6 text-sm">
          Redirecting to shop in 3 seconds...
        </p>
        <button
          onClick={() => navigate('/shop')}
          className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Go to Shop
        </button>
      </div>
      <Footer />
    </div>
  );

  return (
    <div>
      <Header />
      <section className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <img src={product.imageUrl || '/Images/placeholder.png'} alt={product.name} className="w-full h-96 object-cover rounded" />
          <div>
            <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
            <div className="text-yellow-600 mb-2">⭐ {product.averageRating || 0}</div>
            <p className="text-gray-700 mb-4">{product.description}</p>
            <div className="text-3xl font-semibold mb-4">₹{product.price.toFixed(2)}</div>
            <div className="mb-4">Stock: {product.stock}</div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <input
                type="number"
                min="1"
                max={product.stock}
                value={qty}
                onChange={(e)=>setQty(Math.max(1, Number(e.target.value)))}
                className="w-24 p-2 border rounded"
              />
              <button
                disabled={product.stock <= 0}
                onClick={()=>addToCart(product, qty)}
                className="px-4 py-2 bg-green-600 disabled:opacity-50 text-white rounded"
              >Add to Cart</button>
              <button
                disabled={product.stock <= 0}
                onClick={()=>{ addToCart(product, qty || 1); navigate('/checkout'); }}
                className="px-4 py-2 bg-blue-600 disabled:opacity-50 text-white rounded"
              >Buy Now</button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-3">Customer Reviews</h2>
            <div className="space-y-3">
              {product.reviews?.length ? product.reviews.map(r => (
                <div key={r._id} className="p-3 border rounded">
                  <div className="font-medium">{r.user?.name || 'User'} - ⭐ {r.rating}</div>
                  <div className="text-gray-700">{r.comment}</div>
                </div>
              )) : <div className="text-gray-500">No reviews yet.</div>}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-3">Write a review</h2>
            <ReviewForm productId={product._id} onSubmitted={onReviewSubmitted} />
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
