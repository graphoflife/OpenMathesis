/**
 * The app mark: four rounded tiles in subject colours, the blue one carrying
 * a plus sign. Same drawing as public/icons/icon.svg.
 */
export function Logo({ size = 40, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="4" y="4" width="26" height="26" rx="8" fill="#3e63dd" />
      <rect x="34" y="4" width="26" height="26" rx="8" fill="#f5b700" />
      <rect x="4" y="34" width="26" height="26" rx="8" fill="#218358" />
      <rect x="34" y="34" width="26" height="26" rx="8" fill="#d13438" />
      <path
        d="M17 11.5v11M11.5 17h11"
        stroke="#ffffff"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
