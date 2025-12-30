import { useState } from "react";
import { ProgressRing } from "./ProgressRing";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { MapPin, Building2, Bot } from "lucide-react";

const sites = [
  { id: "hq", name: "HQ Building", floors: 5, robots: 8, completion: 95, uptime: 97 },
  { id: "east", name: "East Wing", floors: 3, robots: 4, completion: 92, uptime: 98 },
  { id: "research", name: "Research Center", floors: 4, robots: 6, completion: 98, uptime: 99 },
];

const robotPositions = [
  { id: "R-01", x: 20, y: 30, status: "active" },
  { id: "R-02", x: 45, y: 25, status: "active" },
  { id: "R-03", x: 70, y: 45, status: "warning" },
  { id: "R-04", x: 30, y: 60, status: "active" },
  { id: "R-05", x: 55, y: 70, status: "charging" },
  { id: "R-06", x: 80, y: 35, status: "active" },
];

export function SitesScreen() {
  const [selectedSite, setSelectedSite] = useState(sites[0]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sites & Locations</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor robot locations and site performance
          </p>
        </div>
        <Select
          value={selectedSite.id}
          onValueChange={(val) => setSelectedSite(sites.find((s) => s.id === val) || sites[0])}
        >
          <SelectTrigger className="w-56 bg-card border-border">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" />
              <SelectValue />
            </div>
          </SelectTrigger>
          <SelectContent>
            {sites.map((site) => (
              <SelectItem key={site.id} value={site.id}>
                {site.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Site Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="gradient-card rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{selectedSite.floors}</p>
              <p className="text-xs text-muted-foreground">Floors</p>
            </div>
          </div>
        </div>
        <div className="gradient-card rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{selectedSite.robots}</p>
              <p className="text-xs text-muted-foreground">Robots Assigned</p>
            </div>
          </div>
        </div>
        <div className="gradient-card rounded-xl p-4 border border-border/50 flex items-center justify-center">
          <ProgressRing value={selectedSite.completion} size={80} strokeWidth={6} status="success" />
          <div className="ml-3">
            <p className="text-sm font-medium">Completion</p>
            <p className="text-xs text-muted-foreground">Today</p>
          </div>
        </div>
        <div className="gradient-card rounded-xl p-4 border border-border/50 flex items-center justify-center">
          <ProgressRing value={selectedSite.uptime} size={80} strokeWidth={6} status="success" />
          <div className="ml-3">
            <p className="text-sm font-medium">Uptime</p>
            <p className="text-xs text-muted-foreground">This Week</p>
          </div>
        </div>
      </div>

      {/* 2D Map */}
      <div className="gradient-card rounded-xl p-6 border border-border/50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Floor Map - {selectedSite.name}</h2>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
              <span className="text-muted-foreground">Active</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-warning" />
              <span className="text-muted-foreground">Warning</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-muted-foreground">Charging</span>
            </div>
          </div>
        </div>
        
        {/* Map Container */}
        <div className="relative aspect-[16/9] bg-muted/30 rounded-xl border border-border/50 overflow-hidden">
          {/* Grid Lines */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-foreground" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Building Layout (simplified representation) */}
          <div className="absolute inset-8 border-2 border-dashed border-border/50 rounded-lg">
            {/* Rooms */}
            <div className="absolute top-0 left-0 w-1/3 h-1/2 border-r border-b border-border/30 flex items-center justify-center">
              <span className="text-xs text-muted-foreground">Lobby</span>
            </div>
            <div className="absolute top-0 left-1/3 w-1/3 h-1/2 border-r border-b border-border/30 flex items-center justify-center">
              <span className="text-xs text-muted-foreground">Office A</span>
            </div>
            <div className="absolute top-0 right-0 w-1/3 h-1/2 border-b border-border/30 flex items-center justify-center">
              <span className="text-xs text-muted-foreground">Office B</span>
            </div>
            <div className="absolute bottom-0 left-0 w-1/2 h-1/2 border-r border-border/30 flex items-center justify-center">
              <span className="text-xs text-muted-foreground">Cafeteria</span>
            </div>
            <div className="absolute bottom-0 right-0 w-1/2 h-1/2 flex items-center justify-center">
              <span className="text-xs text-muted-foreground">Conference</span>
            </div>
          </div>

          {/* Robot Positions */}
          {robotPositions.map((robot) => (
            <div
              key={robot.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
              style={{ left: `${robot.x}%`, top: `${robot.y}%` }}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-all group-hover:scale-125 ${
                  robot.status === "active"
                    ? "bg-success/20 border-2 border-success"
                    : robot.status === "warning"
                    ? "bg-warning/20 border-2 border-warning"
                    : "bg-primary/20 border-2 border-primary"
                }`}
              >
                <Bot
                  className={`w-3 h-3 ${
                    robot.status === "active"
                      ? "text-success"
                      : robot.status === "warning"
                      ? "text-warning"
                      : "text-primary"
                  }`}
                />
              </div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-card border border-border rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {robot.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
