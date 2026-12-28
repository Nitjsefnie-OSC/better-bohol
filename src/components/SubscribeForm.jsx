// Turn this on once there is a service to store addresses and send the emails.
export default function SubscribeForm({ labelledBy, describedBy }) {
  return (
    <form className="subscribe" aria-labelledby={labelledBy} aria-describedby={describedBy}>
      <fieldset disabled>
        <input type="email" placeholder="Your email address" aria-label="Your email address" />
        <button type="submit">Subscribe</button>
      </fieldset>
    </form>
  )
}
