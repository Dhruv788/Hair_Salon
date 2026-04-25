// src/components/Badge.jsx
export default function Badge({ label, variant = 'rosewood' }) {
  const styles = {
    primary: 'bg-primary-50 text-primary-900 border border-primary-100',
    dark: 'bg-primary-900 text-white',
    green: 'bg-green-50 text-green-700 border border-green-200',
    amber: 'bg-amber-50 text-amber-700 border border-amber-200',
    red: 'bg-red-50 text-red-600 border border-red-200',
  };
  return (
    <span className={`inline-block font-sans text-xs px-3 py-1 tracking-wider uppercase ${styles[variant] || styles.rosewood}`}>
      {label}
    </span>
  );
}
