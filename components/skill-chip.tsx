import { Badge } from "@/components/ui/badge";
import { cn } from "cn";

type SkillChipProps = {
  label: string;
  className?: string;
};

export function SkillChip({ label, className }: SkillChipProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-auto rounded-full border-border bg-card px-3 py-1 text-sm font-normal",
        className
      )}
    >
      {label}
    </Badge>
  );
}
