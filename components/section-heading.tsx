import { cn } from "cn";

type SectionHeadingProps = {
  kicker?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  kicker,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-8 md:mb-12", className)}>
      {kicker && (
        <p className="text-small font-medium tracking-widest uppercase opacity-70">
          {kicker}
        </p>
      )}
      <h2 className="text-h2 font-heading md:text-h1">{title}</h2>
      {description && (
        <p className="mt-3 max-w-prose text-body opacity-80">{description}</p>
      )}
    </div>
  );
}
