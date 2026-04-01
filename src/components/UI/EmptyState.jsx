export default function EmptyState({ title = 'No data found', message = 'Try adjusting your filters or adding new data.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      {/* Abstract SVG illustration */}
      <div className="w-20 h-20 mb-5 relative">
        <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
          {/* Abstract circles */}
          <circle cx="40" cy="40" r="30" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="40" cy="40" r="18" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          {/* Center dot */}
          <circle cx="40" cy="40" r="3" fill="rgba(0,212,255,0.3)">
            <animate attributeName="r" values="3;4;3" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
          {/* Cross lines */}
          <line x1="28" y1="40" x2="52" y2="40" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <line x1="40" y1="28" x2="40" y2="52" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        </svg>
      </div>

      <h3 className="text-[14px] font-semibold text-white/50 mb-1.5 font-sans">{title}</h3>
      <p className="text-[12px] text-white/25 text-center max-w-xs">{message}</p>
    </div>
  );
}
