import { useState } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { ScenarioSelector } from '../controls/ScenarioSelector';
import { InsightModeTabs } from '../controls/InsightModeTabs';
import { DataEditorModal } from '../editor/DataEditorModal';
import { WeeklyReportModal } from '../report/WeeklyReportModal';
import { formatDate, formatDateTime } from '../../utils/formatters';
import { clsx } from 'clsx';

export function TopBar() {
  const { state } = useDashboard();
  const meta = state.data?.metadata;
  const [editorOpen, setEditorOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  return (
    <>
      <header className="bg-[#161b27] border-b border-surface-500 px-6 py-3">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Scenario selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Scenario</span>
            <ScenarioSelector />
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-surface-500" />

          {/* Mode tabs */}
          <InsightModeTabs />

          {/* Spacer */}
          <div className="flex-1" />

          {/* Report button */}
          <button
            onClick={() => setReportOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 border border-surface-400 hover:border-emerald-500/60 hover:text-emerald-400 hover:bg-emerald-500/5 transition-all"
          >
            <span>📄</span>
            Report
          </button>

          {/* Edit Data button */}
          <button
            onClick={() => setEditorOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 border border-surface-400 hover:border-brand-500/60 hover:text-brand-400 hover:bg-brand-500/5 transition-all"
          >
            <span>✎</span>
            Edit Data
          </button>

          {/* Metadata */}
          {meta && (
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="h-4 w-px bg-surface-500" />
              <span>{formatDate(meta.reportDate)}</span>
              <span className="h-4 w-px bg-surface-500" />
              <span
                className={clsx(
                  'px-2 py-0.5 rounded-full border text-xs font-medium',
                  meta.dataStatus === 'Final'
                    ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                    : 'border-amber-500/30 text-amber-400 bg-amber-500/10'
                )}
              >
                {meta.dataStatus}
              </span>
              <span className="h-4 w-px bg-surface-500" />
              <span>{formatDateTime(meta.lastUpdated)}</span>
            </div>
          )}
        </div>
      </header>

      <DataEditorModal isOpen={editorOpen} onClose={() => setEditorOpen(false)} />
      <WeeklyReportModal isOpen={reportOpen} onClose={() => setReportOpen(false)} />
    </>
  );
}
