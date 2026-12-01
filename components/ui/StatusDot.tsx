/** Availability indicator: a steady dot with a slow ping ring (static under reduced motion). */
export function StatusDot({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex size-2.5 ${className}`} aria-hidden="true">
      <span className="absolute inset-0 animate-ping rounded-full bg-accent/50 [animation-duration:2.4s]" />
      <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
    </span>
  );
}
