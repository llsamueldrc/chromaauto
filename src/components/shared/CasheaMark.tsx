export function CasheaMark({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role="img"
      aria-label="Cashea"
      focusable="false"
    >
      <rect width="24" height="24" rx="6" fill="#FEF438" />
      <path
        d="M15.7 8.3A5.2 5.2 0 1 0 15.7 15.7"
        fill="none"
        stroke="#1F1F1F"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
