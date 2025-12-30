import { ProgressRing } from "./ProgressRing";
import { Wrench, Droplets, Package, AlertCircle } from "lucide-react";

interface MaintenanceItem {
  id: string;
  name: string;
  current: number;
  max: number;
  unit: string;
  icon: React.ElementType;
  status: "good" | "warning" | "critical";
}

const maintenanceItems: MaintenanceItem[] = [
  { id: "1", name: "Cleaning Brushes", current: 850, max: 1000, unit: "hours", icon: Wrench, status: "good" },
  { id: "2", name: "Cleaning Liquid", current: 100, max: 1000, unit: "ml", icon: Droplets, status: "critical" },
  { id: "3", name: "Waste Bags", current: 45, max: 100, unit: "bags", icon: Package, status: "warning" },
  { id: "4", name: "HEPA Filter", current: 720, max: 1000, unit: "hours", icon: Wrench, status: "good" },
  { id: "5", name: "Gloves (Disposable)", current: 90, max: 1000, unit: "pairs", icon: Package, status: "critical" },
  { id: "6", name: "Motor Lubricant", current: 650, max: 1000, unit: "ml", icon: Droplets, status: "good" },
];

const statusColors = {
  good: "success" as const,
  warning: "warning" as const,
  critical: "error" as const,
};

const robots = [
  { id: "R-01", name: "CleanBot Alpha", nextMaintenance: "2024-01-20", status: "good" },
  { id: "R-02", name: "CleanBot Beta", nextMaintenance: "2024-01-18", status: "warning" },
  { id: "R-03", name: "CleanBot Gamma", nextMaintenance: "2024-01-15", status: "critical" },
  { id: "R-04", name: "CleanBot Delta", nextMaintenance: "2024-01-25", status: "good" },
  { id: "R-05", name: "CleanBot Epsilon", nextMaintenance: "2024-01-22", status: "good" },
];

export function MaintenanceScreen() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Maintenance</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track consumables and maintenance schedules
        </p>
      </div>

      {/* Consumables Overview */}
      <div className="gradient-card rounded-xl p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-6">Consumables Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {maintenanceItems.map((item) => {
            const Icon = item.icon;
            const percentage = Math.round((item.current / item.max) * 100);

            return (
              <div
                key={item.id}
                className="p-4 bg-muted/30 rounded-xl border border-border/50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      item.status === "good" ? "bg-success/10" :
                      item.status === "warning" ? "bg-warning/10" : "bg-destructive/10"
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        item.status === "good" ? "text-success" :
                        item.status === "warning" ? "text-warning" : "text-destructive"
                      }`} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.current} / {item.max} {item.unit}
                      </p>
                    </div>
                  </div>
                  {item.status === "critical" && (
                    <AlertCircle className="w-5 h-5 text-destructive animate-pulse" />
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <ProgressRing
                    value={percentage}
                    size={64}
                    strokeWidth={5}
                    status={statusColors[item.status]}
                  />
                  <div className="flex-1">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          item.status === "good" ? "bg-success" :
                          item.status === "warning" ? "bg-warning" : "bg-destructive"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.status === "critical" ? "Needs refill" :
                       item.status === "warning" ? "Running low" : "Sufficient"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Robot Maintenance Schedule */}
      <div className="gradient-card rounded-xl p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-6">Robot Maintenance Schedule</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {robots.map((robot) => (
            <div
              key={robot.id}
              className={`p-4 rounded-xl border transition-all ${
                robot.status === "critical"
                  ? "bg-destructive/5 border-destructive/30"
                  : robot.status === "warning"
                  ? "bg-warning/5 border-warning/30"
                  : "bg-muted/30 border-border/50"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium text-foreground">{robot.id}</p>
                  <p className="text-sm text-muted-foreground">{robot.name}</p>
                </div>
                <div className={`w-3 h-3 rounded-full ${
                  robot.status === "critical" ? "bg-destructive animate-pulse" :
                  robot.status === "warning" ? "bg-warning" : "bg-success"
                }`} />
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Wrench className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Next:</span>
                <span className={`font-medium ${
                  robot.status === "critical" ? "text-destructive" :
                  robot.status === "warning" ? "text-warning" : "text-foreground"
                }`}>
                  {robot.nextMaintenance}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
