export function EmptyCartIllustration() {
  return (
    <svg
      viewBox="0 0 280 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto h-auto w-[220px] text-neutral-300"
      aria-hidden
    >
      {/* soda */}
      <path
        d="M168 48h44l-8 120H176L168 48z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M174 48h32" stroke="currentColor" strokeWidth="6" />
      <path
        d="M198 20c8 10 10 20 8 28"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="206" cy="18" r="5" fill="currentColor" />

      {/* burger */}
      <path
        d="M48 108c0-28 24-48 56-48s56 20 56 48H48z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M42 118h128c4 0 8 4 8 8s-4 8-8 8H42c-4 0-8-4-8-8s4-8 8-8z"
        stroke="currentColor"
        strokeWidth="6"
      />
      <path
        d="M48 144h116c0 22-24 36-58 36s-58-14-58-36z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="88" r="4" fill="currentColor" />
      <circle cx="96" cy="78" r="4" fill="currentColor" />
      <circle cx="118" cy="90" r="4" fill="currentColor" />
    </svg>
  );
}
