import { useState } from "react";
import { StatusBadge } from "./StatusBadge";
import { Button } from "./ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Bell, AlertTriangle, CheckCircle2, Clock, XCircle } from "lucide-react";

interface Alert {
  id: string;
  type: "error" | "warning" | "info";
  description: string;
  severity: "high" | "medium" | "low";
  status: "open" | "acknowledged" | "resolved";
  createdAt: string;
  acknowledgedAt?: string;
}

const alerts: Alert[] = [
  { id: "ALT-001", type: "error", description: "Robot R-05 battery critically low", severity: "high", status: "open", createdAt: "2024-01-15 14:30" },
  { id: "ALT-002", type: "warning", description: "Robot R-03 missed scheduled cleaning", severity: "medium", status: "acknowledged", createdAt: "2024-01-15 12:00", acknowledgedAt: "2024-01-15 12:15" },
  { id: "ALT-003", type: "warning", description: "Peak congestion detected on Floor 2", severity: "medium", status: "open", createdAt: "2024-01-15 11:45" },
  { id: "ALT-004", type: "info", description: "Maintenance scheduled for R-08", severity: "low", status: "resolved", createdAt: "2024-01-15 09:00" },
  { id: "ALT-005", type: "error", description: "Connectivity lost with Robot R-12", severity: "high", status: "acknowledged", createdAt: "2024-01-15 08:30", acknowledgedAt: "2024-01-15 08:45" },
];

const typeIcons = {
  error: XCircle,
  warning: AlertTriangle,
  info: Bell,
};

const typeColors = {
  error: "text-destructive",
  warning: "text-warning",
  info: "text-primary",
};

const severityColors = {
  high: "bg-destructive/10 text-destructive border-destructive/30",
  medium: "bg-warning/10 text-warning border-warning/30",
  low: "bg-primary/10 text-primary border-primary/30",
};

export function AlertsScreen() {
  const [filter, setFilter] = useState<"all" | "open" | "acknowledged" | "resolved">("all");

  const filteredAlerts = filter === "all" ? alerts : alerts.filter((a) => a.status === filter);

  const stats = {
    open: alerts.filter((a) => a.status === "open").length,
    acknowledged: alerts.filter((a) => a.status === "acknowledged").length,
    resolved: alerts.filter((a) => a.status === "resolved").length,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Alerts & Incidents</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor and manage system alerts
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-card px-3 py-2 rounded-lg border border-border">
          <Clock className="w-3 h-3" />
          SLA: Acknowledge within 2 hours
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <button
          onClick={() => setFilter(filter === "open" ? "all" : "open")}
          className={`gradient-card rounded-xl p-4 border transition-all ${
            filter === "open" ? "border-destructive" : "border-border/50 hover:border-border"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-destructive/10">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-foreground">{stats.open}</p>
              <p className="text-xs text-muted-foreground">Open</p>
            </div>
          </div>
        </button>
        <button
          onClick={() => setFilter(filter === "acknowledged" ? "all" : "acknowledged")}
          className={`gradient-card rounded-xl p-4 border transition-all ${
            filter === "acknowledged" ? "border-warning" : "border-border/50 hover:border-border"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-warning/10">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-foreground">{stats.acknowledged}</p>
              <p className="text-xs text-muted-foreground">Acknowledged</p>
            </div>
          </div>
        </button>
        <button
          onClick={() => setFilter(filter === "resolved" ? "all" : "resolved")}
          className={`gradient-card rounded-xl p-4 border transition-all ${
            filter === "resolved" ? "border-success" : "border-border/50 hover:border-border"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-success/10">
              <CheckCircle2 className="w-5 h-5 text-success" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-foreground">{stats.resolved}</p>
              <p className="text-xs text-muted-foreground">Resolved</p>
            </div>
          </div>
        </button>
      </div>

      {/* Alerts Table */}
      <div className="gradient-card rounded-xl border border-border/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-muted-foreground">Type</TableHead>
              <TableHead className="text-muted-foreground">Description</TableHead>
              <TableHead className="text-muted-foreground">Severity</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground">Created</TableHead>
              <TableHead className="text-muted-foreground text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAlerts.map((alert) => {
              const Icon = typeIcons[alert.type];
              return (
                <TableRow key={alert.id} className="border-border/50 hover:bg-muted/30">
                  <TableCell>
                    <Icon className={`w-5 h-5 ${typeColors[alert.type]}`} />
                  </TableCell>
                  <TableCell className="font-medium text-foreground max-w-md">
                    {alert.description}
                  </TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 text-xs rounded border ${severityColors[alert.severity]}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      status={alert.status === "open" ? "offline" : alert.status === "acknowledged" ? "warning" : "online"}
                      label={alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                    />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {alert.createdAt}
                  </TableCell>
                  <TableCell className="text-right">
                    {alert.status === "open" && (
                      <Button size="sm" variant="outline">
                        Acknowledge
                      </Button>
                    )}
                    {alert.status === "acknowledged" && (
                      <Button size="sm">
                        Resolve
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
