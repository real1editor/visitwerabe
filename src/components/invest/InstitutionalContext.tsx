const notes = [
  { title: "Worabe", text: "Capital of Silte Zone and a growing civic and trading centre on the Addis Ababa–Butajira–Hossana corridor." },
  { title: "Central Ethiopia Regional State", text: "Silte Zone forms part of Central Ethiopia Regional State, with public institutions guiding tourism, culture and investment." },
  { title: "Community institutions", text: "Elders, religious leaders, artisans and local associations shape heritage, hospitality and responsible visitor practices." },
];

export function InstitutionalContext() {
  return (
    <section className="wrap py-10" aria-labelledby="institutional-context-title">
      <h2 id="institutional-context-title" className="text-2xl font-semibold">Institutional &amp; civic context</h2>
      <p className="muted mt-2 text-sm">Public roles and verified context only; no invented quotes or portraits.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {notes.map((note) => (
          <article key={note.title} className="rounded-2xl border border-white/10 bg-charcoal p-5">
            <h3 className="text-lg font-semibold text-gold">{note.title}</h3>
            <p className="muted mt-2 text-sm leading-6">{note.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <a className="rounded-full border border-gold/30 px-3 py-1 text-xs text-gold" href="https://en.wikipedia.org/wiki/Worabe" target="_blank" rel="noreferrer">Worabe reference</a>
        <a className="rounded-full border border-gold/30 px-3 py-1 text-xs text-gold" href="https://en.wikipedia.org/wiki/Silte_Zone" target="_blank" rel="noreferrer">Silte Zone reference</a>
      </div>
    </section>
  );
}
