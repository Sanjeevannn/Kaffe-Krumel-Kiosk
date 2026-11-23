import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "01 Choose" },
  { id: 2, label: "02 Customize" },
  { id: 3, label: "03 Review & pay" },
] as const;

interface OrderStepperProps {
  currentStep?: 1 | 2 | 3;
  className?: string;
}

export function OrderStepper({
  currentStep = 1,
  className,
}: OrderStepperProps) {
  return (
    <nav
      aria-label="Order progress"
      className={cn(
        "flex shrink-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 px-[var(--kiosk-pad-x)] pb-[clamp(0.65rem,1.8cqh,1.25rem)] pt-[clamp(0.4rem,1.2cqh,0.75rem)] text-[clamp(0.7rem,1.7cqi,0.875rem)]",
        className,
      )}
    >
      {STEPS.map((step, index) => {
        const active = step.id === currentStep;
        return (
          <span key={step.id} className="flex items-center gap-2">
            {index > 0 && (
              <span className="text-neutral-400" aria-hidden>
                /
              </span>
            )}
            <span
              className={cn(
                "font-medium",
                active ? "text-[#1a1a1a]" : "text-neutral-400",
              )}
            >
              {step.label}
            </span>
          </span>
        );
      })}
    </nav>
  );
}
