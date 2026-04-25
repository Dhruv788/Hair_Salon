import { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, MessageSquare, Calendar, CreditCard, 
  Users, MessageCircle, Package, BarChart2, Settings,
  Menu, X, LogOut, ChevronLeft, Scissors
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png';

export default function AdminLayout() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    try { await logout(); } catch {}
    navigate('/admin');
  };

  const navLinks = [
    { to: ".", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "enquiries", label: "Enquiry", icon: MessageSquare },
    { to: "appointments", label: "Appointments", icon: Calendar },
    { to: "billing", label: "Billing", icon: CreditCard },
    { to: "services", label: "Services", icon: Scissors },
    { to: "staff", label: "Staff", icon: Users },
    { to: "clients", label: "Clients", icon: Users },
    { to: "products", label: "Products", icon: Package },
    { to: "feedbacks", label: "Feedbacks", icon: MessageCircle },
  ];

  if (currentUser?.role === 'superadmin') {
    navLinks.push({ to: "reports", label: "Reports", icon: BarChart2 });
    navLinks.push({ to: "settings", label: "Add & Manage", icon: Settings });
  }

  return (
    <div className="min-h-screen bg-primary-50 flex flex-col md:flex-row">
      {/* Mobile nav header */}
      <div className="md:hidden bg-white border-b border-primary-100 p-4 flex justify-between items-center z-50 sticky top-0">
        <Link to="/"><img src={logo} alt="Logo" className="h-6" /></Link>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-primary-900">
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-white border-r border-primary-100 z-40 transform transition-transform duration-300 md:relative md:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 hidden md:block">
          <Link to="/"><img src={logo} alt="Logo" className="h-8" /></Link>
        </div>
        
        <div className="px-4 py-2 mb-4">
          <p className="font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">
            {currentUser?.role === 'superadmin' ? 'Super Admin' : 'Admin'}
          </p>
          <p className="font-sans text-xs text-primary-900 truncate" title={currentUser?.email}>{currentUser?.email}</p>
        </div>

        <nav className="px-4 space-y-1">
          {navLinks.map((link) => (
             <NavLink
               key={link.to}
               to={link.to}
               end={link.end}
               onClick={() => setSidebarOpen(false)}
               className={({ isActive }) => `
                 flex items-center gap-3 px-4 py-2.5 font-sans text-xs uppercase tracking-widest font-bold transition-colors
                 ${isActive ? 'bg-primary-900 text-white' : 'text-primary-400 hover:bg-primary-50 hover:text-primary-900'}
               `}
             >
               <link.icon size={16} /> {link.label}
             </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 inset-x-0 p-4 border-t border-primary-100">
           <button 
             onClick={handleLogout}
             className="w-full flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-50 transition-colors font-sans text-xs uppercase tracking-widest font-bold"
           >
             <LogOut size={16} /> Sign Out
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8 h-screen overflow-y-auto">
        <Outlet />
      </main>
      
      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
