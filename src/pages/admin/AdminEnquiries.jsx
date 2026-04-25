import { MessageSquare } from 'lucide-react';

export default function AdminEnquiries() {
  return (
    <div>
      <h1 className="font-display text-3xl text-primary-900 mb-8">Enquiries</h1>
      <div className="bg-white border border-primary-100 p-8 text-center min-h-[400px] flex flex-col justify-center items-center">
        <MessageSquare size={48} className="text-primary-200 mb-4" />
        <h2 className="font-sans text-lg font-bold text-primary-900 mb-2">No New Enquiries</h2>
        <p className="font-sans text-primary-400 text-sm">When clients send messages via the contact form, they will appear here.</p>
      </div>
    </div>
  );
}
