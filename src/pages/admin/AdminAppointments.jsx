import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { Search, Filter, RefreshCw, CheckCircle, XCircle, Download, Eye, Trash2, Phone } from 'lucide-react';
import { sampleBookings } from '../../data/dummyData';

const STATUS_STYLES = {
  confirmed: 'bg-green-50 text-green-600 border border-green-100',
  pending:   'bg-amber-50 text-amber-600 border border-amber-100',
  cancelled: 'bg-red-50 text-red-600 border border-red-100',
};

function BookingModal({ booking, onClose }) {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative bg-white border border-primary-100 w-full max-w-md p-8 z-10 shadow-2xl" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-primary-300 hover:text-primary-900 transition-colors">
          <XCircle size={18} />
        </button>
        <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary-400 mb-1 font-bold">Booking Detail</p>
        <h3 className="font-display text-2xl text-primary-900 mb-5">{booking.name}</h3>
        <div className="space-y-3">
          {[
            ['Service', booking.service],
            ['Phone', booking.phone],
            ['Date', booking.date],
            ['Time', booking.time],
            ['Status', booking.status],
            ['Payment ID', booking.paymentId || 'N/A'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2.5 border-b border-primary-50 last:border-0">
              <span className="font-sans text-[10px] text-primary-300 uppercase tracking-widest font-bold">{k}</span>
              <span className={`font-sans text-sm gap-2 ${k === 'Status' ? `px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLES[v] || STATUS_STYLES.pending}` : 'text-primary-900'}`}>
                {v}
              </span>
            </div>
          ))}
        </div>
        <a href={`tel:+91${booking.phone}`} className="mt-6 w-full bg-primary-900 text-white py-3 font-sans font-bold tracking-widest text-[10px] uppercase flex items-center justify-center gap-2 hover:bg-primary-800 transition-colors">
          <Phone size={13} /> Call Client
        </a>
      </div>
    </div>
  );
}

export default function AdminAppointments() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [usingDemo, setUsingDemo] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const fetchBookings = async () => {
    setLoading(true);
    if (!db) {
      setBookings(sampleBookings);
      setUsingDemo(true);
      setLoading(false);
      return;
    }
    try {
      const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      if (snap.empty) {
        setBookings(sampleBookings);
        setUsingDemo(true);
      } else {
        setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        setUsingDemo(false);
      }
    } catch {
      setBookings(sampleBookings);
      setUsingDemo(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const updateStatus = async (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    if (!usingDemo) {
      try { await updateDoc(doc(db, 'bookings', id), { status }); } catch {}
    }
  };

  const deleteBooking = async (id) => {
    if (!confirm('Delete this booking?')) return;
    setBookings(prev => prev.filter(b => b.id !== id));
    if (!usingDemo) {
      try { await deleteDoc(doc(db, 'bookings', id)); } catch {}
    }
  };

  const filtered = bookings.filter(b => {
    const matchSearch =
      b.name?.toLowerCase().includes(search.toLowerCase()) ||
      b.phone?.includes(search) ||
      b.service?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || b.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <h1 className="font-display text-3xl text-primary-900 mb-8">Appointments</h1>
      
      {usingDemo && (
        <div className="bg-primary-50 border border-primary-100 p-3.5 mb-6 flex items-center gap-3">
          <span className="font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold">
            📋 Demo mode — showing sample data.
          </span>
        </div>
      )}

      <div className="bg-white border border-primary-100 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-primary-100">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-300" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-primary-50 border border-primary-100 text-primary-900 pl-9 pr-3 py-2 font-sans text-xs focus:outline-none focus:border-primary-900"
              />
            </div>
            <div className="relative">
              <Filter size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-300" />
              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
                className="bg-primary-50 border border-primary-100 text-primary-900 pl-9 pr-4 py-2 font-sans text-xs focus:outline-none focus:border-primary-900 appearance-none"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <button onClick={fetchBookings} className="p-2 border border-primary-100 text-primary-300 hover:text-primary-900 transition-colors">
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-primary-400 italic">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center text-primary-300">No appointments found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-primary-50">
                  {['Client', 'Service', 'Date', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3.5 font-sans text-[10px] tracking-[0.2em] uppercase text-primary-300 font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(b => (
                  <tr key={b.id} className="border-b border-primary-50 hover:bg-primary-50 transition-colors group">
                    <td className="px-5 py-4">
                      <p className="font-sans text-sm text-primary-900 font-bold">{b.name}</p>
                      <p className="font-sans text-xs text-primary-400">{b.phone}</p>
                    </td>
                    <td className="px-5 py-4 font-sans text-sm text-primary-600">{b.service}</td>
                    <td className="px-5 py-4">
                      <p className="font-sans text-sm text-primary-900 font-bold">{b.date}</p>
                      <p className="font-sans text-xs text-primary-400 italic">{b.time}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 ${STATUS_STYLES[b.status] || STATUS_STYLES.pending}`}>{b.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => setSelectedBooking(b)} className="p-1.5 text-primary-300 hover:text-primary-900"><Eye size={13} /></button>
                        {b.status !== 'confirmed' && <button onClick={() => updateStatus(b.id, 'confirmed')} className="p-1.5 text-primary-300 hover:text-green-600"><CheckCircle size={13} /></button>}
                        {b.status !== 'cancelled' && <button onClick={() => updateStatus(b.id, 'cancelled')} className="p-1.5 text-primary-300 hover:text-red-600"><XCircle size={13} /></button>}
                        <button onClick={() => deleteBooking(b.id)} className="p-1.5 text-primary-300 hover:text-red-500"><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
    </div>
  );
}
