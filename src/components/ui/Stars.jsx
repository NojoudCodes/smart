import { FaStar } from "react-icons/fa6";

export default function Stars({ value, max = 5, className = "" }) {
  const filled = Math.round(value);
  return (
    <div
      className={`flex gap-0.5 ${className}`}
      role="img"
      aria-label={`${value} من ${max}`}
    >
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
        <FaStar key={n} className={n <= filled ? "text-star" : "text-line"} />
      ))}
    </div>
  );
}
