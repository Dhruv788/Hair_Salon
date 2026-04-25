import { Scissors } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-[9999]">
      <div className="text-center">
        <img 
          src={logo} 
          alt="Eminence Logo" 
          className="h-10 w-auto grayscale opacity-50 mx-auto" 
        />
        <p className="font-sans text-[10px] text-primary-400 tracking-[0.4em] uppercase mt-4 font-bold">Loading...</p>
      </div>
    </div>
  );
}
