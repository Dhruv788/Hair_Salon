import { Settings, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminSettings() {
  const { currentUser } = useAuth();
  
  if (currentUser?.role !== 'superadmin') {
    return (
      <div className="p-8 text-center bg-red-50 text-red-600 border border-red-100">
        <Shield size={48} className="mx-auto mb-4 opacity-50" />
        <h2 className="font-sans text-lg font-bold mb-2">Access Denied</h2>
        <p className="font-sans text-sm">You need Super Admin privileges to view this page.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-primary-900 mb-8">Add & Manage</h1>
      <div className="bg-white border border-primary-100 p-8">
        <div className="mb-8 border-b border-primary-50 pb-8">
          <h2 className="font-sans text-lg font-bold text-primary-900 mb-2">Manage System Administrators</h2>
          <p className="font-sans text-sm text-primary-400 mb-4">Add new Admin or Super Admin accounts for your 2-panel system.</p>
          <button className="bg-primary-900 text-white px-6 py-2.5 font-sans text-[10px] uppercase tracking-widest font-bold">Add New Admin</button>
        </div>

        <div>
          <h2 className="font-sans text-lg font-bold text-primary-900 mb-2">General Settings</h2>
          <p className="font-sans text-sm text-primary-400 mb-4">Configure global salon settings, business hours, and operational details.</p>
          <div className="bg-primary-50 p-6 flex flex-col items-center justify-center min-h-[200px] border border-primary-100">
             <Settings size={32} className="text-primary-300 mb-4" />
             <p className="text-primary-400 text-sm font-sans">Settings panel configuration.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
