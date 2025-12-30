import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "online" | "offline" | "warning" | "pass" | "fail";
  label?: string;
  className?: string;
}

const statusConfig = {
  online: {
    bg: "bg-success/15",
    text: "text-success",
    dot: "bg-success",
    defaultLabel: "Online",
  },
  offline: {
    bg: "bg-destructive/15",
    text: "text-destructive",
    dot: "bg-destructive",
    defaultLabel: "Offline",
  },
  warning: {
    bg: "bg-warning/15",
    text: "text-warning",
    dot: "bg-warning",
    defaultLabel: "Warning",
  },
  pass: {
    bg: "bg-success/15",
    text: "text-success",
    dot: "bg-success",
    defaultLabel: "Pass",
  },
  fail: {
    bg: "bg-destructive/15",
    text: "text-destructive",
    dot: "bg-destructive",
    defaultLabel: "Fail",
  },
};

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        config.bg,
        config.text,
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse-glow", config.dot)} />
      {label || config.defaultLabel}
    </span>
  );
}
