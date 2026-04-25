import { useState, useEffect } from 'react';
import { Plus, X, Users, Save, Trash2, Phone, Mail, Award, CheckCircle2, Clock } from 'lucide-react';
import { addDocument, getAllDocuments } from '../../firebase/firestore-rest';

const EMPTY_FORM = { name: '', role: '', phone: '', email: '', commission: '10', joinDate: new Date().toISOString().split('T')[0] };
const ROLES = ['Senior Stylist', 'Junior Stylist', 'Hair Specialist', 'Wig Artist', 'Beautician', 'Academy Trainer'];

export default function AdminStaff() {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [showForm, setShowForm]   = useState(false);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [saving, setSaving]       = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const result = await getAllDocuments('staff');
        setStaffList(result);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const saved = await addDocument('staff', form);
      setStaffList(prev => [{ ...form, id: saved.id }, ...prev]);
      setForm(EMPTY_FORM);
      setShowForm(false);
    } catch (err) {
      alert('Failed to save staff: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pb-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-3xl text-primary-900">Staff Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary-900 text-white px-5 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-800 transition-colors"
        >
          <Plus size={14} /> Add Staff Member
        </button>
      </div>

      {showForm && (
        <div className="bg-white border border-primary-100 p-6 mb-8 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h2 className="font-sans text-sm font-bold text-primary-900 uppercase tracking-widest">New Staff Member</h2>
            <button onClick={() => setShowForm(false)} className="text-primary-300 hover:text-primary-900"><X size={18} /></button>
          </div>
          <form onSubmit={handleSave}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Full Name *</label>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900" />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Role *</label>
                <select value={form.role} onChange={e => setForm({...form, role: e.target.value})} required
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900">
                  <option value="">Select role</option>
                  {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Commission (%) *</label>
                <input type="number" value={form.commission} onChange={e => setForm({...form, commission: e.target.value})} required min="0" max="100"
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900" />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Phone *</label>
                <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900" />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Email</label>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900" />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Join Date</label>
                <input type="date" value={form.joinDate} onChange={e => setForm({...form, joinDate: e.target.value})}
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900" />
              </div>
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={saving}
                className="bg-primary-900 text-white px-6 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-800 transition-colors disabled:opacity-50">
                <Save size={13} /> {saving ? 'Saving...' : 'Add Member'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          <p className="font-sans text-primary-400 italic col-span-full text-center py-10">Loading staff profiles...</p>
        ) : staffList.length === 0 ? (
          <div className="col-span-full border border-primary-100 bg-white p-16 text-center">
             <Award size={40} className="mx-auto text-primary-200 mb-4" />
             <p className="font-sans text-primary-400">No staff members added yet.</p>
          </div>
        ) : staffList.map(staff => (
          <div key={staff.id} className="bg-white border border-primary-100 p-6 flex items-start gap-4 hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center text-primary-900 text-xl font-display flex-shrink-0">
              {staff.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-sans text-base font-bold text-primary-900">{staff.name}</h3>
                <span className="font-sans text-[9px] uppercase tracking-widest font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 size={10} /> {staff.commission}% Comm.
                </span>
              </div>
              <p className="font-sans text-xs text-primary-400 mb-4">{staff.role}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-primary-600 font-sans text-xs">
                  <Phone size={12} className="text-primary-300" /> {staff.phone}
                </div>
                {staff.email && (
                  <div className="flex items-center gap-2 text-primary-600 font-sans text-xs">
                    <Mail size={12} className="text-primary-300" /> {staff.email}
                  </div>
                )}
                <div className="flex items-center gap-2 text-primary-600 font-sans text-xs">
                  <Clock size={12} className="text-primary-300" /> Joined {new Date(staff.joinDate).toLocaleDateString()}
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-primary-50">
                 <button className="text-red-400 hover:text-red-500 transition-colors p-1">
                   <Trash2 size={15} />
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
