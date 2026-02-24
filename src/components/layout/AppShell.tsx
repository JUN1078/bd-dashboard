import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { AIInsightPanel } from '../ai/AIInsightPanel';
import { RevenuePerformanceView } from '../views/RevenuePerformanceView';
import { OpportunityHealthView } from '../views/OpportunityHealthView';
import { QualityLeadsView } from '../views/QualityLeadsView';
import { MarketingActionView } from '../views/MarketingActionView';
import { ExecutiveSummaryBox } from '../summary/ExecutiveSummaryBox';
import { PageLoader } from '../shared/LoadingSpinner';
import { useDashboard } from '../../context/DashboardContext';
import { useDashboardData } from '../../hooks/useDashboardData';
import { useScenarioMetrics } from '../../hooks/useScenarioMetrics';

export function AppShell() {
  useDashboardData();
  const { state } = useDashboard();
  const { summary, leads, channels } = useScenarioMetrics();
  const { isLoading, error, data, selectedMode, selectedScenario } = state;

  if (isLoading) return <PageLoader />;

  if (error || !data || !summary || !leads) {
    return (
      <div className="min-h-screen bg-[#0f1117] flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-red-400 font-semibold">Failed to load dashboard data</p>
          <p className="text-slate-500 text-sm">{error ?? 'Unknown error'}</p>
          <p className="text-slate-600 text-xs">
            Ensure <code className="text-slate-400">src/data/dashboard-data.json</code> exists and is valid.
          </p>
        </div>
      </div>
    );
  }

  const renderView = () => {
    switch (selectedMode) {
      case 'revenue-performance':
        return <RevenuePerformanceView summary={summary} />;
      case 'opportunity-health':
        return <OpportunityHealthView opportunities={data.opportunities} />;
      case 'quality-leads':
        return <QualityLeadsView leads={leads} channels={channels} opportunities={data.opportunities} />;
      case 'marketing-action':
        return <MarketingActionView channels={channels} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0f1117] overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-5 space-y-4">
          {renderView()}
          <ExecutiveSummaryBox
            summary={summary}
            leads={leads}
            scenario={selectedScenario}
            channels={channels}
          />
        </main>
      </div>

      {/* Right AI Panel */}
      <AIInsightPanel
        summary={summary}
        leads={leads}
        channels={channels}
        scenario={selectedScenario}
      />
    </div>
  );
}
