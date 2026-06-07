export function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`text-orange-500 drop-shadow-sm ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="52" height="52" rx="14" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="4" />
      <path d="M32 16L16 46H24.5L32 32L39.5 46H48L32 16Z" fill="currentColor" />
      <path d="M27.5 38H36.5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
