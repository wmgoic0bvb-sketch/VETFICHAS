export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M20 0c1.6 13.4 6.6 18.4 20 20-13.4 1.6-18.4 6.6-20 20C18.4 26.6 13.4 21.6 0 20 13.4 18.4 18.4 13.4 20 0Z" />
    </svg>
  );
}

export function Paw({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <ellipse cx="51" cy="40" rx="17" ry="23" transform="rotate(-22 51 40)" />
      <ellipse cx="96" cy="31" rx="18" ry="24" transform="rotate(15 96 31)" />
      <ellipse cx="129" cy="67" rx="16" ry="21" transform="rotate(38 129 67)" />
      <ellipse cx="23" cy="81" rx="16" ry="21" transform="rotate(-32 23 81)" />
      <path d="M40 120c-1-16 8-26 18-37 11-12 25-15 36-3 13 14 29 23 29 41 0 21-19 27-36 19-7-3-13-3-20 0-17 8-26 0-27-20Z" />
    </svg>
  );
}

export function WrappedIcon({ kind }: { kind: "heart" | "files" | "surgery" }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {kind === "heart" && (
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z M3 12h5l2-4 4 8 2-4h5" />
      )}
      {kind === "files" && (
        <>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
          <path d="M14 3v5h5M9 13h6m-6 4h4" />
        </>
      )}
      {kind === "surgery" && (
        <>
          <rect x="4" y="5" width="16" height="16" rx="4" />
          <path d="M9 5V3h6v2m-3 5v6m-3-3h6" />
        </>
      )}
    </svg>
  );
}
