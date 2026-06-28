import React, { useEffect, useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useAuth } from '../../context/AuthContext';
import { apiUrl } from '../../config/api';
import { useParams, useNavigate } from 'react-router-dom';

export default function EditProduct() {
  const { token } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', description:'', price:'', category:'', stock:'', imageUrl:'' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(()=> {
    (async () => {
      try {
        const res = await fetch(apiUrl(`/api/products/${id}`));
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load product');
        setForm({
          name: data.name,
          description: data.description,
          price: data.price,
          category: data.category,
          stock: data.stock,
          imageUrl: data.imageUrl || ''
        });
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    })();
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const res = await fetch(apiUrl(`/api/products/${id}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', authToken: token },
        body: JSON.stringify({ ...form, price: Number(form.price), stock: Number(form.stock) })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed');
      setSuccess('Product updated');
      setTimeout(()=> navigate('/admin/products'), 1000);
    } catch (err) { setError(err.message); }
  }

  if (loading) return <div><Header /><section className='p-6'>Loading...</section><Footer /></div>;

  return (
    <div>
      <Header />
      <section className='p-6 max-w-xl mx-auto'>
        <h1 className='text-2xl font-bold mb-4'>Edit Product</h1>
        {error && <div className='text-red-600 mb-2'>{error}</div>}
        {success && <div className='text-green-700 mb-2'>{success}</div>}
        <form onSubmit={submit} className='space-y-3'>
          {['name','description','category','imageUrl'].map(k => (
            <div key={k}>
              <label className='block text-sm font-medium mb-1'>{k}</label>
              <input className='w-full p-2 border rounded' value={form[k]} onChange={(e)=>setForm(f=>({...f,[k]:e.target.value}))} />
            </div>
          ))}
          <div>
            <label className='block text-sm font-medium mb-1'>price</label>
            <input type='number' className='w-full p-2 border rounded' value={form.price} onChange={(e)=>setForm(f=>({...f,price:e.target.value}))} />
          </div>
          <div>
            <label className='block text-sm font-medium mb-1'>stock</label>
            <input type='number' className='w-full p-2 border rounded' value={form.stock} onChange={(e)=>setForm(f=>({...f,stock:e.target.value}))} />
          </div>
          <button className='px-4 py-2 bg-blue-600 text-white rounded'>Save Changes</button>
        </form>
      </section>
      <Footer />
    </div>
  );
}
