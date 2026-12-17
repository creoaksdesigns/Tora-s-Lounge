import Image from "next/image";
import Link from "next/link";
import Gallery from "../components/Gallery";
import OpenStatus from "../components/OpenStatus";
import { SITE } from "../lib/data";

const moods = [
  {
    label: "After work",
    text: "Let the day go in a deep sofa. We open at 8am and stay open until midnight, so there is no rush.",
  },
  {
    label: "Friends and family",
    text: "Low tables and wide seating keep everyone in the same conversation. No smoke, no alcohol and no age limit.",
  },
  {
    label: "Celebrations and reunions",
    text: "Bring up to 20 guests. A 70% deposit holds your table, and we take care of the rest.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="rise"><OpenStatus /></div>
            <h1 className="rise r1">
              Come in.<br />
              <em>Settle down.</em>
            </h1>
            <p className="lead rise r2">
              A calm, smoke-free and alcohol-free lounge in Jabi, Abuja. Deep sofas, warm light and room for your whole table.
            </p>
            <div className="row rise r3">
              <Link className="btn" href="/reserve">Reserve a table</Link>
              <a className="btn ghost" href="#inside">See inside</a>
            </div>
            <ul className="rules rise r3">
              <li>No smoking</li>
              <li>No alcohol</li>
              <li>All ages welcome</li>
              <li>Tables of up to 20</li>
            </ul>
          </div>
          <div className="arch rise r2">
            <Image
              src="/assets/bar-sign.jpg"
              alt="The lounge at night: sofas around low tables, and the bar lit by its green Tora's sign"
              width={900}
              height={1200}
              priority
            />
          </div>
        </div>
      </section>

      <section className="wrap intro">
        <span className="eyebrow">The feel</span>
        <p className="big">Sink into a sofa, turn down the volume of the day, and let the evening take its time.</p>
      </section>

      <section className="wrap gallery-sec" id="inside">
        <div className="center">
          <span className="eyebrow">Inside</span>
          <h2>Tora&apos;s, after dark</h2>
          <p className="sub">Warm light, deep sofas and a bar that glows green.</p>
        </div>
        <Gallery />
      </section>

      <section className="wrap moods">
        {moods.map((m) => (
          <div key={m.label}>
            <h3>{m.label}</h3>
            <p>{m.text}</p>
          </div>
        ))}
      </section>

      <section className="wrap sip">
        <p>Something to sip or share? Everything on our menu is alcohol-free.</p>
        <Link className="link" href="/menu">See the menu &rarr;</Link>
      </section>

      <section className="book">
        <div className="wrap center">
          <span className="eyebrow">Reserve</span>
          <h2>Save your table for tonight</h2>
          <p className="sub">
            Choose a date, a time and your group size. Your details go straight to our WhatsApp, and your table is confirmed once the deposit arrives.
          </p>
          <div className="row mid">
            <Link className="btn" href="/reserve">Reserve a table</Link>
            <a className="btn ghost" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
          <p className="small">{SITE.address}. Open every day, {SITE.hours}.</p>
        </div>
      </section>
    </>
  );
}
