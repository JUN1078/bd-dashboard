import { SectionHeader } from '../shared/SectionHeader';
import { MarketingChannelTable } from '../tables/MarketingChannelTable';
import type { MarketingChannelRecommendation } from '../../types';
import { formatNumber } from '../../utils/formatters';

interface MarketingActionViewProps {
  channels: MarketingChannelRecommendation[];
}

export function MarketingActionView({ channels }: MarketingActionViewProps) {
  const scalable = channels.filter((c) => c.action === 'Scale');
  const optimize = channels.filter((c) => c.action === 'Optimize');
  const pause = channels.filter((c) => c.action === 'Pause');

  const scalableLeads = scalable.reduce((s, c) => s + c.channel.monthlyLeads, 0);
  const pauseLeads = pause.reduce((s, c) => s + c.channel.monthlyLeads, 0);

  return (
    <div className="space-y-4">
      {/* Action Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="card p-4 border border-emerald-500/20">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Scale</p>
          </div>
          <p className="text-2xl font-bold text-slate-100">{scalable.length}</p>
          <p className="text-xs text-slate-500">channels to scale</p>
          <p className="text-xs text-emerald-400 mt-1">{formatNumber(scalableLeads)} leads/mo available</p>
          <ul className="mt-2 space-y-0.5">
            {scalable.map((c) => (
              <li key={c.channel.name} className="text-xs text-slate-400">• {c.channel.name}</li>
            ))}
          </ul>
        </div>

        <div className="card p-4 border border-amber-500/20">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Optimize</p>
          </div>
          <p className="text-2xl font-bold text-slate-100">{optimize.length}</p>
          <p className="text-xs text-slate-500">channels to optimize</p>
          <p className="text-xs text-amber-400 mt-1">Test and improve performance</p>
          <ul className="mt-2 space-y-0.5">
            {optimize.map((c) => (
              <li key={c.channel.name} className="text-xs text-slate-400">• {c.channel.name}</li>
            ))}
          </ul>
        </div>

        <div className="card p-4 border border-red-500/20">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <p className="text-xs font-semibold text-red-400 uppercase tracking-wider">Pause</p>
          </div>
          <p className="text-2xl font-bold text-slate-100">{pause.length}</p>
          <p className="text-xs text-slate-500">channels to pause</p>
          {pause.length > 0 && (
            <p className="text-xs text-red-400 mt-1">
              Reallocate {formatNumber(pauseLeads)} leads/mo budget
            </p>
          )}
          <ul className="mt-2 space-y-0.5">
            {pause.map((c) => (
              <li key={c.channel.name} className="text-xs text-slate-400">• {c.channel.name}</li>
            ))}
            {pause.length === 0 && <li className="text-xs text-slate-600">No channels to pause</li>}
          </ul>
        </div>
      </div>

      {/* Rule Logic Explanation */}
      <div className="card p-4">
        <SectionHeader
          title="Rule-Based Classification Logic"
          subtitle="How channels are categorized"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-3">
            <p className="text-emerald-400 font-semibold mb-1">Scale</p>
            <p className="text-slate-400">Conversion Rate ≥ 25% <span className="text-slate-600">AND</span></p>
            <p className="text-slate-400">Cost per Lead ≤ Rp 50K</p>
          </div>
          <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-3">
            <p className="text-red-400 font-semibold mb-1">Pause</p>
            <p className="text-slate-400">Conversion Rate &lt; 12% <span className="text-slate-600">OR</span></p>
            <p className="text-slate-400">Cost per Lead &gt; Rp 150K</p>
          </div>
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-3">
            <p className="text-amber-400 font-semibold mb-1">Optimize</p>
            <p className="text-slate-400">Everything else —</p>
            <p className="text-slate-400">moderate performance, test & improve</p>
          </div>
        </div>
      </div>

      {/* Full Channel Table */}
      <div className="card p-4">
        <SectionHeader
          title="All Marketing Channels"
          subtitle="Complete channel performance and recommended actions"
        />
        <MarketingChannelTable channels={channels} />
      </div>
    </div>
  );
}
