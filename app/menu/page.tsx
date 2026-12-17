import type { Metadata } from "next";
import { MENU, naira } from "../../lib/data";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <div className="wrap">
      <section className="pagehead">
        <span className="eyebrow">Menu</span>
        {/* <h1>Food and drink</h1> 
        <p className="sub">Everything here is alcohol-free.</p> */}
        <p className="notice">Menu items and prices are coming soon.</p>
      </section>

      {/*<section className="menu">
        {Object.entries(MENU).map(([category, items]) => (
          <article key={category}>
            <h2>{category}</h2>
            <ul>
              {items.map(([name, description, price]) => (
                <li key={name}>
                  <div className="item"><span>{name}</span><span>{naira(price)}</span></div>
                  {description && <small>{description}</small>}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section> */}
      <div style={{ height: 72 }} />
    </div>
  );
}
