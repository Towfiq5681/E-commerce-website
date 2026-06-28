import React, { useEffect, useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useAuth } from '../../context/AuthContext';
import { apiUrl } from '../../config/api';
import { Link } from 'react-router-dom';

export default function ProductList() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  async function load() {
    try {
      const res = await fetch(apiUrl('/api/products'));
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load products');
      setProducts(data);
    } catch (err) { setError(err.message); }
  }

  useEffect(()=>{ load(); }, []);

  async function remove(id) {
    if (!confirm('Delete this product?')) return;
    const res = await fetch(apiUrl(`/api/products/${id}`), { method: 'DELETE', headers: { authToken: token }});
    if (res.ok) load();
  }

  return (
    <div>
      <Header />
      <section className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Products</h1>
          <Link to="/admin/products/new" className="px-3 py-2 bg-blue-600 text-white rounded">Add Product</Link>
        </div>
        {error && <div className="text-red-600">{error}</div>}
        <div className="overflow-x-auto">
          <table className="min-w-full text-left border">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Category</th>
                <th className="p-2 border">Price</th>
                <th className="p-2 border">Stock</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td className="p-2 border">{p.name}</td>
                  <td className="p-2 border">{p.category}</td>
                  <td className="p-2 border">${p.price.toFixed(2)}</td>
                  <td className="p-2 border">{p.stock}</td>
                  <td className="p-2 border space-x-3">
                    <button onClick={()=>remove(p._id)} className="text-red-600">Delete</button>
                    <Link to={`/admin/products/${p._id}`} className="text-blue-600">Edit</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Footer />
    </div>
  );
}
