type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
};

export default function Button({
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const variants = {
    primary:
      "bg-[var(--primary)] text-white hover:opacity-90",

    secondary:
      "bg-[var(--secondary)] text-white hover:opacity-90",

    outline:
      "border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white",
  };

  return (
    <button
      className={`px-8 py-3 rounded-xl font-semibold transition shadow-md ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}