const paths = {
  search: (
    <>
      <path d="M4 20V10.5L12 4l8 6.5V13" />
      <path d="M9 20v-5h3" />
      <circle cx="17" cy="17" r="3" />
      <path d="m19.2 19.2 2.3 2.3" />
    </>
  ),
  sell: (
    <>
      <path d="M3.5 11.5 11 4h7.5a1.5 1.5 0 0 1 1.5 1.5V13l-7.5 7.5a1.5 1.5 0 0 1-2.1 0l-6.9-6.9a1.5 1.5 0 0 1 0-2.1Z" />
      <circle cx="16" cy="8" r="1.4" />
      <path d="M8.5 13.5 11 11l2.5 2.5V16h-5Z" />
    </>
  ),
  papers: (
    <>
      <path d="M6 3h8l4 4v14H6Z" />
      <path d="M14 3v4h4" />
      <path d="M9 12h6M9 15.5h3.5" />
      <path d="m13.5 18 1.5 1.5 3-3" />
    </>
  ),
  restore: (
    <>
      <path d="M3 11 12 4l9 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-4.5a2 2 0 0 1 4 0V20" />
      <path d="M16.5 3.5v3M15 5h3" />
    </>
  ),
  phone: <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  bed: (
    <>
      <path d="M3 18V7M3 13h18v5M21 13v-1.5A2.5 2.5 0 0 0 18.5 9H11v4" />
      <circle cx="7" cy="10.5" r="1.6" />
    </>
  ),
  bath: (
    <>
      <path d="M3 12h18v2.5A4.5 4.5 0 0 1 16.5 19h-9A4.5 4.5 0 0 1 3 14.5Z" />
      <path d="M6 12V6a2 2 0 0 1 3.8-.9" />
      <path d="m7.5 19-1 2M16.5 19l1 2" />
    </>
  ),
  area: (
    <>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8.5 7H17v8.5" />,
  whatsapp: (
    <>
      <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7Z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2Z" />
    </>
  ),
}

export default function Icon({ name, size = 24, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
