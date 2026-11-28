'use client';

import { useEffect, useState } from 'react';

const weddingDate = new Date(2027, 4, 29);

function daysUntilWedding() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((weddingDate - today) / 86400000);
  if (days > 1) return `${days} dagar kvar`;
  if (days === 1) return 'Imorgon';
  if (days === 0) return 'Idag är dagen';
  return 'Tack för en fin dag';
}

const schedule = [
  ['14:30', 'Samling', 'Var på plats i god tid före vigseln'],
  ['15:00', 'Vigsel', 'Ceremonin börjar prick'],
  ['16:00', 'Mingel och bubbel', 'Bilder, drinkar och något att äta'],
  ['18:00', 'Middag', 'Sittande middag med tal och sång'],
  ['21:30', 'Tårta och dans', 'Dansgolvet öppnas'],
  ['01:00', 'Festen slutar', 'Buss tillbaka till centrum'],
];

function ScheduleRows({ rows }) {
  return rows.map(([time, title, description]) => (
    <div className="row" key={time}>
      <time>{time}</time>
      <div><strong>{title}</strong><span>{description}</span></div>
    </div>
  ));
}

export default function Home() {
  const [countdown, setCountdown] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => setCountdown(daysUntilWedding()), []);

  async function copyEmail() {
    const email = 'osa@fannyochcalle.se';
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent('O.S.A. – Fanny & Calle')}`;
    }
  }

  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="mono brand" href="#top" aria-label="Fanny och Calle, till toppen">F &amp; C</a>
          <nav aria-label="Sidans delar">
            <ul>
              <li><a href="#program">Program</a></li>
              <li><a href="#plats">Plats</a></li>
              <li><a href="#praktiskt">Praktiskt</a></li>
              <li><a href="#osa">O.S.A.</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="wrap" id="top">
        <div className="hero">
          <div>
            <p className="eyebrow">Vi gifter oss</p>
            <h1>Fanny <em>&amp;</em> Calle</h1>
            <p className="when">Lördag 29 maj 2027</p>
            <p className="where">Skåne</p>
            <p className="count" aria-live="polite">{countdown || '29 maj 2027'}</p>
          </div>
          <div className="arch" aria-hidden="true">
            <svg viewBox="0 0 100 90" preserveAspectRatio="xMidYMid meet">
              <path className="fill" d="M50 85 C20 62 4 46 4 28 C4 14 15 5 27 5 C37 5 45 11 50 19 C55 11 63 5 73 5 C85 5 96 14 96 28 C96 46 80 62 50 85 Z" />
              <path className="edge" d="M50 85 C20 62 4 46 4 28 C4 14 15 5 27 5 C37 5 45 11 50 19 C55 11 63 5 73 5 C85 5 96 14 96 28 C96 46 80 62 50 85 Z" />
              <path className="line" transform="translate(50 46) scale(0.88) translate(-50 -46)" d="M50 85 C20 62 4 46 4 28 C4 14 15 5 27 5 C37 5 45 11 50 19 C55 11 63 5 73 5 C85 5 96 14 96 28 C96 46 80 62 50 85 Z" />
            </svg>
            <span>F&amp;C</span>
          </div>
        </div>

        <section id="valkommen">
          <div className="head">
            <div><p className="eyebrow">Välkommen</p><h2>Fira med oss</h2></div>
            <div className="body">
              <p className="lead">Vi vill dela den här dagen med de människor som betyder mest för oss. Här hittar du allt du behöver veta inför bröllopet.</p>
              <p>Vi vigs på lördag eftermiddag och firar sedan med middag och dans långt in på natten. På söndagen samlas vi för en lugn brunch för dig som vill förlänga helgen.</p>
            </div>
          </div>
        </section>

        <section id="program">
          <div className="head">
            <div><p className="eyebrow">Program</p><h2>Helgen</h2></div>
            <div className="body">
              <div className="day">
                <h3>Lördag 29 maj</h3><p className="tag">Bröllopsdagen</p>
                <ScheduleRows rows={schedule} />
              </div>
              <div className="day">
                <h3>Söndag 30 maj</h3><p className="tag">För den som vill</p>
                <ScheduleRows rows={[[ '10:30', 'Brunch', 'Avslut på helgen, alla är välkomna' ]]} />
              </div>
            </div>
          </div>
        </section>

        <section id="plats">
          <div className="head">
            <div><p className="eyebrow">Plats</p><h2>Var vi finns</h2></div>
            <div className="body places">
              <article className="place">
                <p className="eyebrow">Vigsel</p><h3>Kyrkan</h3>
                <p>Kyrkgatan 1<br />Malmö</p>
                <p className="muted">Parkering finns på gatan intill. Vi rekommenderar att ta taxi eller buss.</p>
              </article>
              <article className="place">
                <p className="eyebrow">Middag och fest</p><h3>Festlokalen</h3>
                <p>Strandvägen 10<br />Malmö</p>
                <p className="muted">Buss från kyrkan direkt efter vigseln.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="praktiskt">
          <div className="head">
            <div><p className="eyebrow">Praktiskt</p><h2>Bra att veta</h2></div>
            <div className="body">
              <details open><summary>Klädkod</summary><p>Festligt. Mörk kostym eller klänning passar bra. Vigseln är inomhus, men en del av minglet sker utomhus, så ta gärna med något varmt över axlarna.</p></details>
              <details><summary>Resa och transport</summary><p>En buss tar gästerna från vigseln till festlokalen, och efter festen tillbaka till centrum. Från Kastrup tar du tåget till Malmö C på 15 minuter.</p></details>
              <details><summary>Boende</summary><p>Vi har ett antal rum reserverade på ett hotell i centrala Malmö. Boka med koden “Fanny och Calle” senast 1 april, så får du gästpris.</p></details>
              <details><summary>Barn</summary><p>Vi älskar barn, men håller kvällen vuxen. Barn är varmt välkomna på vigseln och mingelstunden. Hör av dig om du undrar något.</p></details>
              <details><summary>Allergier och önskemål</summary><p>Berätta om allergier och specialkost när du svarar på inbjudan, så fixar vi det med köket.</p></details>
              <details><summary>Present</summary><p>Din närvaro är den finaste gåvan. Vill du ändå ge något tar vi gärna emot ett bidrag till bröllopsresan, så hör av dig så berättar vi hur.</p></details>
            </div>
          </div>
        </section>

        <section id="osa">
          <div className="head">
            <div><p className="eyebrow">O.S.A.</p><h2>Kommer du?</h2></div>
            <div className="body">
              <div className="osa">
                <p className="deadline">Senast 1 mars 2027</p>
                <p>Skicka ett meddelande med namn, hur många ni är och eventuella allergier.</p>
                <div className="contact">
                  <a className="email" href="mailto:osa@fannyochcalle.se?subject=O.S.A.%20%E2%80%93%20Fanny%20%26%20Calle">osa@fannyochcalle.se</a>
                  <button className="copy" onClick={copyEmail} type="button">{copied ? 'Kopierad' : 'Kopiera'}</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer>
          <span className="mono">Fanny &amp; Calle</span>
          <p>29.05.2027 &middot; Skåne</p>
        </footer>
      </main>
    </>
  );
}
