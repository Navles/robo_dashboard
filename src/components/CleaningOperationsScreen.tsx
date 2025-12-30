import { useState } from "react";
import { StatusBadge } from "./StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Button } from "./ui/button";
import { Calendar } from "lucide-react";

interface CleaningOperation {
  id: string;
  robotId: string;
  location: string;
  scheduledTime: string;
  completedTime: string | null;
  status: "completed" | "missed" | "in-progress" | "scheduled";
  date: string;
}

const operations: CleaningOperation[] = [
  { id: "OP-001", robotId: "R-01", location: "Floor 1 - Lobby", scheduledTime: "09:00", completedTime: "09:12", status: "completed", date: "2024-01-15" },
  { id: "OP-002", robotId: "R-02", location: "Floor 2 - Office A", scheduledTime: "09:30", completedTime: "09:45", status: "completed", date: "2024-01-15" },
  { id: "OP-003", robotId: "R-03", location: "Floor 2 - Office B", scheduledTime: "10:00", completedTime: null, status: "missed", date: "2024-01-15" },
  { id: "OP-004", robotId: "R-01", location: "Floor 1 - Cafeteria", scheduledTime: "11:00", completedTime: "11:08", status: "completed", date: "2024-01-15" },
  { id: "OP-005", robotId: "R-04", location: "Floor 3 - Conference", scheduledTime: "12:00", completedTime: "12:15", status: "completed", date: "2024-01-15" },
  { id: "OP-006", robotId: "R-05", location: "Floor 1 - Restroom", scheduledTime: "13:00", completedTime: null, status: "missed", date: "2024-01-15" },
  { id: "OP-007", robotId: "R-06", location: "Floor 4 - Lab", scheduledTime: "14:00", completedTime: "14:05", status: "completed", date: "2024-01-15" },
  { id: "OP-008", robotId: "R-02", location: "Floor 2 - Office A", scheduledTime: "15:00", completedTime: null, status: "in-progress", date: "2024-01-15" },
  { id: "OP-009", robotId: "R-01", location: "Floor 1 - Lobby", scheduledTime: "16:00", completedTime: null, status: "scheduled", date: "2024-01-15" },
  { id: "OP-010", robotId: "R-03", location: "Floor 2 - Office B", scheduledTime: "17:00", completedTime: null, status: "scheduled", date: "2024-01-15" },
];

const statusToVariant = (status: CleaningOperation["status"]): "online" | "offline" | "warning" => {
  switch (status) {
    case "completed": return "online";
    case "missed": return "offline";
    case "in-progress": return "warning";
    default: return "warning";
  }
};

export function CleaningOperationsScreen() {
  const [selectedDate, setSelectedDate] = useState("2024-01-15");
  const [filter, setFilter] = useState<"all" | "completed" | "missed">("all");

  const filteredOperations = operations.filter((op) => {
    if (op.date !== selectedDate) return false;
    if (filter === "all") return true;
    return op.status === filter;
  });

  const stats = {
    total: operations.filter((o) => o.date === selectedDate).length,
    completed: operations.filter((o) => o.date === selectedDate && o.status === "completed").length,
    missed: operations.filter((o) => o.date === selectedDate && o.status === "missed").length,
    inProgress: operations.filter((o) => o.date === selectedDate && o.status === "in-progress").length,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Cleaning Operations</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Daily cleaning operation logs and schedules
          </p>
        </div>
        <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-lg border border-border">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent border-none text-sm focus:outline-none text-foreground"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button
          onClick={() => setFilter("all")}
          className={`gradient-card rounded-xl p-4 border transition-all ${
            filter === "all" ? "border-primary glow-primary" : "border-border/50 hover:border-border"
          }`}
        >
          <p className="text-3xl font-bold text-foreground">{stats.total}</p>
          <p className="text-sm text-muted-foreground">Total Operations</p>
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`gradient-card rounded-xl p-4 border transition-all ${
            filter === "completed" ? "border-success" : "border-border/50 hover:border-border"
          }`}
        >
          <p className="text-3xl font-bold text-success">{stats.completed}</p>
          <p className="text-sm text-muted-foreground">Completed</p>
        </button>
        <button
          onClick={() => setFilter("missed")}
          className={`gradient-card rounded-xl p-4 border transition-all ${
            filter === "missed" ? "border-destructive" : "border-border/50 hover:border-border"
          }`}
        >
          <p className="text-3xl font-bold text-destructive">{stats.missed}</p>
          <p className="text-sm text-muted-foreground">Missed</p>
        </button>
        <div className="gradient-card rounded-xl p-4 border border-border/50">
          <p className="text-3xl font-bold text-warning">{stats.inProgress}</p>
          <p className="text-sm text-muted-foreground">In Progress</p>
        </div>
      </div>

      {/* Operations Table */}
      <div className="gradient-card rounded-xl border border-border/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-muted-foreground">Operation ID</TableHead>
              <TableHead className="text-muted-foreground">Robot</TableHead>
              <TableHead className="text-muted-foreground">Location</TableHead>
              <TableHead className="text-muted-foreground">Scheduled</TableHead>
              <TableHead className="text-muted-foreground">Completed</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOperations.map((op) => (
              <TableRow key={op.id} className="border-border/50 hover:bg-muted/30">
                <TableCell className="font-medium text-foreground">{op.id}</TableCell>
                <TableCell className="text-foreground">{op.robotId}</TableCell>
                <TableCell className="text-foreground">{op.location}</TableCell>
                <TableCell className="text-muted-foreground">{op.scheduledTime}</TableCell>
                <TableCell className="text-muted-foreground">
                  {op.completedTime || "-"}
                </TableCell>
                <TableCell>
                  <StatusBadge
                    status={statusToVariant(op.status)}
                    label={op.status.charAt(0).toUpperCase() + op.status.slice(1).replace("-", " ")}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
