export function RxLogixLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="7" fill="#111827" />
        <path
          d="M8.5 23V9H14.2C16.8 9 18.4 10.4 18.4 12.7C18.4 14.5 17.3 15.8 15.5 16.2L19 23H15.8L12.7 16.6H11.3V23H8.5ZM11.3 14.3H13.9C15 14.3 15.6 13.7 15.6 12.8C15.6 11.9 15 11.3 13.9 11.3H11.3V14.3Z"
          fill="#FFFFFF"
        />
        <circle cx="22.8" cy="20.6" r="3.4" fill="#F26522" />
      </svg>
      <span className="font-display text-lg font-extrabold tracking-tight text-rx-ink">
        Rx<span className="text-rx-orange-vivid">Logix</span>
      </span>
    </span>
  );
}
