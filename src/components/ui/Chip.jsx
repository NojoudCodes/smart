export default function Chip({ active, onClick, children, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        active ? "bg-brand text-white" : "bg-card text-mute hover:bg-surface"
      } ${className}`}
    >
      {children}
    </button>
  );
}
