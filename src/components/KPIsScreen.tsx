import { useState } from "react";
import { ProgressRing } from "./ProgressRing";
import { StatusBadge } from "./StatusBadge";
import { Button } from "./ui/button";
import { TrendingUp, Target, Clock } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

const kpis = [
  { name: "Completion Rate", value: 96, target: 95, unit: "%", status: "pass" as const },
  { name: "Uptime", value: 98, target: 97, unit: "%", status: "pass" as const },
  { name: "Hygiene Score", value: 92, target: 90, unit: "/100", status: "pass" as const },
  { name: "Labor Savings", value: 4.2, target: null, unit: "hrs/day", status: "pass" as const },
];

const dailyData = [
  { day: "Mon", completion: 94, uptime: 97, hygiene: 90 },
  { day: "Tue", completion: 96, uptime: 98, hygiene: 91 },
  { day: "Wed", completion: 93, uptime: 96, hygiene: 88 },
  { day: "Thu", completion: 97, uptime: 99, hygiene: 93 },
  { day: "Fri", completion: 95, uptime: 97, hygiene: 91 },
  { day: "Sat", completion: 98, uptime: 99, hygiene: 94 },
  { day: "Sun", completion: 96, uptime: 98, hygiene: 92 },
];

const weeklyData = [
  { week: "W1", completion: 92, uptime: 96, hygiene: 88 },
  { week: "W2", completion: 94, uptime: 97, hygiene: 90 },
  { week: "W3", completion: 95, uptime: 98, hygiene: 91 },
  { week: "W4", completion: 96, uptime: 98, hygiene: 92 },
];

export function KPIsScreen() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly">("daily");
  const chartData = timeframe === "daily" ? dailyData : weeklyData;
  const xKey = timeframe === "daily" ? "day" : "week";

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">KPIs & Performance</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track key performance indicators and trends
          </p>
        </div>
        <div className="flex items-center gap-2 bg-card rounded-lg border border-border p-1">
          <Button
            variant={timeframe === "daily" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTimeframe("daily")}
          >
            Daily
          </Button>
          <Button
            variant={timeframe === "weekly" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTimeframe("weekly")}
          >
            Weekly
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.name}
            className="gradient-card rounded-xl p-5 border border-border/50"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{kpi.name}</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-3xl font-bold text-foreground">{kpi.value}</span>
                  <span className="text-sm text-muted-foreground">{kpi.unit}</span>
                </div>
                {kpi.target && (
                  <div className="flex items-center gap-2 mt-2">
                    <Target className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Target: {kpi.target}{kpi.unit}
                    </span>
                    <StatusBadge status={kpi.status} label="✓" />
                  </div>
                )}
              </div>
              <div className="p-2 rounded-lg bg-success/10">
                <TrendingUp className="w-5 h-5 text-success" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trend Chart */}
      <div className="gradient-card rounded-xl p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-6">Performance Trends</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="completionGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(175, 80%, 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(175, 80%, 50%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="uptimeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(145, 70%, 45%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(145, 70%, 45%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="hygieneGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(38, 90%, 55%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(38, 90%, 55%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 20%)" />
              <XAxis
                dataKey={xKey}
                stroke="hsl(215, 20%, 55%)"
                tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }}
              />
              <YAxis
                domain={[80, 100]}
                stroke="hsl(215, 20%, 55%)"
                tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222, 47%, 11%)",
                  border: "1px solid hsl(222, 30%, 20%)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "hsl(210, 40%, 96%)" }}
              />
              <Area
                type="monotone"
                dataKey="completion"
                stroke="hsl(175, 80%, 50%)"
                fill="url(#completionGradient)"
                strokeWidth={2}
                name="Completion %"
              />
              <Area
                type="monotone"
                dataKey="uptime"
                stroke="hsl(145, 70%, 45%)"
                fill="url(#uptimeGradient)"
                strokeWidth={2}
                name="Uptime %"
              />
              <Area
                type="monotone"
                dataKey="hygiene"
                stroke="hsl(38, 90%, 55%)"
                fill="url(#hygieneGradient)"
                strokeWidth={2}
                name="Hygiene Score"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-primary rounded" />
            <span className="text-xs text-muted-foreground">Completion</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-success rounded" />
            <span className="text-xs text-muted-foreground">Uptime</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-warning rounded" />
            <span className="text-xs text-muted-foreground">Hygiene</span>
          </div>
        </div>
      </div>
    </div>
  );
}
