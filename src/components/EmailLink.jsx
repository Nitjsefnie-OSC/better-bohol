// Google Translate must not change an address.
export default function EmailLink({ children }) {
  return <a className="notranslate" translate="no" href={`mailto:${children}`}>{children}</a>
}
