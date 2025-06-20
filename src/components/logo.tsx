
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative">
        <div className="absolute -inset-1 rounded-full blur-sm bg-primary/50"></div>
        <div className="relative w-8 h-8 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
          H<span className="text-xs absolute top-1.5 right-1">2</span>
        </div>
      </div>
      <span className="font-bold text-lg tracking-tight">
        H<span className="text-xs">2</span>O<span className="text-primary">WISE</span>
      </span>
    </div>
  );
}
