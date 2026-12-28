const frond = 'M0 0C14-20 38-24 62 2C40-8 20-8 0 0Z'
const fronds = [[-62, 1], [-28, 1], [8, 1], [42, 1], [-50, -1], [-16, -1], [22, -1], [56, -1]]

function Palm({ x, y, size }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-3 0C2 50 0 100-12 160H2C8 100 8 50 4 0Z" />
      {fronds.map(([angle, side]) => <path key={`${angle}${side}`} d={frond} transform={`scale(${side} 1) rotate(${angle})`} />)}
    </g>
  )
}

// Hills and palm trees behind the right side of the footer.
export default function FooterArt() {
  return (
    <svg className="footer-art pointer-events-none absolute right-0 bottom-0 w-[44rem] max-w-full" viewBox="0 0 700 320" aria-hidden="true">
      <path className="fill-brand opacity-60" d="M0 320C80 270 130 262 200 240S320 150 380 150S470 205 520 190S640 110 700 100V320Z" />
      <path className="fill-brand-dark opacity-60" d="M0 320C120 290 210 285 300 255S460 215 540 225S650 190 700 170V320Z" />
      <g className="fill-brand-dark">
        <Palm x={600} y={92} size={1.15} />
        <Palm x={510} y={172} size={.75} />
        <Palm x={440} y={232} size={.4} />
        <Palm x={400} y={246} size={.32} />
        <Palm x={668} y={196} size={.55} />
        <path d="M0 320C150 306 300 300 420 280S620 250 700 236V320Z" />
      </g>
    </svg>
  )
}
