import type { Metadata } from "next";
import ReserveForm from "../../components/ReserveForm";
import { SITE } from "../../lib/data";

export const metadata: Metadata = { title: "Reserve a table" };

export default function ReservePage() {
  return (
    <div className="wrap">
      <section className="pagehead">
        <span className="eyebrow">Reserve</span>
        <h1>Save your table</h1>
        <p className="sub">
          Bookings are made by WhatsApp or phone call. Fill in the form and your details go straight into the chat.
        </p>
      </section>

      <section className="split">
        <ReserveForm />
        <aside className="visit">
          <h2>Visit us</h2>
          <dl>
            <dt>Address</dt><dd>{SITE.address}</dd>
            <dt>Open</dt><dd>Monday to Sunday, {SITE.hours}</dd>
            <dt>WhatsApp and phone</dt>
            <dd>
              <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              <br />
              Phone number to be confirmed
            </dd>
            <dt>Good to know</dt><dd>No smoking, no alcohol, no age limit. Tables of up to 20.</dd>
          </dl>
          <p style={{ marginTop: 18 }}>
            <a className="btn ghost sm" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
          </p>
        </aside>
      </section>

      <section className="pad">
        <h2>Booking and cancellation policy</h2>
        <div className="policy">
          <article>
            <h3>Payment and reservation</h3>
            <ul>
              <li>A <b>70% deposit</b> is required to secure your booking.</li>
              <li>The remaining <b>30% balance</b> must be paid before the event begins.</li>
              <li>A booking is confirmed only once the deposit has been received.</li>
            </ul>
          </article>
          <article>
            <h3>Cancellation and rescheduling</h3>
            <ul>
              <li>You can ask to move your booking to another available date.</li>
              <li>If you cancel without using the reservation, the deposit is refunded less a <b>5% cancellation fee</b>.</li>
              <li>Rescheduling depends on availability.</li>
            </ul>
          </article>
        </div>
      </section>
      <div style={{ height: 72 }} />
    </div>
  );
}
