import { Button } from "./ui/button";
import { FileText, Download, FileSpreadsheet, Calendar } from "lucide-react";

interface Report {
  id: string;
  name: string;
  description: string;
  formats: ("pdf" | "excel")[];
  lastGenerated?: string;
}

const reports: Report[] = [
  {
    id: "daily-pilot",
    name: "Daily Pilot Report",
    description: "Comprehensive daily overview of all cleaning operations and robot performance",
    formats: ["pdf", "excel"],
    lastGenerated: "2024-01-15 18:00",
  },
  {
    id: "kpi-summary",
    name: "KPI Summary Report",
    description: "Key performance indicators summary with trend analysis",
    formats: ["pdf"],
    lastGenerated: "2024-01-15 06:00",
  },
  {
    id: "accessory",
    name: "Accessory Report",
    description: "Consumables usage and inventory status report",
    formats: ["pdf"],
    lastGenerated: "2024-01-14 23:00",
  },
  {
    id: "maintenance",
    name: "Maintenance Report",
    description: "Robot maintenance history and upcoming schedule",
    formats: ["pdf", "excel"],
    lastGenerated: "2024-01-13 12:00",
  },
  {
    id: "incident",
    name: "Incident Report",
    description: "Summary of alerts and incidents with resolution times",
    formats: ["pdf"],
    lastGenerated: "2024-01-15 08:00",
  },
];

export function ReportsScreen() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Generate and download operational reports
          </p>
        </div>
        <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-lg border border-border">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Report Period:</span>
          <select className="bg-transparent border-none text-sm focus:outline-none text-foreground">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This month</option>
            <option>Last month</option>
          </select>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="gradient-card rounded-xl p-6 border border-border/50 hover:border-primary/30 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{report.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                {report.lastGenerated && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Last generated: {report.lastGenerated}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
              {report.formats.includes("pdf") && (
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-3 h-3" />
                  PDF
                </Button>
              )}
              {report.formats.includes("excel") && (
                <Button variant="outline" size="sm" className="gap-2">
                  <FileSpreadsheet className="w-3 h-3" />
                  Excel
                </Button>
              )}
              <Button size="sm" className="ml-auto">
                Generate
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="gradient-card rounded-xl p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-4">Report Generation Stats</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <p className="text-2xl font-bold text-foreground">156</p>
            <p className="text-xs text-muted-foreground">Reports This Month</p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <p className="text-2xl font-bold text-foreground">42</p>
            <p className="text-xs text-muted-foreground">PDF Downloads</p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <p className="text-2xl font-bold text-foreground">28</p>
            <p className="text-xs text-muted-foreground">Excel Exports</p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <p className="text-2xl font-bold text-foreground">5</p>
            <p className="text-xs text-muted-foreground">Scheduled Reports</p>
          </div>
        </div>
      </div>
    </div>
  );
}
