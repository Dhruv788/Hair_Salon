import { useState, useEffect } from 'react';
import { TrendingUp, ShoppingBag, Users, IndianRupee, Calendar, RefreshCw, Award, PieChart } from 'lucide-react';
import { getAllDocuments } from '../../firebase/firestore-rest';

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="bg-white border border-primary-100 p-6 flex items-start gap-4 shadow-sm">
      <div className={`w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon size={22} className="text-white" />
      </div>
      <div>
        <p className="font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">{label}</p>
        <p className="font-display text-3xl text-primary-900">{value}</p>
        {sub && <p className="font-sans text-xs text-primary-400 mt-1">{sub}</p>}
      </div>
    </div>
  );
}

export default function AdminReports() {
  const [orders, setOrders]   = useState([]);
  const [clients, setClients] = useState([]);
  const [staff, setStaff]     = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [o, c, s] = await Promise.all([
        getAllDocuments('orders'),
        getAllDocuments('users'),
        getAllDocuments('staff'),
      ]);
      setOrders(o);
      setClients(c);
      setStaff(s);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  // ── Stats Calculation ────────────────────────────────────────────────
  const totalRevenue   = orders.reduce((s, o) => s + (o.total || 0), 0);
  const totalOrders    = orders.length;
  const totalClients   = clients.length;
  const avgOrderValue  = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;

  // Monthly revenue
  const monthlyMap = {};
  orders.forEach(o => {
    if (!o.createdAt) return;
    const d   = new Date(o.createdAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (!monthlyMap[key]) monthlyMap[key] = { revenue: 0, count: 0 };
    monthlyMap[key].revenue += o.total || 0;
    monthlyMap[key].count   += 1;
  });
  const months = Object.entries(monthlyMap)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 6)
    .reverse();
  const maxRevenue = Math.max(...months.map(([, v]) => v.revenue), 1);

  // Staff Commissions
  const commissionMap = {};
  staff.forEach(s => commissionMap[s.id] = { name: s.name, role: s.role, earned: 0, commission: 0, rate: s.commission });
  
  orders.forEach(o => {
    if (o.stylistId && commissionMap[o.stylistId]) {
      const rev = o.total || 0;
      const rate = commissionMap[o.stylistId].rate || 0;
      commissionMap[o.stylistId].earned += rev;
      commissionMap[o.stylistId].commission += (rev * (rate / 100));
    }
  });
  const topStaff = Object.values(commissionMap).sort((a, b) => b.commission - a.commission);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="w-8 h-8 border-2 border-primary-900 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="pb-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-4xl text-primary-900">Financial Reports</h1>
        <button onClick={loadData} className="border border-primary-100 text-primary-600 px-4 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-50 transition-colors">
          <RefreshCw size={13} /> Refresh Data
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard icon={IndianRupee} label="Total Revenue"      value={`₹${totalRevenue.toLocaleString('en-IN')}`}  color="bg-primary-900" />
        <StatCard icon={ShoppingBag} label="Total Bills"        value={totalOrders}                                 color="bg-emerald-600" />
        <StatCard icon={Users}       label="Registered Clients" value={totalClients}                                color="bg-violet-600"  />
        <StatCard icon={TrendingUp}  label="Avg Ticket Size"    value={`₹${avgOrderValue.toLocaleString('en-IN')}`} color="bg-amber-600"   />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-white border border-primary-100 p-8 shadow-sm">
          <h2 className="font-sans text-xs font-bold text-primary-900 uppercase tracking-widest mb-8 flex items-center gap-2">
            <PieChart size={16} className="text-primary-400" /> Monthly Revenue Growth
          </h2>
          <div className="flex items-end gap-4 h-56 pt-6">
            {months.map(([key, val]) => {
              const pct = (val.revenue / maxRevenue) * 100;
              return (
                <div key={key} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="relative w-full bg-primary-50 rounded-t-sm" style={{ height: '160px' }}>
                    <div className="absolute top-0 left-0 right-0 -translate-y-8 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="font-sans text-[10px] font-bold text-primary-900">₹{(val.revenue/1000).toFixed(1)}k</p>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-primary-900 rounded-t-sm transition-all duration-700" style={{ height: `${pct}%` }} />
                  </div>
                  <p className="font-sans text-[9px] uppercase tracking-tighter text-primary-400 font-bold">{key}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Staff Payout Highlights */}
        <div className="bg-primary-900 p-8 text-white relative overflow-hidden">
          <Award className="absolute -bottom-6 -right-6 w-32 h-32 text-white/10 rotate-12" />
          <h2 className="font-display text-2xl mb-6">Stylist Payouts</h2>
          <div className="space-y-6 relative z-10">
            {topStaff.slice(0, 3).map((s, i) => (
              <div key={i} className="flex justify-between items-center border-b border-white/10 pb-4">
                <div>
                  <p className="font-sans text-xs font-bold">{s.name}</p>
                  <p className="font-sans text-[10px] text-white/40">{s.role}</p>
                </div>
                <div className="text-right">
                  <p className="font-sans text-sm font-bold">₹{s.commission.toLocaleString('en-IN')}</p>
                  <p className="font-sans text-[9px] text-emerald-400 uppercase tracking-widest">Commission</p>
                </div>
              </div>
            ))}
            {topStaff.length === 0 && <p className="font-sans text-xs text-white/40 italic">No commission data yet.</p>}
          </div>
        </div>
      </div>

      {/* Full Commission Table */}
      <div className="bg-white border border-primary-100 shadow-sm overflow-hidden">
        <div className="px-8 py-5 border-b border-primary-50">
          <h2 className="font-sans text-xs font-bold text-primary-900 uppercase tracking-widest">Staff Commission Breakdown</h2>
        </div>
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="bg-primary-50">
              {['Staff Member', 'Total Sales Generated', 'Comm. Rate', 'Earnings / Payout'].map(h => (
                <th key={h} className="text-left px-8 py-4 font-sans text-[10px] uppercase tracking-widest text-primary-900 font-bold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topStaff.length === 0 ? (
              <tr><td colSpan="4" className="text-center py-10 text-primary-300 italic">No sales tracked to staff yet.</td></tr>
            ) : topStaff.map((s, idx) => (
              <tr key={idx} className="border-b border-primary-50 hover:bg-primary-50 transition-colors">
                <td className="px-8 py-5">
                  <p className="font-sans text-sm font-bold text-primary-900">{s.name}</p>
                  <p className="font-sans text-xs text-primary-400">{s.role}</p>
                </td>
                <td className="px-8 py-5">
                   <p className="font-sans text-sm text-primary-900 font-bold">₹{s.earned.toLocaleString('en-IN')}</p>
                </td>
                <td className="px-8 py-5">
                  <span className="bg-primary-100 text-primary-900 font-sans text-[10px] font-bold px-2 py-1 rounded-sm">{s.rate}%</span>
                </td>
                <td className="px-8 py-5 font-sans text-sm font-bold text-emerald-600">
                  ₹{s.commission.toLocaleString('en-IN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
