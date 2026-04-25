import { useState, useEffect } from 'react';
import { Plus, X, Edit2, Trash2, Package, Save } from 'lucide-react';
import { addDocument, getAllDocuments } from '../../firebase/firestore-rest';
import { dummyProducts } from '../../data/dummyData';

const EMPTY_FORM = { name: '', category: '', price: '', stock: '', description: '', image: '' };
const CATEGORIES = ['Hair Care', 'Shampoo', 'Treatment', 'Styling', 'Extensions', 'Accessories'];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [saving, setSaving]     = useState(false);
  const [editId, setEditId]     = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const dbProds = await getAllDocuments('products');
        // Merge: db products first, then any dummyProducts not already in db
        const dbIds = new Set(dbProds.map(p => p.id));
        const merged = [...dbProds, ...dummyProducts.filter(p => !dbIds.has(p.id))];
        setProducts(merged);
      } catch {
        setProducts(dummyProducts);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleChange = (field, val) => setForm(f => ({ ...f, [field]: val }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = {
        name: form.name,
        category: form.category,
        price: parseFloat(form.price) || 0,
        stock: parseInt(form.stock) || 0,
        description: form.description,
        image: form.image || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',
        rating: 4.5,
        createdAt: new Date().toISOString(),
      };
      const saved = await addDocument('products', data);
      setProducts(prev => [{ ...data, id: saved.id }, ...prev]);
      setForm(EMPTY_FORM);
      setShowForm(false);
    } catch (err) {
      alert('Failed to save product: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pb-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-3xl text-primary-900">Products</h1>
        <button
          onClick={() => { setShowForm(!showForm); setForm(EMPTY_FORM); }}
          className="bg-primary-900 text-white px-5 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-800 transition-colors"
        >
          <Plus size={14} /> Add Product
        </button>
      </div>

      {/* Add Product Form */}
      {showForm && (
        <div className="bg-white border border-primary-100 p-6 mb-8 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h2 className="font-sans text-sm font-bold text-primary-900 uppercase tracking-widest">New Product</h2>
            <button onClick={() => setShowForm(false)} className="text-primary-300 hover:text-primary-900"><X size={18} /></button>
          </div>
          <form onSubmit={handleSave}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Product Name *</label>
                <input value={form.name} onChange={e => handleChange('name', e.target.value)} required
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900"
                  placeholder="e.g. Argan Oil Serum" />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Category *</label>
                <select value={form.category} onChange={e => handleChange('category', e.target.value)} required
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900">
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Price (₹) *</label>
                <input type="number" value={form.price} onChange={e => handleChange('price', e.target.value)} required min="0"
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900"
                  placeholder="e.g. 1200" />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Stock *</label>
                <input type="number" value={form.stock} onChange={e => handleChange('stock', e.target.value)} required min="0"
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900"
                  placeholder="e.g. 25" />
              </div>
              <div className="md:col-span-2">
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Image URL</label>
                <input value={form.image} onChange={e => handleChange('image', e.target.value)}
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900"
                  placeholder="https://..." />
              </div>
              <div className="md:col-span-2">
                <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Description</label>
                <textarea value={form.description} onChange={e => handleChange('description', e.target.value)} rows={2}
                  className="w-full bg-primary-50 border border-primary-100 p-2.5 font-sans text-sm focus:outline-none focus:border-primary-900 resize-none"
                  placeholder="Short product description..." />
              </div>
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={saving}
                className="bg-primary-900 text-white px-6 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-800 transition-colors disabled:opacity-50">
                <Save size={13} /> {saving ? 'Saving...' : 'Save Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white border border-primary-100 overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-primary-50 bg-primary-50">
              {['Image', 'Product Name', 'Category', 'Price', 'Stock', 'Actions'].map(h => (
                <th key={h} className="text-left px-5 py-4 font-sans text-[10px] uppercase tracking-widest text-primary-900 font-bold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="text-center py-10 font-sans text-primary-400 italic">Loading products...</td></tr>
            ) : products.length === 0 ? (
              <tr><td colSpan="6" className="text-center py-16">
                <Package size={40} className="mx-auto text-primary-200 mb-3" />
                <p className="font-sans text-primary-400">No products yet. Add your first product.</p>
              </td></tr>
            ) : products.map(product => (
              <tr key={product.id} className="border-b border-primary-50 hover:bg-primary-50 transition-colors">
                <td className="px-5 py-3">
                  <img src={product.image} alt={product.name} className="w-12 h-12 object-cover border border-primary-100" />
                </td>
                <td className="px-5 py-3">
                  <p className="font-sans text-sm font-bold text-primary-900">{product.name}</p>
                  <p className="font-sans text-xs text-primary-400 line-clamp-1 mt-0.5">{product.description}</p>
                </td>
                <td className="px-5 py-3 font-sans text-sm text-primary-600">{product.category}</td>
                <td className="px-5 py-3 font-sans text-sm font-bold text-primary-900">₹{product.price?.toLocaleString('en-IN')}</td>
                <td className="px-5 py-3">
                  <span className={`font-sans text-xs font-bold px-2 py-1 ${product.stock > 10 ? 'bg-green-50 text-green-600' : product.stock > 0 ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-500'}`}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <button className="text-primary-400 hover:text-red-500 transition-colors p-1">
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
