import { SectionHeader } from '../shared/SectionHeader';
import { WinRateCard } from '../metrics/WinRateCard';
import { FunnelChart } from '../charts/FunnelChart';
import type { OpportunitiesConfig } from '../../types';
import { formatCurrency, formatNumber, formatPercent } from '../../utils/formatters';
import { clsx } from 'clsx';

interface OpportunityHealthViewProps {
  opportunities: OpportunitiesConfig;
}

export function OpportunityHealthView({ opportunities }: OpportunityHealthViewProps) {
  const { stages } = opportunities;
  const totalCount = stages.reduce((s, st) => s + st.count, 0);

  // Late-stage = Negotiation + Closing
  const lateStage = stages
    .filter((s) => s.name === 'Negotiation' || s.name === 'Closing')
    .reduce((s, st) => s + st.totalValue, 0);
  const totalValue = stages.reduce((s, st) => s + st.totalValue, 0);
  const lateStagePercent = totalValue > 0 ? (lateStage / totalValue) * 100 : 0;
  const isLateStageLow = lateStagePercent < 15;

  return (
    <div className="space-y-4">
      {/* Overview */}
      <WinRateCard opportunities={opportunities} />

      {/* Funnel + Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Funnel Chart */}
        <div className="card p-4">
          <SectionHeader
            title="Opportunity Funnel"
            subtitle="Deal count by stage"
          />
          <FunnelChart stages={stages} />
        </div>

        {/* Stage Breakdown Table */}
        <div className="card p-4">
          <SectionHeader
            title="Stage Distribution"
            subtitle="Value and count by pipeline stage"
          />
          <div className="space-y-2">
            {stages.map((stage, i) => {
              const countPct = totalCount > 0 ? (stage.count / totalCount) * 100 : 0;
              const isLate = stage.name === 'Negotiation' || stage.name === 'Closing';
              return (
                <div key={stage.name}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={clsx(
                          'inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold',
                          isLate
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-brand-500/20 text-brand-400'
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="text-slate-300 font-medium">{stage.name}</span>
                      {isLate && (
                        <span className="text-[10px] text-emerald-400 border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-0.5 rounded-full">
                          Late
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <span>{formatNumber(stage.count)} deals</span>
                      <span className="font-medium text-slate-200">{formatCurrency(stage.totalValue)}</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-surface-500 rounded-full overflow-hidden">
                    <div
                      className={clsx(
                        'h-full rounded-full',
                        isLate ? 'bg-emerald-400' : 'bg-brand-500'
                      )}
                      style={{ width: `${countPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Late-stage coverage indicator */}
      <div className={clsx('card p-4 border', isLateStageLow ? 'border-amber-500/30' : 'border-emerald-500/20')}>
        <div className="flex items-start gap-4">
          <div
            className={clsx(
              'w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0',
              isLateStageLow ? 'bg-amber-500/20' : 'bg-emerald-500/20'
            )}
          >
            {isLateStageLow ? '⚠️' : '✅'}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-200 mb-1">
              Late-Stage Pipeline Coverage
            </p>
            <p className="text-xs text-slate-400">
              Negotiation + Closing stages represent{' '}
              <span className={clsx('font-semibold', isLateStageLow ? 'text-amber-400' : 'text-emerald-400')}>
                {formatPercent(lateStagePercent / 100, 1)}
              </span>{' '}
              of total pipeline value ({formatCurrency(lateStage)} of {formatCurrency(totalValue)}).
              {isLateStageLow
                ? ' This is below the recommended 20%+ threshold — consider accelerating mid-stage deals.'
                : ' Late-stage concentration is healthy and supports near-term revenue generation.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
