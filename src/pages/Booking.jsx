import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle, Calendar, Clock, User, Phone,
  Scissors, AlertCircle, ArrowRight, MapPin, Loader2
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import useScrollAnimation from '../hooks/useScrollAnimation';
import { useToast } from '../context/ToastContext';
import { timeSlots, serviceOptions as defaultServices } from '../data/dummyData';
import { getAllDocuments, queryDocuments, addDocument } from '../firebase/firestore-rest';

const initialForm = { name: '', phone: '', service: '', date: '', time: '', notes: '' };

function InputField({ icon: Icon, label, required, children, className = "" }) {
  return (
    <div className={className}>
      <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-primary-400 mb-2 font-bold">
        {label} {required && <span className="text-primary-900">*</span>}
      </label>
      <div className="relative">
        {Icon && <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-300 pointer-events-none" />}
        {children}
      </div>
    </div>
  );
}

export default function Booking() {
  useScrollAnimation();
  const toast = useToast();

  const [form, setForm]       = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [savedForm, setSavedForm] = useState(null);
  const [error, setError]     = useState('');
  
  // Dynamic Services
  const [services, setServices] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [checkingSlots, setCheckingSlots] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  // Fetch Services
  useEffect(() => {
    (async () => {
      try {
        const dbServices = await getAllDocuments('services');
        if (dbServices.length > 0) {
          setServices(dbServices.map(s => s.title));
        } else {
          setServices(defaultServices);
        }
      } catch (e) {
        setServices(defaultServices);
      }
    })();
  }, []);

  // Fetch booked slots whenever the date changes
  useEffect(() => {
    if (!form.date) {
      setBookedSlots([]);
      return;
    }

    (async () => {
      setCheckingSlots(true);
      try {
        const bookings = await queryDocuments('bookings', 'date', form.date);
        const booked = bookings.map(b => b.time);
        setBookedSlots(booked);
      } catch (err) {
        console.error("Error fetching slots:", err);
      } finally {
        setCheckingSlots(false);
      }
    })();
  }, [form.date]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const validate = () => {
    if (!form.name.trim())             return 'Please enter your full name.';
    if (!/^[6-9]\d{9}$/.test(form.phone)) return 'Enter a valid 10-digit Indian mobile number.';
    if (!form.service)                 return 'Please select a service.';
    if (!form.date)                    return 'Please select a date.';
    if (!form.time)                    return 'Please select a time slot.';
    if (bookedSlots.includes(form.time)) return 'This slot is already booked. Please select another.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setLoading(true);
    setError('');
    
    try {
      // Create order via REST API
      const bookingData = {
        ...form,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        paymentId: 'PREPAID-' + Math.random().toString(36).substr(2, 9).toUpperCase()
      };

      await addDocument('bookings', bookingData);
      
      toast.success('Your appointment has been confirmed!', 'Booking Successful');
      setSavedForm({ ...form });
      setSuccess(true);
      setForm(initialForm);
    } catch (err) {
      console.error('Booking error:', err);
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success && savedForm) {
    return (
      <div>
        <PageHeader label="Booking" title="You're All Set!" />
        <div className="min-h-[60vh] bg-white py-20 flex items-center justify-center">
          <div className="max-w-md mx-auto px-6 w-full text-center">
            <div className="w-20 h-20 bg-primary-50 border border-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={36} className="text-primary-900" />
            </div>
            <h2 className="font-display text-3xl text-primary-900 mb-2">Booking Confirmed!</h2>
            <div className="w-12 h-px bg-primary-900 mx-auto mb-5" />
            <p className="font-sans text-primary-600 text-base mb-8">
              Thank you, <strong>{savedForm.name}</strong>! Your seat has been reserved. We'll send you a confirmation shortly.
            </p>

            {/* Summary card */}
            <div className="bg-primary-50 border border-primary-100 p-6 text-left mb-6">
              <p className="font-sans text-[10px] text-primary-900 tracking-[0.25em] uppercase mb-4 font-bold">Booking Summary</p>
              <div className="divide-y divide-primary-100">
                {[
                  ['Service', savedForm.service],
                  ['Date',    savedForm.date],
                  ['Time',    savedForm.time],
                  ['Phone',   savedForm.phone],
                ].map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between py-2.5">
                    <span className="font-sans text-[10px] text-primary-400 uppercase tracking-wider">{label}</span>
                    <span className="font-sans text-sm text-primary-900 font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => { setSuccess(false); setSavedForm(null); }}
                className="flex-1 btn-outline py-3 text-xs"
              >
                New Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-24 bg-white overflow-hidden">
      <div className="absolute inset-0 z-0 bg-primary-50/30" />
      <div className="relative z-10 pt-24">
        <PageHeader
          label="Appointments"
          title="Real-time Booking"
          subtitle="Our live booking system ensures you get the exact slot you choose. No waiting, no double-booking."
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 mt-8 animate-on-scroll">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <div className="bg-white border border-primary-100 p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="font-sans text-[9px] text-primary-400 uppercase tracking-widest">Live System</span>
                  </div>
                </div>

                <h2 className="font-display text-2xl text-primary-900 mb-1">Reservation Details</h2>
                <p className="font-sans text-sm text-primary-400 mb-8">All fields marked with * are mandatory.</p>

                {error && (
                  <div className="bg-red-50 border border-red-100 text-red-600 p-4 mb-6 font-sans text-xs flex items-center gap-2">
                    <AlertCircle size={14} className="shrink-0" />
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField icon={User} label="Full Name" required>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Priya Sharma"
                        className="w-full border border-primary-100 bg-primary-50/30 pl-10 pr-4 py-3 font-sans text-sm focus:outline-none focus:border-primary-900" />
                    </InputField>
                    <InputField icon={Phone} label="Phone Number" required>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile" maxLength={10}
                        className="w-full border border-primary-100 bg-primary-50/30 pl-10 pr-4 py-3 font-sans text-sm focus:outline-none focus:border-primary-900" />
                    </InputField>
                  </div>

                  <InputField icon={Scissors} label="Service" required>
                    <select name="service" value={form.service} onChange={handleChange}
                      className="w-full border border-primary-100 bg-primary-50/30 pl-10 pr-4 py-3 font-sans text-sm focus:outline-none focus:border-primary-900 appearance-none">
                      <option value="">Select a service…</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </InputField>

                  <InputField icon={Calendar} label="Date" required>
                    <input type="date" name="date" value={form.date} min={today} onChange={handleChange}
                      className="w-full border border-primary-100 bg-primary-50/30 pl-10 pr-3 py-3 font-sans text-sm focus:outline-none focus:border-primary-900" />
                  </InputField>

                  <div className="space-y-3">
                    <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-primary-400 font-bold">
                      Select Time {checkingSlots && <Loader2 size={12} className="inline ml-2 animate-spin" />}
                    </label>
                    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
                      {timeSlots.map(t => {
                        const isBooked = bookedSlots.includes(t);
                        const isSelected = form.time === t;
                        return (
                          <button key={t} type="button" disabled={isBooked || !form.date} onClick={() => setForm({...form, time: t})}
                            className={`py-2 px-1 text-[10px] font-sans font-bold transition-all border
                              ${!form.date ? 'opacity-40 border-primary-100 bg-primary-50' : 
                                isBooked ? 'bg-red-50 border-red-100 text-red-300' :
                                isSelected ? 'bg-primary-900 border-primary-900 text-white shadow-lg' :
                                'bg-white border-primary-100 text-primary-600 hover:border-primary-900 hover:text-primary-900'}`}>{t}</button>
                        );
                      })}
                    </div>
                  </div>

                  <button type="submit" disabled={loading || !form.time}
                    className="w-full btn-primary !py-5 flex items-center justify-center gap-3 disabled:opacity-50">
                    {loading ? <Loader2 className="animate-spin" /> : <>Reserve My Seat <ArrowRight size={16} /></>}
                  </button>
                </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-primary-50 border border-primary-100 p-8 shadow-sm">
              <h3 className="font-display text-xl mb-6 text-primary-900 border-b border-primary-100 pb-3">Why Us?</h3>
              <ul className="space-y-5">
                {[
                  ['Real-time Availability', 'See exact slots in real-time.'],
                  ['Instant Confirmation', 'No waiting for callbacks.'],
                ].map(([title, desc]) => (
                  <li key={title}>
                    <p className="font-sans text-[10px] uppercase tracking-widest text-primary-900 font-bold mb-1">{title}</p>
                    <p className="font-sans text-xs text-primary-500 leading-relaxed italic">{desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
