export default function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <hr
      aria-hidden="true"
      className={`mx-auto my-12 h-px w-24 border-0 bg-gradient-to-r from-transparent via-[--gold] to-transparent opacity-90 ${className}`}
    />
  );
}
