// The curved edge above the footer. The color is the text color, such as text-white.
const shapes = {
  footer: ['M0 74C120 52 230 52 360 72L720 90L1120 72C1230 40 1340 24 1440 26V120H0Z', 'M0 72C180 62 370 74 560 70S820 82 960 68S1140 88 1230 82C1300 76 1370 46 1440 36V120H0Z'],
}

export default function Wave({ shape, className }) {
  const [back, front] = shapes[shape]
  return (
    <svg className={className} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path className="wave-back" d={back} />
      <path fill="currentColor" d={front} />
    </svg>
  )
}
