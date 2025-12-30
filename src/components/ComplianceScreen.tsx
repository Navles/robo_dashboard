import { StatusBadge } from "./StatusBadge";
import { ShieldCheck, Beaker, MapPin, AlertTriangle, FileCheck, Calendar } from "lucide-react";

interface ComplianceItem {
  id: string;
  name: string;
  status: "pass" | "warning" | "fail";
  lastChecked: string;
  icon: React.ElementType;
  details?: string;
}

const complianceItems: ComplianceItem[] = [
  { id: "1", name: "Approved Chemicals", status: "pass", lastChecked: "2024-01-15", icon: Beaker, details: "All chemicals meet EPA standards" },
  { id: "2", name: "Geofencing", status: "pass", lastChecked: "2024-01-15", icon: MapPin, details: "All robots within designated zones" },
  { id: "3", name: "Safety Incidents", status: "pass", lastChecked: "2024-01-15", icon: AlertTriangle, details: "0 incidents this month" },
  { id: "4", name: "Last Audit", status: "pass", lastChecked: "2024-01-10", icon: FileCheck, details: "Passed with no findings" },
];

const auditHistory = [
  { date: "2024-01-10", type: "Internal Audit", result: "Passed", findings: 0 },
  { date: "2023-12-15", type: "External Audit", result: "Passed", findings: 1 },
  { date: "2023-11-20", type: "Safety Inspection", result: "Passed", findings: 0 },
  { date: "2023-10-05", type: "Internal Audit", result: "Passed", findings: 2 },
];

export function ComplianceScreen() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Compliance & Safety</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor compliance status and safety metrics
          </p>
        </div>
        <StatusBadge status="pass" label="All Checks Passed" />
      </div>

      {/* Compliance Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {complianceItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="gradient-card rounded-xl p-6 border border-border/50"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${
                  item.status === "pass" ? "bg-success/10" :
                  item.status === "warning" ? "bg-warning/10" : "bg-destructive/10"
                }`}>
                  <Icon className={`w-6 h-6 ${
                    item.status === "pass" ? "text-success" :
                    item.status === "warning" ? "text-warning" : "text-destructive"
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">{item.name}</h3>
                    <StatusBadge status={item.status} />
                  </div>
                  {item.details && (
                    <p className="text-sm text-muted-foreground mt-2">{item.details}</p>
                  )}
                  <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    Last checked: {item.lastChecked}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Card */}
      <div className="gradient-card rounded-xl p-6 border border-border/50">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 rounded-xl bg-success/10">
            <ShieldCheck className="w-8 h-8 text-success" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">100% Compliant</h2>
            <p className="text-sm text-muted-foreground">All safety and compliance checks passed</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-muted/30 rounded-lg text-center">
            <p className="text-2xl font-bold text-success">✓</p>
            <p className="text-xs text-muted-foreground mt-1">Chemicals Approved</p>
          </div>
          <div className="p-4 bg-muted/30 rounded-lg text-center">
            <p className="text-2xl font-bold text-success">✓</p>
            <p className="text-xs text-muted-foreground mt-1">Geofencing Active</p>
          </div>
          <div className="p-4 bg-muted/30 rounded-lg text-center">
            <p className="text-2xl font-bold text-foreground">0</p>
            <p className="text-xs text-muted-foreground mt-1">Safety Incidents</p>
          </div>
          <div className="p-4 bg-muted/30 rounded-lg text-center">
            <p className="text-2xl font-bold text-success">✓</p>
            <p className="text-xs text-muted-foreground mt-1">Audit Passed</p>
          </div>
        </div>
      </div>

      {/* Audit History */}
      <div className="gradient-card rounded-xl p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-4">Audit History</h2>
        <div className="space-y-3">
          {auditHistory.map((audit, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-muted/30 rounded-lg"
            >
              <div className="flex items-center gap-4">
                <div className="text-sm text-muted-foreground w-24">{audit.date}</div>
                <div>
                  <p className="font-medium text-foreground">{audit.type}</p>
                  <p className="text-xs text-muted-foreground">{audit.findings} findings</p>
                </div>
              </div>
              <StatusBadge
                status={audit.result === "Passed" ? "pass" : "fail"}
                label={audit.result}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
