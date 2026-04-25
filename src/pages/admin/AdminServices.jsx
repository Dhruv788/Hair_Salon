import { useState, useEffect } from 'react';
import { Plus, X, Scissors, Save, Trash2, Clock, IndianRupee } from 'lucide-react';
import { addDocument, getAllDocuments } from '../../firebase/firestore-rest';
import { services as dummyServices } from '../../data/dummyData';

const EMPTY_FORM = { title: '', category: '', price: '', duration: '', description: '', icon: '✂️' };
const CATEGORIES = ['Hair Services', 'Hair Wig', 'Bridal', 'Academy', 'Skin Care', 'Nails'];

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [saving, setSaving]     = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const dbServices = await getAllDocuments('services');
        if (dbServices.length > 0) {
          setServices(dbServices);
        } else {
          setServices(dummyServices);
        }
      } catch (e) {
        setServices(dummyServices);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = {
        title: form.title,
        category: form.category,
        price: form.price,
        duration: form.duration,
        description: form.description,
        icon: form.icon,
        createdAt: new Date().toISOString(),
      };
      const saved = await addDocument('services', data);
      setServices(prev => [{ ...data, id: saved.id }, ...prev]);
      setForm(EMPTY_FORM);
      setShowForm(false);
    } catch (err) {
      alert('Failed to save service: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pb-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-3xl text-primary-900">Salon Services</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary-900 text-white px-5 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-800 transition-colors"
        >
          <Plus size={14} /> Add Service
        </button>
      </div>

      {showForm && (
        <div className="bg-white border border-primary-100 p-6 mb-8 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h2 className="font-sans text-sm font-bold text-primary-900 uppercase tracking-widest">New Service</h2>
            <button onClick={() => setShowForm(false)} className="text-primary-300 hover:text-primary-900"><X size={18} /></button>
          </div>
          <form onSubmit={handleSave}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Service Title *</label>
                <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} required
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900"
                  placeholder="e.g. Signature Haircut" />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Category *</label>
                <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} required
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900">
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Price Range *</label>
                <input value={form.price} onChange={e => setForm({...form, price: e.target.value})} required
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900"
                  placeholder="e.g. ₹800 - ₹1,500" />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Duration *</label>
                <input value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} required
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900"
                  placeholder="e.g. 60 min" />
              </div>
              <div className="md:col-span-2">
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Description</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3}
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900 resize-none"
                  placeholder="Service details..." />
              </div>
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={saving}
                className="bg-primary-900 text-white px-6 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-800 transition-colors disabled:opacity-50">
                <Save size={13} /> {saving ? 'Saving...' : 'Save Service'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="font-sans text-primary-400 italic col-span-full text-center py-10">Loading services...</p>
        ) : services.map(service => (
          <div key={service.id} className="bg-white border border-primary-100 p-6 hover:shadow-lg transition-shadow duration-300 group">
            <div className="flex justify-between items-start mb-4">
              <div className="text-3xl">{service.icon || '✂️'}</div>
              <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-primary-300 bg-primary-50 px-2 py-1">{service.category}</span>
            </div>
            <h3 className="font-display text-xl text-primary-900 mb-2">{service.title}</h3>
            <p className="font-sans text-xs text-primary-400 mb-6 line-clamp-2">{service.description}</p>
            <div className="flex justify-between items-center py-4 border-t border-primary-50">
              <div className="flex items-center gap-1.5 text-primary-900 font-bold font-sans text-sm">
                <IndianRupee size={14} className="text-primary-400" /> {service.price}
              </div>
              <div className="flex items-center gap-1 text-primary-400 font-sans text-xs italic">
                <Clock size={12} /> {service.duration}
              </div>
            </div>
            <div className="mt-4 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
               <button className="text-red-400 hover:text-red-600 p-1 transition-colors">
                 <Trash2 size={16} />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
