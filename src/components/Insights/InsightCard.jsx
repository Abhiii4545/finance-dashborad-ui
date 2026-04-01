export default function InsightCard({ insight, delay = 0 }) {
  const typeConfig = {
    success: {
      borderColor: '#10b981',
      textColor: 'text-green-400',
      gradientFrom: 'rgba(16,185,129,0.04)',
    },
    warning: {
      borderColor: '#ef4444',
      textColor: 'text-red-400',
      gradientFrom: 'rgba(239,68,68,0.04)',
    },
    info: {
      borderColor: '#00d4ff',
      textColor: 'text-cyan-400',
      gradientFrom: 'rgba(0,212,255,0.04)',
    },
  };

  const config = typeConfig[insight.type] || typeConfig.info;

  return (
    <div
      className="card p-5 transition-all duration-200 hover:border-white/[0.1] animate-fade-up"
      style={{
        animationDelay: `${delay}ms`,
        borderLeftWidth: '3px',
        borderLeftColor: config.borderColor,
        background: `linear-gradient(135deg, ${config.gradientFrom}, transparent 60%)`,
      }}
    >
      <h4 className={`text-[13px] font-semibold ${config.textColor} mb-1.5 font-sans`}>
        {insight.title}
      </h4>
      <p className="text-[12px] text-white/40 leading-relaxed font-sans">
        {insight.description}
      </p>
    </div>
  );
}
