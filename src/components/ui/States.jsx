import Card from "./Card";

export function EmptyState({ title, action, className = "" }) {
  return (
    <Card padded={false} className={`p-8 text-center text-ink ${className}`}>
      <p className="font-bold">{title}</p>
      {action}
    </Card>
  );
}
