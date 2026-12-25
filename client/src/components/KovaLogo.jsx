export default function KovaLogo({ className = '', inverted = false, size = 'md' }) {
  const markSize = size === 'sm' ? 22 : size === 'lg' ? 32 : 26;
  const textClass =
    size === 'sm'
      ? 'text-[15px] tracking-[0.22em]'
      : size === 'lg'
        ? 'text-[22px] tracking-[0.26em]'
        : 'text-[17px] tracking-[0.24em]';
  const color = inverted ? '#ffffff' : '#151413';

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      style={{ color }}
    >
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="30" height="30" stroke={color} strokeWidth="1.6" />
        <path
          d="M10 8V24M22 8L12.5 16L22 24"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <span
        className={`font-semibold uppercase leading-none ${textClass}`}
        style={{ fontFamily: 'Inter, Helvetica, Arial, sans-serif' }}
      >
        KOVA
      </span>
    </span>
  );
}
