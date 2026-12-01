// The Findland logo with a transparent background (made from assets/newlogo.jpg).
// variant="row":     small side-by-side version (house mark + FINDLAND) for the menu bar.
// variant="stacked": the full logo (mark above FINDLAND) for the footer.
// tone="light": ivory lettering, for use over photos.  tone="dark": olive lettering, for cream areas.
const files = {
  row: { light: '/logo-row-light.png', dark: '/logo-row-dark.png', w: 448, h: 104 },
  stacked: { light: '/logo-light.png', dark: '/logo-dark.png', w: 590, h: 340 },
}

export default function Logo({ variant = 'row', tone = 'dark', className = '' }) {
  const f = files[variant]
  return (
    <img
      className={`logo logo--${variant} ${className}`}
      src={f[tone]}
      alt="Findland Realty"
      width={f.w}
      height={f.h}
    />
  )
}
