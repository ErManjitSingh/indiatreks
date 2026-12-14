/** Sits on the corner of the logo. The parent must be positioned. */
export function SantaHat() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 40"
      className="pointer-events-none absolute -top-2.5 -left-3 w-8 -rotate-[20deg]"
    >
      <path d="M7 30C11 12 24 3 34 8c6 3 8 9 8 15l-6-7c0 6-1 10-2 14Z" fill="#c9202f" />
      <rect x="3" y="28" width="36" height="9" rx="4.5" fill="#fff" stroke="#cfd9e6" />
      <circle cx="42" cy="24" r="5" fill="#fff" stroke="#cfd9e6" />
    </svg>
  );
}
