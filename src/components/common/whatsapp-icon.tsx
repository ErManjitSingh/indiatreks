/** WhatsApp mark: chat bubble with a handset (lucide has no brand icons). */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M3.2 20.8l1.2-4.3a9 9 0 1 1 3.2 3.2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 7.2c.3 0 .6 0 .8.5l.9 2c.1.3 0 .5-.2.8l-.6.7c.8 1.7 2.1 2.9 3.8 3.7l.7-.8c.2-.3.5-.3.8-.2l1.9.9c.3.2.5.4.4.8-.2 1.2-1.4 2-2.600 1.9-4.2-.4-7.700-4.200-7.900-7.400 0-1.3.700-2.900 2-2.900z"
        fill="currentColor"
      />
    </svg>
  );
}
