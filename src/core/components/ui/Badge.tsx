import * as React from "react";
import { cn } from "@/core/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'info' | 'success' | 'warning' | 'danger' | 'secondary' | 'outline' | 'amber';
  glow?: boolean;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'secondary', glow = false, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold select-none border transition-colors",
          {
            "bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900/50":
              variant === 'info',
            "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50":
              variant === 'success',
            "bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/50":
              variant === 'warning',
            "bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-900/50":
              variant === 'danger',
            "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700":
              variant === 'secondary',
            "bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-900/50":
              variant === 'amber',
            "bg-transparent text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700":
              variant === 'outline',

            // Glow effect
            "shadow-[0_0_8px_rgba(16,185,129,0.2)] animate-pulse": glow && variant === 'success',
            "shadow-[0_0_8px_rgba(239,68,68,0.2)] animate-pulse": glow && variant === 'danger',
            "shadow-[0_0_8px_rgba(245,158,11,0.2)] animate-pulse": glow && variant === 'warning',
            "shadow-[0_0_8px_rgba(59,130,246,0.2)]": glow && variant === 'info',
          },
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";
