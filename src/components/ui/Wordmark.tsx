export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-[0.8rem] leading-none tracking-[0.22em] ${className}`}>
      BURN FUEL <span className="text-sky-400 group-data-[theme=light]/nav:text-sky-600">BETTER</span>
    </span>
  );
}
