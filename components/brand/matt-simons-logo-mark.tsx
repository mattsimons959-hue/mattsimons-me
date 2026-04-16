type MattSimonsLogoMarkProps = {
  className?: string;
};

/** Same mark as favicon / `app/icon.svg`; pairs with `text-primary` for header/footer. */
export function MattSimonsLogoMark({ className }: MattSimonsLogoMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M8 8h8v8" />
      <path d="m8 16 8-8" />
    </svg>
  );
}
