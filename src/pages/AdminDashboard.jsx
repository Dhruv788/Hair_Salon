// src/pages/AdminDashboard.jsx
import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import {
  LogOut, Scissors, Users, Calendar, Clock,
  Search, Filter, RefreshCw, CheckCircle, XCircle,
  Download, Eye, Trash2, TrendingUp, Phone
} from 'lucide-react';
import { sampleBookings } from '../data/dummyData';
import logo from '../assets/logo.png';

const STATUS_STYLES = {
  confirmed: 'bg-green-50 text-green-600 border border-green-100',
  pending:   'bg-amber-50 text-amber-600 border border-amber-100',
  cancelled: 'bg-red-50 text-red-600 border border-red-100',
};

function StatCard({ label, value, icon: Icon, color, sub }) {
  return (
    <div className="bg-white border border-primary-100 p-5 hover:border-primary-900 transition-colors duration-300">
      <div className="flex items-center justify-between mb-3">
        <span className="font-sans text-[10px] text-primary-400 uppercase tracking-widest font-bold">{label}</span>
        <Icon size={16} className={color} />
      </div>
      <p className="font-display text-3xl text-primary-900">{value}</p>
      {sub && <p className="font-sans text-xs text-primary-400 mt-1 italic">{sub}</p>}
    </div>
  );
}

function BookingModal({ booking, onClose }) {
  if (!booking) return null;

  // Helper to safely render various value types (strings, timestamps, etc.)
  const renderValue = (val) => {
    if (!val) return 'N/A';
    if (typeof val === 'object') {
      // Handle Firebase Timestamp
      if (val.toDate && typeof val.toDate === 'function') {
        return val.toDate().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short'
        });
      }
      return JSON.stringify(val);
    }
    return val;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative bg-white border border-primary-100 w-full max-w-md p-8 z-10 animate-fade-up shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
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
            ['Payment ID', booking.paymentId],
            ['Booked On', booking.createdAt],

          ].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2.5 border-b border-primary-50 last:border-0">
              <span className="font-sans text-[10px] text-primary-300 uppercase tracking-widest font-bold">{k}</span>
              <span className={`font-sans text-sm ${k === 'Status' ? `px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLES[v] || STATUS_STYLES.pending}` : 'text-primary-900'}`}>
                {renderValue(v)}
              </span>
            </div>
          ))}
        </div>
        <a
          href={`tel:+91${booking.phone}`}
          className="mt-6 w-full bg-primary-900 text-white py-3 font-sans font-bold tracking-widest text-[10px] uppercase flex items-center justify-center gap-2 hover:bg-primary-800 transition-colors"
        >
          <Phone size={13} /> Call Client
        </a>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [usingDemo, setUsingDemo] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const fetchBookings = async () => {
    setLoading(true);
    // Check if Firebase is configured (db will be null/undefined if not)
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

  const handleLogout = async () => {
    try { await logout(); } catch {}
    navigate('/admin');
  };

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

  const exportCSV = () => {
    const rows = [
      ['Name', 'Phone', 'Service', 'Date', 'Time', 'Status'],
      ...filtered.map(b => [b.name, b.phone, b.service, b.date, b.time, b.status]),
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const a = document.createElement('a');
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    a.download = 'eminence-bookings.csv';
    a.click();
  };

  const today = new Date().toISOString().split('T')[0];

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    pending: bookings.filter(b => b.status === 'pending').length,
    today: bookings.filter(b => b.date === today).length,
    revenue: bookings.reduce((acc, b) => acc + (b.paymentAmount || (b.status === 'confirmed' ? 500 : 0)), 0),
  };


  // Service breakdown for mini chart
  const serviceCount = bookings.reduce((acc, b) => {
    const k = b.service?.split(' ').slice(0, 2).join(' ') || 'Other';
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});
  const topServices = Object.entries(serviceCount).sort((a, b) => b[1] - a[1]).slice(0, 4);

  const filtered = bookings.filter(b => {
    const matchSearch =
      b.name?.toLowerCase().includes(search.toLowerCase()) ||
      b.phone?.includes(search) ||
      b.service?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || b.status === filterStatus;
    const matchTab =
      activeTab === 'all' ||
      (activeTab === 'today' && b.date === today) ||
      (activeTab === 'pending' && b.status === 'pending');
    return matchSearch && matchStatus && matchTab;
  });

  return (
    <div className="min-h-screen bg-white text-primary-900">
      {/* Header */}
      <header className="bg-white border-b border-primary-100 px-6 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src={logo} 
              alt="Eminence Logo" 
              className="h-7 w-auto"
            />
            <span className="font-sans text-[10px] text-primary-300 ml-2 hidden sm:inline tracking-widest uppercase font-bold">Admin Dashboard</span>
          </Link>
          <div className="flex items-center gap-5">
            <span className="font-sans text-xs text-primary-400 hidden md:block">
              {currentUser?.email || 'admin@eminence.com'}
            </span>
            <button onClick={handleLogout} className="flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-widest text-primary-300 hover:text-primary-900 transition-colors">
              <LogOut size={13} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Demo notice */}
        {usingDemo && (
          <div className="bg-primary-50 border border-primary-100 p-3.5 mb-6 flex items-center gap-3">
            <span className="font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold">
              📋 Demo mode — showing sample data. Update <code className="bg-primary-100 px-1 rounded text-primary-900">src/firebase/config.js</code> to connect to real Firestore.
            </span>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard label="Total Bookings" value={stats.total} icon={Calendar} color="text-primary-900" sub="All time" />
          <StatCard label="Confirmed" value={stats.confirmed} icon={CheckCircle} color="text-green-500" sub="Ready to serve" />
          <StatCard label="Pending" value={stats.pending} icon={Clock} color="text-amber-500" sub="Needs action" />
          <StatCard label="Today" value={stats.today} icon={Users} color="text-primary-900" sub={today} />
        </div>

        {/* Secondary row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Est. Revenue */}
          <div className="bg-primary-50 border border-primary-100 p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} className="text-primary-900" />
              <span className="font-sans text-[10px] text-primary-400 uppercase tracking-widest font-bold">Est. Revenue</span>
            </div>
            <p className="font-display text-3xl text-primary-900">₹{stats.revenue.toLocaleString('en-IN')}</p>
            <p className="font-sans text-xs text-primary-400 mt-1 italic">From confirmed bookings</p>
          </div>

          {/* Top Services mini chart */}
          <div className="md:col-span-2 bg-white border border-primary-100 p-5">
            <p className="font-sans text-[10px] text-primary-400 uppercase tracking-widest font-bold mb-4">Top Services</p>
            <div className="space-y-2.5">
              {topServices.map(([name, count]) => (
                <div key={name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-sans text-xs text-primary-900 font-bold">{name}</span>
                    <span className="font-sans text-xs text-primary-400">{count}</span>
                  </div>
                  <div className="h-1.5 bg-primary-50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-900 rounded-full transition-all duration-700"
                      style={{ width: `${(count / stats.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white border border-primary-100">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 p-5 border-b border-primary-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-display text-xl text-primary-900">Bookings</h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-300" />
                  <input
                    type="text"
                    placeholder="Search name, phone, service..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="bg-primary-50 border border-primary-100 text-primary-900 pl-9 pr-3 py-2 font-sans text-xs focus:outline-none focus:border-primary-900 transition-colors placeholder-primary-300 w-52"
                  />
                </div>
                <div className="relative">
                  <Filter size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-300" />
                  <select
                    value={filterStatus}
                    onChange={e => setFilterStatus(e.target.value)}
                    className="bg-primary-50 border border-primary-100 text-primary-900 pl-9 pr-4 py-2 font-sans text-xs focus:outline-none focus:border-primary-900 transition-colors appearance-none"
                  >
                    <option value="all" className="bg-white">All Status</option>
                    <option value="pending" className="bg-white">Pending</option>
                    <option value="confirmed" className="bg-white">Confirmed</option>
                    <option value="cancelled" className="bg-white">Cancelled</option>
                  </select>
                </div>
                <button onClick={fetchBookings} className="p-2 border border-primary-100 text-primary-300 hover:text-primary-900 hover:border-primary-900 transition-colors" title="Refresh">
                  <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
                </button>
                <button onClick={exportCSV} className="p-2 border border-primary-100 text-primary-300 hover:text-primary-900 hover:border-primary-900 transition-colors" title="Export CSV">
                  <Download size={13} />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1">
              {[
                { id: 'all', label: `All (${bookings.length})` },
                { id: 'today', label: `Today (${stats.today})` },
                { id: 'pending', label: `Pending (${stats.pending})` },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`font-sans text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 transition-colors duration-200 border ${
                    activeTab === tab.id
                      ? 'bg-primary-900 border-primary-900 text-white'
                      : 'text-primary-300 hover:text-primary-900 border-primary-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="py-20 text-center">
              <div className="w-8 h-8 border-2 border-primary-100 border-t-primary-900 rounded-full animate-spin mx-auto mb-3" />
              <p className="font-sans text-xs text-primary-400 italic">Loading bookings...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-display text-xl text-primary-200 mb-2 font-bold uppercase tracking-widest">No bookings found</p>
              <p className="font-sans text-xs text-primary-300">Try adjusting your search or filter</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-primary-50">
                    {['#', 'Client', 'Phone', 'Service', 'Date & Time', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3.5 font-sans text-[10px] tracking-[0.2em] uppercase text-primary-300 font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b, i) => (
                    <tr key={b.id} className="border-b border-primary-50 hover:bg-primary-50 transition-colors group">
                      <td className="px-5 py-4 font-sans text-xs text-primary-200">{i + 1}</td>
                      <td className="px-5 py-4">
                        <p className="font-sans text-sm text-primary-900 font-bold">{b.name}</p>
                      </td>
                      <td className="px-5 py-4">
                        <a href={`tel:+91${b.phone}`} className="font-sans text-sm text-primary-400 hover:text-primary-900 transition-colors flex items-center gap-1">
                          {b.phone}
                        </a>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-sans text-sm text-primary-600">{b.service}</span>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-sans text-sm text-primary-900 font-bold">{b.date}</p>
                        <p className="font-sans text-xs text-primary-400 italic">{b.time}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 ${STATUS_STYLES[b.status] || STATUS_STYLES.pending}`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setSelectedBooking(b)}
                            className="p-1.5 text-primary-300 hover:text-primary-900 hover:bg-primary-50 transition-colors"
                            title="View"
                          >
                            <Eye size={13} />
                          </button>
                          {b.status !== 'confirmed' && (
                            <button
                              onClick={() => updateStatus(b.id, 'confirmed')}
                              className="p-1.5 text-primary-300 hover:text-green-600 hover:bg-green-50 transition-colors"
                              title="Confirm"
                            >
                              <CheckCircle size={13} />
                            </button>
                          )}
                          {b.status !== 'cancelled' && (
                            <button
                              onClick={() => updateStatus(b.id, 'cancelled')}
                              className="p-1.5 text-primary-300 hover:text-red-600 hover:bg-red-50 transition-colors"
                              title="Cancel"
                            >
                              <XCircle size={13} />
                            </button>
                          )}
                          <button
                            onClick={() => deleteBooking(b.id)}
                            className="p-1.5 text-primary-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer */}
          <div className="px-5 py-3 border-t border-primary-100 flex items-center justify-between">
            <p className="font-sans text-[10px] text-primary-300 uppercase tracking-widest font-bold">
              Showing {filtered.length} of {bookings.length} bookings
            </p>
            <button onClick={exportCSV} className="font-sans text-[10px] text-primary-400 hover:text-primary-900 transition-colors flex items-center gap-1 font-bold uppercase tracking-widest">
              <Download size={11} /> Export CSV
            </button>
          </div>
        </div>
      </main>

      {/* Booking Detail Modal */}
      <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
    </div>
  );
}
