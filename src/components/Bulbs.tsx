export default function Bulbs({
  count = 30,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bulb"
          style={{ animationDelay: `${(i % 6) * 0.12}s` }}
        />
      ))}
    </div>
  );
}
