import { clsx } from 'clsx';
import { useDashboard } from '../../context/DashboardContext';
import { ACTIONS } from '../../context/actions';
import { INSIGHT_MODES } from '../../constants';

export function InsightModeTabs() {
  const { state, dispatch } = useDashboard();
  const { selectedMode } = state;

  return (
    <div className="flex items-center gap-1 bg-[#161b27] rounded-lg p-1 border border-surface-500">
      {INSIGHT_MODES.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => dispatch({ type: ACTIONS.SET_MODE, payload: id })}
          className={clsx(
            'px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 whitespace-nowrap',
            id === selectedMode
              ? 'bg-brand-500 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-surface-600'
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
