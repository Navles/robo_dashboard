import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  status?: "success" | "warning" | "error" | "neutral";
  className?: string;
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  status = "neutral",
  className,
}: MetricCardProps) {
  const statusColors = {
    success: "text-success",
    warning: "text-warning",
    error: "text-destructive",
    neutral: "text-foreground",
  };

  const statusBgColors = {
    success: "bg-success/10",
    warning: "bg-warning/10",
    error: "bg-destructive/10",
    neutral: "bg-muted",
  };

  return (
    <div
      className={cn(
        "gradient-card rounded-xl p-5 border border-border/50 hover:border-primary/30 transition-all duration-300 animate-slide-up",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className={cn("text-3xl font-bold mt-1", statusColors[status])}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          )}
          {trend && trendValue && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={cn(
                  "text-xs font-medium",
                  trend === "up" ? "text-success" : trend === "down" ? "text-destructive" : "text-muted-foreground"
                )}
              >
                {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trendValue}
              </span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn("p-2.5 rounded-lg", statusBgColors[status])}>
            <Icon className={cn("w-5 h-5", statusColors[status])} />
          </div>
        )}
      </div>
    </div>
  );
}
