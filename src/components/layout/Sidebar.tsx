import { clsx } from 'clsx';
import { useDashboard } from '../../context/DashboardContext';
import { ACTIONS } from '../../context/actions';
import { INSIGHT_MODES, SCENARIO_LABELS } from '../../constants';
import type { InsightMode } from '../../types';

const MODE_ICONS: Record<InsightMode, string> = {
  'revenue-performance': '📊',
  'opportunity-health': '🎯',
  'quality-leads': '💡',
  'marketing-action': '📣',
};

export function Sidebar() {
  const { state, dispatch } = useDashboard();
  const { selectedMode, selectedScenario } = state;

  return (
    <aside className="w-[220px] bg-[#161b27] border-r border-surface-500 flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-surface-500">
        <img
          src="/logo.png"
          alt="Level Up powered by Agate"
          className="w-full object-contain"
          style={{ maxHeight: 56 }}
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-2 mb-2 text-[10px] font-semibold text-slate-600 uppercase tracking-widest">
          Insight Views
        </p>
        {INSIGHT_MODES.map(({ id, label }) => {
          const isActive = id === selectedMode;
          return (
            <button
              key={id}
              onClick={() => dispatch({ type: ACTIONS.SET_MODE, payload: id })}
              className={clsx(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 text-left',
                isActive
                  ? 'bg-brand-500/20 text-brand-400 font-medium'
                  : 'text-slate-400 hover:bg-surface-600 hover:text-slate-200'
              )}
            >
              <span className="text-base leading-none">{MODE_ICONS[id]}</span>
              <span className="leading-snug">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom scenario indicator */}
      <div className="px-3 py-4 border-t border-surface-500">
        <p className="px-2 mb-2 text-[10px] font-semibold text-slate-600 uppercase tracking-widest">
          Active Scenario
        </p>
        <div className="px-3 py-2 rounded-lg bg-surface-700 text-sm text-slate-300 font-medium">
          {SCENARIO_LABELS[selectedScenario]}
        </div>
      </div>
    </aside>
  );
}
