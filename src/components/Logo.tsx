// The Verplex solutions logo (public/logo.png, transparent, white lettering for dark backgrounds).
export function Logo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/logo.png"
      alt="Verplex solutions"
      width={176}
      height={44}
      className={`h-9 w-auto sm:h-10 ${className}`}
      decoding="async"
    />
  );
}
