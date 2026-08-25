export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 84" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M38 4c18.8 0 34 15.2 34 34S56.8 72 38 72 4 56.8 4 38 19.2 4 38 4Zm0 14c-11 0-20 9-20 20s9 20 20 20 20-9 20-20-9-20-20-20Z"
      />
      <path fill="currentColor" d="M33 10h10v32L66 78H52L33 48V10Z" />
    </svg>
  );
}
