import React, { useEffect, useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useAuth } from '../../context/AuthContext';
import { apiUrl } from '../../config/api';

export default function Orders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [updateMessage, setUpdateMessage] = useState('');

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/admin/orders'), { headers: { authToken: token }});
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load orders');
      setOrders(data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  useEffect(()=>{ load(); }, []);

  async function updateStatus(id, status) {
    try {
      const res = await fetch(apiUrl(`/api/admin/orders/${id}/status`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', authToken: token },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setUpdateMessage('Order status updated successfully!');
        setTimeout(() => setUpdateMessage(''), 3000);
        load();
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to update status');
      }
    } catch (err) {
      setError(err.message);
    }
  }

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'processing': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'shipped': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'delivered': return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div>
      <Header />
      <section className="p-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">All Orders Management</h1>
          <div className="text-sm text-gray-600">
            Total Orders: <span className="font-bold text-blue-600">{orders.length}</span>
          </div>
        </div>
        
        {updateMessage && (
          <div className="mb-4 p-4 bg-green-50 border-2 border-green-300 rounded-lg text-green-700 font-semibold">
            ✅ {updateMessage}
          </div>
        )}
        
        {error && <div className="mb-4 p-4 bg-red-50 border-2 border-red-300 rounded-lg text-red-700">{error}</div>}
        
        {loading ? (
          <div className="text-center py-10 text-gray-600">Loading orders...</div>
        ) : (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-10 text-gray-500">No orders found.</div>
            ) : (
              orders.map(o => (
                <div key={o._id} className="bg-white border-2 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  {/* Order Header */}
                  <div className="p-5 border-b bg-gray-50 rounded-t-xl">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-gray-800">Order #{o._id.slice(-8)}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border-2 ${getStatusColor(o.status)}`}>
                            {o.status?.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          Placed on: {new Date(o.createdAt).toLocaleString('en-IN')}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <select 
                          value={o.status} 
                          onChange={(e)=>updateStatus(o._id, e.target.value)} 
                          className="px-4 py-2 border-2 border-gray-300 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        
                        <button
                          onClick={() => setExpandedOrder(expandedOrder === o._id ? null : o._id)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                        >
                          {expandedOrder === o._id ? 'Hide Details' : 'View Details'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Order Details - Collapsible */}
                  {expandedOrder === o._id && (
                    <div className="p-5">
                      {/* Customer Information */}
                      <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="font-bold text-lg mb-3 text-blue-800 flex items-center gap-2">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                          </svg>
                          Customer Information
                        </h4>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <span className="text-sm text-gray-600">Name:</span>
                            <div className="font-semibold text-gray-800">{o.user?.name || 'N/A'}</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Email:</span>
                            <div className="font-semibold text-gray-800">{o.user?.email || 'N/A'}</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Phone:</span>
                            <div className="font-semibold text-gray-800">{o.shippingAddress?.phoneNumber || 'N/A'}</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Payment:</span>
                            <div className="font-semibold text-gray-800">{o.paymentMethod?.toUpperCase() || 'COD'}</div>
                          </div>
                        </div>
                      </div>

                      {/* Shipping Address */}
                      <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                        <h4 className="font-bold text-lg mb-3 text-green-800 flex items-center gap-2">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                          Shipping Address
                        </h4>
                        <div className="text-gray-800">
                          <div className="font-semibold">{o.shippingAddress?.name}</div>
                          <div>{o.shippingAddress?.address}</div>
                          <div>{o.shippingAddress?.city}, {o.shippingAddress?.zipCode}</div>
                        </div>
                      </div>

                      {/* Products Ordered */}
                      <div className="mb-4">
                        <h4 className="font-bold text-lg mb-3 text-gray-800 flex items-center gap-2">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                          </svg>
                          Products Ordered
                        </h4>
                        <div className="space-y-2">
                          {o.products.map((p,i)=> (
                            <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border">
                              <div className="flex items-center gap-3">
                                <img 
                                  src={p.product?.imageUrl || '/Images/placeholder.png'} 
                                  alt={p.product?.name} 
                                  className="w-16 h-16 object-cover rounded"
                                />
                                <div>
                                  <div className="font-semibold text-gray-800">{p.product?.name || 'Product'}</div>
                                  <div className="text-sm text-gray-600">Quantity: {p.quantity}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm text-gray-600">Price: ₹{p.price.toFixed(2)}</div>
                                <div className="font-bold text-gray-800">Total: ₹{(p.price*p.quantity).toFixed(2)}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order Total */}
                      <div className="flex justify-end pt-4 border-t-2">
                        <div className="text-right">
                          <div className="text-gray-600 mb-1">Total Amount</div>
                          <div className="text-2xl font-bold text-blue-600">₹{o.totalAmount.toFixed(2)}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
}
