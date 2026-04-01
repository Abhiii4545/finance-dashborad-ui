export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-white/[0.04] text-white/50 border-white/[0.06]',
    income: 'bg-green-400/8 text-green-400 border-green-400/15',
    expense: 'bg-red-400/8 text-red-400 border-red-400/15',
    info: 'bg-cyan-400/8 text-cyan-400 border-cyan-400/15',
    warning: 'bg-amber-400/8 text-amber-400 border-amber-400/15',
    success: 'bg-green-400/8 text-green-400 border-green-400/15',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border tracking-wide
        ${variants[variant] || variants.default} ${className}`}
    >
      {children}
    </span>
  );
}
