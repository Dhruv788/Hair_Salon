import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Heart, LogOut, Printer } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { queryDocuments } from '../firebase/firestore-rest';

export default function UserProfile() {
  const { currentUser, logout } = useAuth();
  const { wishlist, toggleWishlist } = useShop();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      setLoading(true);
      try {
        const result = await queryDocuments('orders', 'userId', currentUser.uid);
        setOrders(result);
      } catch (error) {
        console.error('Could not fetch orders:', error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const printInvoice = (order) => {
    const items = order.items || [];
    const total = order.total || 0;
    const invNo = order.id?.slice(-8).toUpperCase();
    const date  = new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
    const rows  = items.map(it => `<tr style="border-bottom:1px solid #eee"><td style="padding:10px 8px">${it.name}</td><td style="padding:10px 8px;text-align:center">${it.quantity}</td><td style="padding:10px 8px;text-align:right">₹${it.price?.toLocaleString('en-IN')}</td><td style="padding:10px 8px;text-align:right;font-weight:bold">₹${((it.price||0)*(it.quantity||1)).toLocaleString('en-IN')}</td></tr>`).join('');
    const html = `<!DOCTYPE html><html><head><title>Invoice #${invNo}</title><style>body{font-family:sans-serif;padding:40px;color:#1a1a1a}h1{font-size:40px;letter-spacing:4px;margin:0}table{width:100%;border-collapse:collapse;margin:24px 0}th{background:#f5f5f5;padding:10px 8px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:1px}</style></head><body><div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:32px"><div><h1>INVOICE</h1><p style="color:#999;font-size:12px;margin:4px 0">#${invNo}</p></div><div style="text-align:right"><p style="font-weight:bold;margin:0">Eminence Salon</p><p style="color:#999;font-size:12px">Mumbai, India</p></div></div><div style="display:flex;justify-content:space-between;border-top:1px solid #eee;border-bottom:1px solid #eee;padding:16px 0;margin-bottom:24px"><div><p style="font-size:11px;color:#999;text-transform:uppercase;letter-spacing:1px;margin:0 0 4px">Bill To</p><p style="font-weight:bold;margin:0">${currentUser.name || currentUser.email}</p></div><div style="text-align:right"><p style="font-size:11px;color:#999;text-transform:uppercase;letter-spacing:1px;margin:0 0 4px">Date</p><p style="margin:0">${date}</p></div></div><table><thead><tr><th>Description</th><th style="text-align:center">Qty</th><th style="text-align:right">Price</th><th style="text-align:right">Total</th></tr></thead><tbody>${rows}</tbody></table><div style="display:flex;justify-content:flex-end"><div style="width:240px"><div style="display:flex;justify-content:space-between;border-top:2px solid #1a1a1a;padding-top:12px;font-weight:bold;font-size:16px"><span>Grand Total</span><span>₹${total.toLocaleString('en-IN')}</span></div></div></div></body></html>`;
    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
    w.print();
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-1/4 border border-primary-100 bg-white p-6 self-start">
          <div className="text-center mb-8 border-b border-primary-50 pb-6">
            <div className="w-20 h-20 bg-primary-50 text-primary-900 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-display">
              {currentUser.name ? currentUser.name[0].toUpperCase() : currentUser.email[0].toUpperCase()}
            </div>
            <h2 className="font-sans text-lg font-bold text-primary-900">{currentUser.name || 'User'}</h2>
            <p className="font-sans text-xs text-primary-400">{currentUser.email}</p>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-4 py-3 font-sans text-xs uppercase tracking-widest font-bold transition-colors ${activeTab === 'orders' ? 'bg-primary-50 text-primary-900' : 'text-primary-400 hover:bg-primary-50 hover:text-primary-900'}`}
            >
              <Package size={16} /> Orders
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`w-full flex items-center gap-3 px-4 py-3 font-sans text-xs uppercase tracking-widest font-bold transition-colors ${activeTab === 'wishlist' ? 'bg-primary-50 text-primary-900' : 'text-primary-400 hover:bg-primary-50 hover:text-primary-900'}`}
            >
              <Heart size={16} /> Wishlist
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-500 font-sans text-xs uppercase tracking-widest font-bold hover:bg-red-50 transition-colors mt-8"
            >
              <LogOut size={16} /> Logout
            </button>
          </nav>
        </div>

        {/* content */}
        <div className="w-full md:w-3/4">
          {activeTab === 'orders' && (
            <div>
              <h3 className="font-display text-2xl text-primary-900 mb-6">Order History</h3>
              {loading ? (
                <p className="font-sans text-primary-400 italic">Loading orders...</p>
              ) : orders.length === 0 ? (
                <div className="border border-primary-100 bg-white p-8 text-center">
                  <Package size={32} className="mx-auto text-primary-200 mb-4" />
                  <p className="font-sans text-primary-400">You haven't placed any orders yet.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map(order => (
                    <div key={order.id} className="border border-primary-100 bg-white p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-primary-50 pb-4 mb-4 gap-4">
                        <div>
                          <p className="font-sans text-xs text-primary-400 mb-1">Order #{order.id.slice(-6)}</p>
                          <p className="font-sans text-sm text-primary-900 font-bold">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="font-sans text-xs text-primary-400 mb-1">Total</p>
                            <p className="font-sans text-sm text-primary-900 font-bold">₹{order.total.toLocaleString('en-IN')}</p>
                          </div>
                          <div>
                            <span className={`px-3 py-1 font-sans text-[10px] uppercase font-bold tracking-widest ${
                              order.status === 'delivered' ? 'bg-green-50 text-green-600' :
                              order.status === 'pending' ? 'bg-amber-50 text-amber-600' :
                              'bg-primary-50 text-primary-600'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center">
                            <span className="font-sans text-sm text-primary-600">{item.quantity}x {item.name}</span>
                            <span className="font-sans text-sm text-primary-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-primary-50 flex justify-end">
                        <button
                          onClick={() => printInvoice(order)}
                          className="flex items-center gap-2 text-primary-900 border border-primary-200 px-4 py-2 font-sans text-[10px] uppercase tracking-widest font-bold hover:bg-primary-50 transition-colors"
                        >
                          <Printer size={13} /> Download Invoice
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div>
              <h3 className="font-display text-2xl text-primary-900 mb-6">Your Wishlist</h3>
              {wishlist.length === 0 ? (
                <div className="border border-primary-100 bg-white p-8 text-center">
                  <Heart size={32} className="mx-auto text-primary-200 mb-4" />
                  <p className="font-sans text-primary-400">Your wishlist is empty.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {wishlist.map(product => (
                    <div key={product.id} className="border border-primary-100 bg-white group">
                      <div className="aspect-square bg-primary-50 p-4 relative">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        <button
                          onClick={() => toggleWishlist(product)}
                          className="absolute top-2 right-2 p-2 bg-white rounded-full shadow text-red-500 hover:bg-primary-50"
                        >
                          <Heart size={14} className="fill-red-500" />
                        </button>
                      </div>
                      <div className="p-4">
                        <h4 className="font-sans text-sm font-bold text-primary-900 line-clamp-1">{product.name}</h4>
                        <p className="font-sans text-sm text-primary-600 mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
