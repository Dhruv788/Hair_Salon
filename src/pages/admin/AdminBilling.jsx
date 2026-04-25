import { useState, useEffect } from 'react';
import { CreditCard, Plus, FileText, Printer, X, RefreshCw, Scissors } from 'lucide-react';
import { addDocument, getAllDocuments } from '../../firebase/firestore-rest';

export default function AdminBilling() {
  const [orders, setOrders]           = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isCreating, setIsCreating]   = useState(false);
  const [staff, setStaff]             = useState([]);

  // Manual invoice form
  const [clientName, setClientName]   = useState('');
  const [selectedStaffId, setSelectedStaffId] = useState('');
  const [items, setItems]             = useState([{ desc: '', qty: 1, price: 0 }]);

  const fetchData = async () => {
    setLoadingOrders(true);
    try {
      const [ordResults, staffResults] = await Promise.all([
        getAllDocuments('orders'),
        getAllDocuments('staff')
      ]);
      setOrders(ordResults);
      setStaff(staffResults);
    } catch (err) {
      console.error('Could not load data:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const addItem    = () => setItems([...items, { desc: '', qty: 1, price: 0 }]);
  const removeItem = (i) => setItems(items.filter((_, idx) => idx !== i));
  const changeItem = (i, field, val) => {
    const next = [...items];
    next[i][field] = val;
    setItems(next);
  };
  const calcTotal  = () => items.reduce((s, it) => s + it.qty * it.price, 0);

  const handleGenerate = async (e) => {
    e.preventDefault();
    const staffMember = staff.find(s => s.id === selectedStaffId);
    const orderData = {
      userEmail: clientName,
      userName: clientName,
      userId: 'manual',
      items: items.map(it => ({ name: it.desc, quantity: it.qty, price: it.price })),
      total: calcTotal(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      isManual: true,
      stylistId: selectedStaffId,
      stylistName: staffMember?.name || '',
      commissionRate: staffMember?.commission || 0,
    };
    try {
      const saved = await addDocument('orders', orderData);
      orderData.id = saved.id;
      setOrders([orderData, ...orders]);
      setIsCreating(false);
      setSelectedInvoice(orderData);
      setClientName('');
      setSelectedStaffId('');
      setItems([{ desc: '', qty: 1, price: 0 }]);
    } catch (err) {
      console.error('Failed to save invoice:', err);
    }
  };

  const buildInvoiceItems = (order) => {
    if (order.items && order.items.length > 0) {
      return order.items.map(it => ({
        desc: it.name || it.desc || 'Item',
        qty: it.quantity || it.qty || 1,
        price: it.price || 0,
      }));
    }
    return [{ desc: 'Salon Service', qty: 1, price: order.total || 0 }];
  };

  if (selectedInvoice) {
    const invItems = buildInvoiceItems(selectedInvoice);
    const total    = invItems.reduce((s, it) => s + it.qty * it.price, 0) || selectedInvoice.total;
    const invNo    = selectedInvoice.id?.slice(-8).toUpperCase();
    const billTo   = selectedInvoice.userName || selectedInvoice.userEmail || 'Client';
    const date     = new Date(selectedInvoice.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
      <div className="pb-10">
        <style>{ `@media print { body * { visibility:hidden } .print-area, .print-area * { visibility:visible } .print-area { position:absolute;left:0;top:0;width:100%;padding:40px } .no-print { display:none } }` }</style>

        <div className="print-area bg-white border border-primary-100 max-w-3xl mx-auto p-10 shadow-sm">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 className="font-display text-5xl text-primary-900 uppercase tracking-widest">INVOICE</h1>
              <p className="font-sans text-xs text-primary-400 mt-2 uppercase tracking-widest">#{invNo}</p>
            </div>
            <div className="text-right">
              <p className="font-sans font-bold text-primary-900">Eminence Salon</p>
              <p className="font-sans text-xs text-primary-400">Mumbai, India</p>
            </div>
          </div>

          <div className="flex justify-between mb-10 pb-6 border-b border-primary-100">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest text-primary-300 mb-1">Bill To</p>
              <p className="font-sans font-bold text-primary-900">{billTo}</p>
            </div>
            <div className="text-right">
              <p className="font-sans text-[10px] uppercase tracking-widest text-primary-300 mb-1">Date</p>
              <p className="font-sans text-sm text-primary-900">{date}</p>
            </div>
          </div>

          <table className="w-full mb-10">
            <thead className="bg-primary-50">
              <tr>
                {['Description', 'Qty', 'Unit Price', 'Total'].map(h => (
                  <th key={h} className={`px-4 py-3 font-sans text-[10px] uppercase tracking-widest text-primary-900 font-bold ${h === 'Description' ? 'text-left' : 'text-right'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invItems.map((it, i) => (
                <tr key={i} className="border-b border-primary-50">
                  <td className="px-4 py-4 font-sans text-sm text-primary-900">{it.desc}</td>
                  <td className="px-4 py-4 font-sans text-sm text-primary-600 text-right">{it.qty}</td>
                  <td className="px-4 py-4 font-sans text-sm text-primary-600 text-right">₹{it.price.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-4 font-sans text-sm font-bold text-primary-900 text-right">₹{(it.qty * it.price).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-between items-end mb-10">
            <div className="font-sans text-xs text-primary-400">
              {selectedInvoice.stylistName && <p>Assisted by: <span className="text-primary-900 font-bold">{selectedInvoice.stylistName}</span></p>}
            </div>
            <div className="w-64">
              <div className="flex justify-between border-t-2 border-primary-900 pt-3">
                <span className="font-sans font-bold text-primary-900">Grand Total</span>
                <span className="font-sans font-bold text-primary-900">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center mb-8">
            <span className={`px-4 py-1.5 font-sans text-[10px] uppercase tracking-widest font-bold border ${
              selectedInvoice.status === 'confirmed' || selectedInvoice.status === 'delivered'
                ? 'bg-green-50 text-green-600 border-green-200'
                : 'bg-amber-50 text-amber-600 border-amber-200'
            }`}>
              {selectedInvoice.status || 'Confirmed'}
            </span>
          </div>
        </div>

        <div className="max-w-3xl mx-auto mt-4 flex justify-between no-print">
          <button onClick={() => setSelectedInvoice(null)} className="text-primary-400 hover:text-primary-900 font-sans text-xs uppercase tracking-widest font-bold">
            ← Back to List
          </button>
          <button onClick={() => window.print()} className="bg-primary-900 text-white px-6 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-800 transition-colors">
            <Printer size={14} /> Print / Save PDF
          </button>
        </div>
      </div>
    );
  }

  if (isCreating) {
    return (
      <div className="pb-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-display text-3xl text-primary-900">New Invoice</h1>
          <button onClick={() => setIsCreating(false)} className="text-primary-400 hover:text-primary-900"><X size={20} /></button>
        </div>

        <div className="bg-white border border-primary-100 p-8 max-w-3xl shadow-sm">
          <form onSubmit={handleGenerate}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest font-bold text-primary-400 mb-2">Client Name / Email</label>
                <input type="text" value={clientName} onChange={e => setClientName(e.target.value)} required
                  className="w-full bg-primary-50 border border-primary-100 p-3 font-sans text-sm focus:outline-none focus:border-primary-900"
                  placeholder="Client name or email..." />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest font-bold text-primary-400 mb-2">Assigned Stylist</label>
                <select value={selectedStaffId} onChange={e => setSelectedStaffId(e.target.value)} required
                  className="w-full bg-primary-50 border border-primary-100 p-3 font-sans text-sm focus:outline-none focus:border-primary-900">
                  <option value="">Select stylist...</option>
                  {staff.map(s => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
                </select>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <label className="font-sans text-[10px] uppercase tracking-widest font-bold text-primary-400">Line Items</label>
                <button type="button" onClick={addItem} className="text-primary-900 font-sans text-[10px] uppercase tracking-widest font-bold hover:underline">+ Add Row</button>
              </div>
              {items.map((it, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-3 mb-3 p-3 bg-primary-50 border border-primary-100">
                  <input type="text" value={it.desc} onChange={e => changeItem(i, 'desc', e.target.value)} placeholder="Description" required
                    className="flex-1 bg-white border border-primary-100 p-2 font-sans text-sm focus:outline-none focus:border-primary-900" />
                  <input type="number" min="1" value={it.qty} onChange={e => changeItem(i, 'qty', parseInt(e.target.value) || 1)}
                    className="w-20 bg-white border border-primary-100 p-2 font-sans text-sm focus:outline-none focus:border-primary-900" />
                  <input type="number" min="0" value={it.price} onChange={e => changeItem(i, 'price', parseInt(e.target.value) || 0)}
                    className="w-28 bg-white border border-primary-100 p-2 font-sans text-sm focus:outline-none focus:border-primary-900" placeholder="₹ Price" />
                  <span className="w-28 font-sans text-sm font-bold text-primary-900 flex items-center">₹{(it.qty * it.price).toLocaleString('en-IN')}</span>
                  {items.length > 1 && <button type="button" onClick={() => removeItem(i)} className="text-red-400 hover:text-red-600 p-1"><X size={16} /></button>}
                </div>
              ))}
            </div>

            <div className="flex justify-end border-t border-primary-50 pt-6">
              <div className="w-64 space-y-2">
                <div className="flex justify-between font-sans text-sm text-primary-600">
                  <span>Subtotal</span><span>₹{calcTotal().toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between font-sans text-lg font-bold text-primary-900 border-t border-primary-100 pt-2">
                  <span>Total</span><span>₹{calcTotal().toLocaleString('en-IN')}</span>
                </div>
                <button type="submit" className="w-full bg-primary-900 text-white py-3 mt-2 font-sans text-[10px] uppercase tracking-widest font-bold hover:bg-primary-800 transition-colors">
                  Generate Invoice
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-3xl text-primary-900">Billing & Invoices</h1>
        <div className="flex gap-3">
          <button onClick={fetchData} className="border border-primary-100 text-primary-600 px-4 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-50 transition-colors">
            <RefreshCw size={13} /> Refresh
          </button>
          <button onClick={() => setIsCreating(true)} className="bg-primary-900 text-white px-5 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-primary-800 transition-colors">
            <Plus size={14} /> Create Invoice
          </button>
        </div>
      </div>

      <div className="bg-white border border-primary-100">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-primary-50 bg-primary-50">
              {['Order / Invoice', 'Client', 'Date', 'Amount', 'Stylist', 'Status', 'Action'].map(h => (
                <th key={h} className="text-left px-5 py-4 font-sans text-[10px] tracking-widest uppercase text-primary-900 font-bold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loadingOrders ? (
              <tr><td colSpan="7" className="text-center py-10 font-sans text-primary-400 italic">Loading orders...</td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan="7" className="text-center py-16 font-sans text-primary-400">
                <CreditCard size={40} className="mx-auto text-primary-200 mb-3" />
                No orders yet.
              </td></tr>
            ) : orders.map(order => (
              <tr key={order.id} className="border-b border-primary-50 hover:bg-primary-50 transition-colors">
                <td className="px-5 py-4 font-sans text-xs font-bold text-primary-900">#{order.id?.slice(-8).toUpperCase()}</td>
                <td className="px-5 py-4 font-sans text-sm text-primary-900">{order.userName || order.userEmail || '—'}</td>
                <td className="px-5 py-4 font-sans text-sm text-primary-600">{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                <td className="px-5 py-4 font-sans text-sm font-bold text-primary-900">₹{(order.total || 0).toLocaleString('en-IN')}</td>
                <td className="px-5 py-4 font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold">{order.stylistName || '—'}</td>
                <td className="px-5 py-4">
                  <span className={`font-sans text-[10px] uppercase tracking-wider px-2 py-1 font-bold ${
                    order.status === 'confirmed' || order.status === 'delivered' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {order.status || 'Pending'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <button onClick={() => setSelectedInvoice(order)} className="text-primary-400 hover:text-primary-900 flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-widest font-bold transition-colors">
                    <FileText size={15} /> Invoice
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
