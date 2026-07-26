import { ArrowRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  showArrow?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  showArrow = true,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium tracking-tight transition-all duration-200 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-foreground text-background hover:opacity-90 shadow-sm active:scale-[0.98]",
    secondary:
      "bg-duoplex-blue text-white hover:bg-duoplex-blue-dim shadow-sm active:scale-[0.98]",
    outline:
      "border border-charcoal-border bg-background text-foreground hover:bg-charcoal-light",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {showArrow && <ArrowRight className="w-4 h-4" />}
    </button>
  );
}
