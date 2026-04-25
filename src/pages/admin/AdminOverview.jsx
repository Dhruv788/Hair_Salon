import { useState, useEffect } from 'react';
import { Users, Calendar, TrendingUp, Clock, AlertTriangle, CheckCircle2, UserCheck, Package } from 'lucide-react';
import { getAllDocuments, addDocument, queryDocuments } from '../../firebase/firestore-rest';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AdminOverview() {
  const { currentUser } = useAuth();
  const toast = useToast();
  const [stats, setStats] = useState({ revenue: 0, bookings: 0, enquiries: 0, clients: 0 });
  const [lowStock, setLowStock] = useState([]);
  const [staff, setStaff] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      const [o, c, p, s, att] = await Promise.all([
        getAllDocuments('orders'),
        getAllDocuments('users'),
        getAllDocuments('products'),
        getAllDocuments('staff'),
        queryDocuments('attendance', 'date', today)
      ]);

      setStats({
        revenue: o.reduce((sum, ord) => sum + (ord.total || 0), 0),
        bookings: o.length,
        enquiries: 0, // In a real app, query 'contacts'
        clients: c.length
      });

      setLowStock(p.filter(prod => prod.stock < 5));
      setStaff(s);
      setAttendance(att);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleCheckIn = async (staffId, staffName) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      
      const attendanceData = {
        staffId,
        staffName,
        date: today,
        time,
        status: 'present',
        createdAt: new Date().toISOString()
      };

      await addDocument('attendance', attendanceData);
      setAttendance(prev => [...prev, attendanceData]);
      toast.success(`${staffName} checked in at ${time}`);
    } catch (e) {
      toast.error('Check-in failed');
    }
  };

  const isCheckedIn = (staffId) => attendance.some(a => a.staffId === staffId);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="w-8 h-8 border-2 border-primary-900 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="pb-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-4xl text-primary-900">Dashboard Overview</h1>
        <div className="text-right">
          <p className="font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold">Today is</p>
          <p className="font-sans text-sm text-primary-900 font-bold">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
      </div>
      
      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Revenue', value: `₹${stats.revenue.toLocaleString('en-IN')}`, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Total Bookings', value: stats.bookings, icon: Calendar, color: 'text-primary-900', bg: 'bg-primary-50' },
          { label: 'Active Clients', value: stats.clients, icon: Users, color: 'text-violet-500', bg: 'bg-violet-50' },
          { label: 'Alerts', value: lowStock.length, icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-primary-100 p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-primary-400">{stat.label}</span>
              <div className={`${stat.bg} p-2 rounded-sm`}><stat.icon size={18} className={stat.color} /></div>
            </div>
            <p className="font-display text-4xl text-primary-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Col: Attendance & Low Stock */}
        <div className="xl:col-span-2 space-y-8">
          
          {/* Quick Staff Attendance */}
          <div className="bg-white border border-primary-100">
            <div className="px-6 py-4 border-b border-primary-50 flex justify-between items-center">
              <h2 className="font-sans text-xs uppercase tracking-widest font-bold text-primary-900 flex items-center gap-2">
                <UserCheck size={16} className="text-primary-400" /> Staff Attendance (Today)
              </h2>
              <span className="font-sans text-[10px] text-primary-400 font-bold">{attendance.length} / {staff.length} Present</span>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {staff.map(s => {
                  const checked = isCheckedIn(s.id);
                  return (
                    <div key={s.id} className={`p-4 border ${checked ? 'border-emerald-100 bg-emerald-50/30' : 'border-primary-50 bg-primary-50/30'} flex justify-between items-center`}>
                      <div>
                        <p className="font-sans text-xs font-bold text-primary-900">{s.name}</p>
                        <p className="font-sans text-[10px] text-primary-400">{s.role}</p>
                      </div>
                      <button 
                        disabled={checked}
                        onClick={() => handleCheckIn(s.id, s.name)}
                        className={`p-2 rounded-full transition-colors ${checked ? 'text-emerald-500' : 'text-primary-300 hover:text-primary-900 bg-white shadow-sm'}`}
                      >
                        {checked ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                      </button>
                    </div>
                  );
                })}
                {staff.length === 0 && <p className="font-sans text-xs text-primary-300 italic col-span-full">No staff profiles found. Go to Staff section to add.</p>}
              </div>
            </div>
          </div>

          {/* Activity Placeholder */}
          <div className="bg-white border border-primary-100 p-8 h-64 flex flex-col items-center justify-center text-center">
            <TrendingUp size={40} className="text-primary-50 mb-4" />
            <p className="font-sans text-sm text-primary-300 italic max-w-xs">Detailed sales trends and performance charts are coming soon in the Reports section.</p>
          </div>
        </div>

        {/* Right Col: Priority Alerts */}
        <div className="space-y-8">
          <div className="bg-white border border-primary-100">
            <div className="px-6 py-4 border-b border-primary-50 bg-amber-50/50">
              <h2 className="font-sans text-xs uppercase tracking-widest font-bold text-amber-700 flex items-center gap-2">
                <Package size={16} /> Inventory Alerts
              </h2>
            </div>
            <div className="p-6">
              {lowStock.length === 0 ? (
                <div className="text-center py-4">
                  <CheckCircle2 size={32} className="text-emerald-200 mx-auto mb-2" />
                  <p className="font-sans text-xs text-primary-400 font-bold">Inventory is healthy</p>
                  <p className="font-sans text-[10px] text-primary-300 mt-1">All products are well-stocked.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {lowStock.map(p => (
                    <div key={p.id} className="flex justify-between items-center p-3 bg-red-50 border border-red-100">
                      <div>
                        <p className="font-sans text-xs font-bold text-red-900">{p.name}</p>
                        <p className="font-sans text-[10px] text-red-400">Low Stock: {p.stock} remaining</p>
                      </div>
                      <div className="bg-red-500 text-white text-[9px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">
                        Restock
                      </div>
                    </div>
                  ))}
                  <button className="w-full py-2 border border-primary-100 font-sans text-[10px] uppercase font-bold text-primary-400 hover:bg-primary-50">View All Inventory</button>
                </div>
              )}
            </div>
          </div>

          <div className="bg-primary-900 p-6 text-white overflow-hidden relative">
            <Award className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10 rotate-12" />
            <h3 className="font-display text-lg mb-2">Power Admin Tip</h3>
            <p className="font-sans text-xs text-primary-100 leading-relaxed mb-4">
              Use the "Service Management" menu to update Salon prices instantly without needing to code.
            </p>
            <button className="text-[10px] font-bold uppercase tracking-widest text-white underline underline-offset-4">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Award } from 'lucide-react';
