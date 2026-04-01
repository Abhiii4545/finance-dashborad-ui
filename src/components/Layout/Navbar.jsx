import { useLocation } from 'react-router-dom';
import useFinanceStore from '../../store/useFinanceStore';

const pagePaths = {
  '/': 'dashboard',
  '/transactions': 'transactions',
  '/insights': 'insights',
};

export default function Navbar({ onMenuToggle }) {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);
  const location = useLocation();

  const currentPath = pagePaths[location.pathname] || 'dashboard';

  return (
    <header className="sticky top-0 z-30 bg-navy-900/90 backdrop-blur-xl border-b border-white/[0.06] h-[52px] flex items-center">
      <div className="flex items-center justify-between w-full px-4 sm:px-6">
        {/* Left — Hamburger (mobile) */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/[0.04] transition-colors"
          aria-label="Toggle sidebar menu"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Center — Terminal path (updates per page) */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-400/50" />
            <div className="w-2 h-2 rounded-full bg-amber-400/50" />
            <div className="w-2 h-2 rounded-full bg-green-400/50" />
          </div>
          <span className="text-[11px] text-white/30 font-mono ml-2 tracking-wide">
            ~/finance/{currentPath}
          </span>
        </div>

        {/* Separator + Right section */}
        <div className="flex items-center gap-3">
          {/* Vertical separator */}
          <div className="hidden sm:block w-px h-5 bg-white/[0.08]" />

          {/* Role badge */}
          {role === 'admin' ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider
              bg-cyan-400/8 text-cyan-400 border border-cyan-400/15">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Admin
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider
              bg-white/[0.04] text-white/40 border border-white/[0.06]">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Read Only
            </span>
          )}

          {/* Role switcher dropdown */}
          <div className="relative">
            <select
              id="role-switcher"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="appearance-none bg-navy-800 border border-white/[0.06] text-white/60 text-[11px] font-medium rounded-md px-3 py-1.5 pr-7
                focus:outline-none focus:ring-1 focus:ring-cyan-400/20 focus:border-cyan-400/20
                cursor-pointer transition-colors hover:border-white/[0.12]"
            >
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
            <svg
              className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-white/30 pointer-events-none"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}
