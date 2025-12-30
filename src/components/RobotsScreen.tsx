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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Bot, Battery, MapPin, Calendar, Settings, Eye, Plus } from "lucide-react";

interface Robot {
  id: string;
  name: string;
  status: "online" | "offline" | "warning";
  battery: number;
  location: string;
  lastMaintenance: string;
  organization: string;
}

const robots: Robot[] = [
  { id: "R-01", name: "CleanBot Alpha", status: "online", battery: 85, location: "Floor 1 - Lobby", lastMaintenance: "2024-01-10", organization: "HQ Building" },
  { id: "R-02", name: "CleanBot Beta", status: "online", battery: 92, location: "Floor 2 - Office A", lastMaintenance: "2024-01-08", organization: "HQ Building" },
  { id: "R-03", name: "CleanBot Gamma", status: "warning", battery: 23, location: "Floor 2 - Office B", lastMaintenance: "2024-01-05", organization: "HQ Building" },
  { id: "R-04", name: "CleanBot Delta", status: "online", battery: 78, location: "Floor 3 - Conference", lastMaintenance: "2024-01-12", organization: "East Wing" },
  { id: "R-05", name: "CleanBot Epsilon", status: "offline", battery: 0, location: "Charging Station", lastMaintenance: "2024-01-01", organization: "East Wing" },
  { id: "R-06", name: "CleanBot Zeta", status: "online", battery: 65, location: "Floor 1 - Cafeteria", lastMaintenance: "2024-01-11", organization: "HQ Building" },
  { id: "R-07", name: "CleanBot Eta", status: "online", battery: 88, location: "Floor 4 - Lab", lastMaintenance: "2024-01-09", organization: "Research Center" },
  { id: "R-08", name: "CleanBot Theta", status: "warning", battery: 15, location: "Floor 3 - Restroom", lastMaintenance: "2023-12-28", organization: "HQ Building" },
];

const organizations = ["All Organizations", "HQ Building", "East Wing", "Research Center"];

export function RobotsScreen() {
  const [selectedOrg, setSelectedOrg] = useState("All Organizations");
  const [selectedRobot, setSelectedRobot] = useState<Robot | null>(null);

  const filteredRobots = selectedOrg === "All Organizations"
    ? robots
    : robots.filter((r) => r.organization === selectedOrg);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Robots / Fleet</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage and monitor your cleaning robot fleet
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Robot
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Organization:</span>
          <Select value={selectedOrg} onValueChange={setSelectedOrg}>
            <SelectTrigger className="w-48 bg-card border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {organizations.map((org) => (
                <SelectItem key={org} value={org}>
                  {org}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2 ml-auto text-sm text-muted-foreground">
          <Bot className="w-4 h-4" />
          <span>{filteredRobots.length} robots</span>
        </div>
      </div>

      {/* Robot Table */}
      <div className="gradient-card rounded-xl border border-border/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-muted-foreground">ID</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground">Battery</TableHead>
              <TableHead className="text-muted-foreground">Location</TableHead>
              <TableHead className="text-muted-foreground">Last Maintenance</TableHead>
              <TableHead className="text-muted-foreground text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRobots.map((robot) => (
              <TableRow
                key={robot.id}
                className="border-border/50 cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => setSelectedRobot(robot)}
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <span className="font-medium text-foreground">{robot.id}</span>
                      <p className="text-xs text-muted-foreground">{robot.name}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={robot.status} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Battery
                      className={`w-4 h-4 ${
                        robot.battery > 50
                          ? "text-success"
                          : robot.battery > 20
                          ? "text-warning"
                          : "text-destructive"
                      }`}
                    />
                    <span className="text-sm">{robot.battery}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm">{robot.location}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm">{robot.lastMaintenance}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                          <Eye className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-card border-border">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <Bot className="w-5 h-5 text-primary" />
                            {robot.name} - Specifications
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs text-muted-foreground">Model</p>
                              <p className="font-medium">Janitor Pro X500</p>
                            </div>
                            <div className="p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs text-muted-foreground">Serial Number</p>
                              <p className="font-medium">JP-{robot.id}-2024</p>
                            </div>
                            <div className="p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs text-muted-foreground">Firmware</p>
                              <p className="font-medium">v3.2.1</p>
                            </div>
                            <div className="p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs text-muted-foreground">Coverage Area</p>
                              <p className="font-medium">500 sq ft/hr</p>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Selected Robot Info */}
      {selectedRobot && (
        <div className="gradient-card rounded-xl p-6 border border-border/50">
          <h3 className="text-lg font-semibold mb-4">Today's Schedule - {selectedRobot.id}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted/30 rounded-lg border border-border/50">
              <h4 className="text-sm font-medium text-success mb-2">✓ Completed</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>09:00 - Lobby cleaning</li>
                <li>11:00 - Office A cleaning</li>
                <li>14:00 - Cafeteria cleaning</li>
              </ul>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg border border-border/50">
              <h4 className="text-sm font-medium text-primary mb-2">↻ Upcoming</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>16:00 - Conference Room</li>
                <li>18:00 - Evening Lobby</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
