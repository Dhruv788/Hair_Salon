import { useState, useEffect } from 'react';
import { Users, Search, Mail, Calendar, Eye, X, ShoppingBag, History } from 'lucide-react';
import { getAllDocuments, queryDocuments } from '../../firebase/firestore-rest';

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);
  const [clientHistory, setClientHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const result = await getAllDocuments('users');
        setClients(result.filter(u => u.role === 'user' || !u.role));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const viewHistory = async (client) => {
    setSelectedClient(client);
    setHistoryLoading(true);
    setClientHistory([]);
    try {
      // Fetch both orders/bookings for this client
      // We'll search by email as it's the most reliable unique identifier across local/fb
      const [orders, bookings] = await Promise.all([
        queryDocuments('orders', 'userEmail', client.email),
        queryDocuments('bookings', 'phone', client.phone) // or phone if email missing
      ]);
      
      const merged = [
        ...orders.map(o => ({ ...o, type: 'Order' })),
        ...bookings.map(b => ({ ...b, type: 'Booking' }))
      ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      setClientHistory(merged);
    } catch (err) {
      console.error(err);
    } finally {
      setHistoryLoading(false);
    }
  };

  const filtered = clients.filter(c => 
    c.name?.toLowerCase().includes(search.toLowerCase()) || 
    c.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pb-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-4xl text-primary-900">Client CRM</h1>
        <div className="relative w-64 md:w-80">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-300" />
          <input
            type="text"
            placeholder="Search clients..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white border border-primary-100 text-primary-900 pl-10 pr-4 py-2.5 font-sans text-xs focus:outline-none focus:border-primary-900"
          />
        </div>
      </div>

      <div className="bg-white border border-primary-100 overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-primary-400 italic">
            <div className="w-8 h-8 border-2 border-primary-900 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            Loading clients...
          </div>
        ) : (
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-primary-50 bg-primary-50/50">
                {['Client Name', 'Email / Phone', 'Joined On', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-6 py-4 font-sans text-[10px] uppercase tracking-widest text-primary-900 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(client => (
                <tr key={client.id} className="border-b border-primary-50 hover:bg-primary-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-primary-900 text-white rounded-sm flex items-center justify-center font-display text-lg">
                        {(client.name || client.email)[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-sans text-sm font-bold text-primary-900">{client.name || 'Unnamed Client'}</p>
                        <p className="font-sans text-[10px] text-primary-400 uppercase tracking-wider">{client.isLocal ? 'Local Auth' : 'Firebase'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-sans text-xs text-primary-900 font-medium">{client.email}</p>
                    <p className="font-sans text-[10px] text-primary-400 mt-1">{client.phone || 'No phone'}</p>
                  </td>
                  <td className="px-6 py-4 font-sans text-xs text-primary-600">
                    {client.createdAt ? new Date(client.createdAt).toLocaleDateString('en-IN') : '—'}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-emerald-50 text-emerald-600 text-[10px] px-2 py-1 uppercase font-bold tracking-widest">Active</span>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => viewHistory(client)}
                      className="p-2 text-primary-400 hover:text-primary-900 hover:bg-white border border-transparent hover:border-primary-100 transition-all rounded-sm flex items-center gap-2 group"
                    >
                      <Eye size={16} />
                      <span className="font-sans text-[10px] uppercase tracking-widest font-bold hidden group-hover:inline">History</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* History Modal */}
      {selectedClient && (
        <div className="fixed inset-0 bg-primary-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl overflow-hidden border border-primary-100">
            <div className="p-6 border-b border-primary-50 flex justify-between items-center bg-primary-50">
              <div>
                <h2 className="font-display text-2xl text-primary-900">Purchase History</h2>
                <p className="font-sans text-xs text-primary-400 mt-1">Showing activity for <span className="text-primary-900 font-bold">{selectedClient.name}</span></p>
              </div>
              <button onClick={() => setSelectedClient(null)} className="p-2 hover:bg-white text-primary-400 hover:text-primary-900 transition-colors"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {historyLoading ? (
                <div className="py-20 text-center"><Loader2 size={24} className="animate-spin mx-auto text-primary-900" /></div>
              ) : clientHistory.length === 0 ? (
                <div className="py-20 text-center text-primary-300 italic">
                  <History size={32} className="mx-auto mb-3 opacity-20" />
                  <p className="font-sans text-sm">No bookings or orders found for this client.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {clientHistory.map((item, idx) => (
                    <div key={idx} className="border border-primary-50 p-4 flex justify-between items-start hover:border-primary-900 transition-colors">
                      <div className="flex gap-4">
                        <div className={`p-2.5 rounded-sm ${item.type === 'Order' ? 'bg-emerald-50 text-emerald-600' : 'bg-violet-50 text-violet-600'}`}>
                          {item.type === 'Order' ? <ShoppingBag size={20} /> : <Calendar size={20} />}
                        </div>
                        <div>
                          <p className="font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">{item.type} • #{item.id?.slice(-6).toUpperCase()}</p>
                          <h4 className="font-sans text-sm font-bold text-primary-900">
                            {item.type === 'Order' 
                              ? `${item.items?.length || 0} Products Purchased` 
                              : item.service || 'Salon Service'}
                          </h4>
                          <p className="font-sans text-xs text-primary-500 mt-1 italic">
                            {new Date(item.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-sans text-sm font-bold text-primary-900">₹{(item.total || item.paymentAmount || 0).toLocaleString('en-IN')}</p>
                        <span className="text-[9px] uppercase tracking-widest font-bold text-emerald-600">{item.status || 'Confirmed'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { Loader2 } from 'lucide-react';
