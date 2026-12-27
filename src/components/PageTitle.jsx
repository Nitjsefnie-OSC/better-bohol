import { site } from '../site.js'

// React moves <title> into the document head.
export default function PageTitle({ children, intro }) {
  return (
    <>
      <title>{`${children} | ${site.name}`}</title>
      <h1>{children}</h1>
      {intro && <p className="intro">{intro}</p>}
    </>
  )
}
