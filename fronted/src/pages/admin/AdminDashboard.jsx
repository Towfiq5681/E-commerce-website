import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useAuth } from '../../context/AuthContext';
import { apiUrl } from '../../config/api';

export default function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(()=>{
    (async ()=>{
      try {
        const res = await fetch(apiUrl('/api/admin/stats'), { headers: { authToken: token }});
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to fetch stats');
        setStats(data);
      } catch (err) { setError(err.message); }
    })();
  }, [token]);

  return (
    <div>
      <Header />
      <section className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>
        
        {error && <div className="mb-4 p-4 bg-red-50 border-2 border-red-300 rounded-lg text-red-700">{error}</div>}
        
        {/* Statistics Cards */}
        {!stats ? (
          <div className="text-center py-10 text-gray-600">Loading statistics...</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            <div className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg">
              <div className="text-4xl mb-2">👥</div>
              <div className="text-3xl font-bold mb-1">{stats.totalUsers}</div>
              <div className="text-blue-100">Total Users</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-lg">
              <div className="text-4xl mb-2">📦</div>
              <div className="text-3xl font-bold mb-1">{stats.totalProducts}</div>
              <div className="text-green-100">Products</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl shadow-lg">
              <div className="text-4xl mb-2">🛒</div>
              <div className="text-3xl font-bold mb-1">{stats.totalOrders}</div>
              <div className="text-purple-100">Total Orders</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl shadow-lg">
              <div className="text-4xl mb-2">💰</div>
              <div className="text-3xl font-bold mb-1">₹{stats.totalSales.toFixed(2)}</div>
              <div className="text-orange-100">Total Sales</div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link to="/admin/orders" className="block p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg transition-all group">
              <div className="flex items-center gap-4">
                <div className="text-5xl">📋</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600">Manage Orders</h3>
                  <p className="text-gray-600 text-sm">View and update order status</p>
                </div>
              </div>
            </Link>

            <Link to="/admin/products" className="block p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-green-500 hover:shadow-lg transition-all group">
              <div className="flex items-center gap-4">
                <div className="text-5xl">🎨</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-green-600">Manage Products</h3>
                  <p className="text-gray-600 text-sm">Add, edit, or remove products</p>
                </div>
              </div>
            </Link>

            <Link to="/admin/users" className="block p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:shadow-lg transition-all group">
              <div className="flex items-center gap-4">
                <div className="text-5xl">👤</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-purple-600">Manage Users</h3>
                  <p className="text-gray-600 text-sm">View and manage user accounts</p>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Admin Menu */}
        <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Admin Menu</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/admin/orders" className="flex items-center gap-3 p-4 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-gray-200">
              <span className="text-2xl">🚚</span>
              <span className="font-semibold text-gray-700">Orders Management</span>
            </Link>
            <Link to="/admin/products" className="flex items-center gap-3 p-4 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-gray-200">
              <span className="text-2xl">📦</span>
              <span className="font-semibold text-gray-700">Product List</span>
            </Link>
            <Link to="/admin/products/new" className="flex items-center gap-3 p-4 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-gray-200">
              <span className="text-2xl">➕</span>
              <span className="font-semibold text-gray-700">Add New Product</span>
            </Link>
            <Link to="/admin/users" className="flex items-center gap-3 p-4 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-gray-200">
              <span className="text-2xl">👥</span>
              <span className="font-semibold text-gray-700">User Management</span>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
