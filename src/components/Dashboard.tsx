import { MetricCard } from "./MetricCard";
import { StatusBadge } from "./StatusBadge";
import { ProgressRing } from "./ProgressRing";
import {
  Bot,
  Activity,
  WifiOff,
  ShieldCheck,
  Bell,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
} from "lucide-react";

const topIssues = [
  { id: 1, message: "Robot R-03 missed 2 cleanings", severity: "warning" as const },
  { id: 2, message: "Peak-hour congestion on Floor 2", severity: "warning" as const },
  { id: 3, message: "Low battery alert on R-12", severity: "warning" as const },
  { id: 4, message: "Maintenance due for R-08", severity: "warning" as const },
];

export function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time fleet monitoring and performance overview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status="pass" label="SLA: PASS" />
          <div className="flex items-center gap-2 bg-card px-3 py-1.5 rounded-lg border border-border">
            <Bell className="w-4 h-4 text-warning" />
            <span className="text-sm font-medium">4 Alerts</span>
          </div>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Robots"
          value={25}
          icon={Bot}
          status="neutral"
          subtitle="Fleet size"
        />
        <MetricCard
          title="Active"
          value={22}
          icon={Activity}
          status="success"
          trend="up"
          trendValue="2 from yesterday"
        />
        <MetricCard
          title="Offline"
          value={3}
          icon={WifiOff}
          status="error"
          subtitle="Requires attention"
        />
        <MetricCard
          title="SLA Status"
          value="PASS"
          icon={ShieldCheck}
          status="success"
          subtitle="All targets met"
        />
      </div>

      {/* Performance Rings & Today's Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Metrics */}
        <div className="lg:col-span-2 gradient-card rounded-xl p-6 border border-border/50">
          <h2 className="text-lg font-semibold text-foreground mb-6">Performance Metrics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center">
              <ProgressRing value={96} label="Completion" status="success" />
              <span className="text-xs text-muted-foreground mt-2">Target: 95%</span>
            </div>
            <div className="flex flex-col items-center">
              <ProgressRing value={98} label="Uptime" status="success" />
              <span className="text-xs text-muted-foreground mt-2">Target: 97%</span>
            </div>
            <div className="flex flex-col items-center">
              <ProgressRing value={92} label="Hygiene" status="success" />
              <span className="text-xs text-muted-foreground mt-2">Score: 92/100</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-[120px] h-[120px] rounded-full bg-primary/10 border-4 border-primary flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-primary">4.2</span>
                <span className="text-xs text-muted-foreground">hrs/day</span>
              </div>
              <span className="text-xs text-muted-foreground mt-2">Labor Savings</span>
            </div>
          </div>
        </div>

        {/* Today's Summary */}
        <div className="gradient-card rounded-xl p-6 border border-border/50">
          <h2 className="text-lg font-semibold text-foreground mb-4">Today's Summary</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Clock className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-medium">Planned</span>
              </div>
              <span className="text-xl font-bold text-foreground">120</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                </div>
                <span className="text-sm font-medium">Complete</span>
              </div>
              <span className="text-xl font-bold text-success">115</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-destructive/10">
                  <XCircle className="w-4 h-4 text-destructive" />
                </div>
                <span className="text-sm font-medium">Missed</span>
              </div>
              <span className="text-xl font-bold text-destructive">5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Issues */}
      <div className="gradient-card rounded-xl p-6 border border-border/50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Top Issues Today</h2>
          <span className="text-xs text-muted-foreground">Last updated: Just now</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {topIssues.map((issue) => (
            <div
              key={issue.id}
              className="flex items-center gap-3 p-3 bg-warning/5 border border-warning/20 rounded-lg"
            >
              <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />
              <span className="text-sm text-foreground">{issue.message}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Organization Performance Chart Placeholder */}
      <div className="gradient-card rounded-xl p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-4">Organization Performance</h2>
        <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg border border-border/50">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              {[40, 65, 80, 55, 90, 75, 85].map((height, i) => (
                <div
                  key={i}
                  className="w-8 bg-primary/60 rounded-t transition-all hover:bg-primary"
                  style={{ height: `${height}%`, animationDelay: `${i * 100}ms` }}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">Weekly Performance Trends</p>
          </div>
        </div>
      </div>
    </div>
  );
}
