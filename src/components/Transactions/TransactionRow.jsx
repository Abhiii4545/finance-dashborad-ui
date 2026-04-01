import { format, parseISO } from 'date-fns';
import { formatCurrency } from '../../utils/formatCurrency';
import Badge from '../UI/Badge';
import useFinanceStore from '../../store/useFinanceStore';

const CATEGORY_COLORS = {
  Food: 'bg-[#00d4ff]',
  Transport: 'bg-[#10b981]',
  Entertainment: 'bg-[#f59e0b]',
  Health: 'bg-[#ef4444]',
  Shopping: 'bg-[#7c3aed]',
  Utilities: 'bg-[#ec4899]',
  Rent: 'bg-[#3b82f6]',
};

// Simple text highlighter
const Highlight = ({ text, highlight }) => {
  if (!highlight) return <span>{text}</span>;
  const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
  return (
    <span>
      {parts.map((p, i) =>
        p.toLowerCase() === highlight.toLowerCase() ? (
          <mark key={i} className="search-highlight bg-cyan-400/20 text-cyan-400 px-0.5 rounded-sm">{p}</mark>
        ) : (
          p
        )
      )}
    </span>
  );
};

export default function TransactionRow({ transaction: t, onEdit, onDelete, isEven, isSelected, onToggleSelect, maxAmount, searchQuery, onRowClick }) {
  const role = useFinanceStore((s) => s.role);
  
  // Calculate relative bar width (max 100%)
  const barWidth = maxAmount > 0 ? (t.amount / maxAmount) * 100 : 0;
  const barColor = t.type === 'income' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)';

  return (
    <tr 
      onClick={() => onRowClick(t)}
      className={`table-row border-b border-white/[0.03] group cursor-pointer
      ${isEven ? 'bg-white/[0.015]' : ''} 
      ${isSelected ? 'selected' : ''}`}
    >
      <td className="py-2.5 px-4 w-10" onClick={(e) => e.stopPropagation()}>
        {role === 'admin' && (
          <input 
            type="checkbox" 
            className="custom-checkbox focus-ring"
            checked={isSelected} 
            onChange={() => onToggleSelect(t.id)} 
          />
        )}
      </td>
      <td className="py-2.5 px-2 text-[12px] text-white/40 font-mono tracking-[-0.02em] whitespace-nowrap">
        {format(parseISO(t.date), 'dd MMM yy')}
      </td>
      <td className="py-2.5 px-4 min-w-[200px]">
        <div>
          <p className="text-[13px] text-white/80 font-sans truncate group-hover:text-white transition-colors">
            <Highlight text={t.merchant} highlight={searchQuery} />
          </p>
          <p className="text-[11px] text-white/25 font-sans mt-0.5 truncate max-w-[220px]">
            <Highlight text={t.description} highlight={searchQuery} />
          </p>
        </div>
      </td>
      <td className="py-2.5 px-4">
        <div className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${CATEGORY_COLORS[t.category] || 'bg-white/20'}`} />
          <span className="text-[12px] text-white/40 font-sans">{t.category}</span>
        </div>
      </td>
      <td className="py-2.5 px-4">
        <Badge variant={t.type}>
          {t.type === 'income' ? '↑ Income' : '↓ Expense'}
        </Badge>
      </td>
      <td className="py-2.5 px-4">
        <div className="flex flex-col items-end w-full">
          <p className={`text-[13px] font-mono font-semibold whitespace-nowrap tracking-[-0.02em] ${
            t.type === 'income' ? 'text-green-400' : 'text-red-400'
          }`}>
            {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
          </p>
          {/* Subtle Amount Bar Background behind the amount */}
          <div className="w-full h-[3px] bg-white/[0.02] mt-1 rounded-full overflow-hidden flex justify-end">
            <div 
              className="h-full rounded-full transition-all duration-700 ease-out" 
              style={{ width: `${Math.min(barWidth, 100)}%`, backgroundColor: barColor }} 
            />
          </div>
        </div>
      </td>
      <td className="py-2.5 px-4 text-right w-16" onClick={(e) => e.stopPropagation()}>
        {role === 'admin' && (
          <div className="flex items-center justify-end gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <button
              onClick={() => onEdit(t)}
              className="p-1.5 rounded-md text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-colors focus-ring"
              title="Edit"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(t.id)}
              className="p-1.5 rounded-md text-white/30 hover:text-red-400 hover:bg-red-400/10 transition-colors focus-ring"
              title="Delete"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}
