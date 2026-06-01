interface TagProps {
  children: React.ReactNode;
  active?: boolean;
}

export function Tag({ children, active = false }: TagProps) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
        active
          ? "bg-primary text-on-primary"
          : "bg-surface-container-highest text-on-surface-variant"
      }`}
    >
      {children}
    </span>
  );
}
