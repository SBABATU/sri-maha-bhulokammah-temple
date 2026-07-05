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
  const styles = {
    primary:
      "bg-[#0B3D91] hover:bg-blue-800 text-white",
    secondary:
      "bg-[#F28C28] hover:bg-orange-600 text-white",
    outline:
      "border-2 border-[#0B3D91] text-[#0B3D91] hover:bg-[#0B3D91] hover:text-white",
  };

  return (
    <button
      className={`
        px-8
        py-3
        rounded-xl
        font-semibold
        transition-all
        duration-300
        shadow-md
        hover:shadow-xl
        ${styles[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}