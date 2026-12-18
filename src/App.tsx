import { useEffect, useState } from 'react';
import {
  contacts,
  days,
  discoveries,
  experts,
  img,
  included,
  stats,
  takeHome,
  whyIreland,
  type Tile,
} from './content';
import { useReveal } from './useReveal';

const nav = [
  { href: '#discover', label: 'Discover' },
  { href: '#programme', label: 'Programme' },
  { href: '#people', label: 'People' },
  { href: '#care', label: 'Care' },
  { href: '#ireland', label: 'Ireland' },
];

function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        solid || open ? 'bg-slate-ink/95 backdrop-blur shadow-[0_1px_0_rgba(168,136,79,.35)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="flex items-center gap-3 text-cream" aria-label="Birr Castle Academy, home">
          <img src="/img/crest.png" alt="" className="h-10 w-10 object-contain" />
          <span className="font-display text-lg leading-none tracking-[0.18em] uppercase">
            Birr Castle <span className="text-gold-soft">Academy</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="nav-link text-sm tracking-[0.14em] uppercase text-cream/85 hover:text-cream">
              {n.label}
            </a>
          ))}
          <a href="#enquire" className="btn-gold">Enquire</a>
        </nav>
        <button
          className="md:hidden text-cream p-2"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="block h-px w-6 bg-current mb-1.5" />
          <span className="block h-px w-6 bg-current mb-1.5" />
          <span className="block h-px w-4 bg-current" />
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-gold/30 px-5 pb-6 pt-2" aria-label="Mobile">
          {[...nav, { href: '#enquire', label: 'Enquire' }].map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-2xl text-cream border-b border-cream/10"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-slate-ink">
      <img
        src={img('hero-castle-telescope')}
        alt="Birr Castle with the Great Telescope standing in the meadow beside it"
        className="hero-img absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-ink/60 via-slate-ink/10 to-slate-ink/90" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 md:px-10 md:pb-24">
        <p className="fade-up text-xs md:text-sm tracking-[0.35em] uppercase text-gold-soft">
          The Birr Castle Science &amp; Discovery Academic Programme
        </p>
        <h1 className="fade-up delay-1 mt-5 max-w-4xl font-display text-5xl leading-[1.02] text-cream md:text-8xl">
          Ten days to discover more.
        </h1>
        <p className="fade-up delay-2 mt-6 max-w-xl text-lg text-cream/85 md:text-xl">
          Experience more, and see what's possible. A residential programme for ambitious, high-achieving students from China.
        </p>
        <div className="fade-up delay-3 mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-gold/40 pt-6 text-xs tracking-[0.25em] uppercase text-cream/80">
          <span>10 days · 9 nights</span>
          <span>Maximum 15 students</span>
          <span>Residential</span>
          <span>County Offaly, Ireland</span>
        </div>
      </div>
      <a href="#discover" aria-label="Scroll to discover" className="scroll-cue absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream/70">
        <span className="block h-10 w-px bg-current" />
      </a>
    </section>
  );
}

function Lightbox({ tile, onClose }: { tile: Tile | null; onClose: () => void }) {
  useEffect(() => {
    if (!tile) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [tile, onClose]);
  if (!tile) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tile.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-ink/95 p-4 md:p-10"
      onClick={onClose}
    >
      <div className="grid max-h-full w-full max-w-6xl gap-6 md:grid-cols-[1.6fr_1fr] md:items-center" onClick={(e) => e.stopPropagation()}>
        <img src={img(tile.image)} alt={tile.title} className="max-h-[70vh] w-full object-contain" />
        <div className="text-cream">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-soft">{tile.label}</p>
          <h3 className="mt-3 font-display text-4xl">{tile.title}</h3>
          <p className="mt-4 text-cream/80 leading-relaxed">{tile.caption}</p>
          <button onClick={onClose} className="mt-8 text-sm tracking-[0.2em] uppercase text-gold-soft hover:text-cream">
            Close ✕
          </button>
        </div>
      </div>
    </div>
  );
}

function Discover() {
  const [active, setActive] = useState<Tile | null>(null);
  return (
    <section id="discover" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="reveal grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
          <h2 className="font-display text-5xl leading-none text-slate-ink md:text-7xl">
            Go beyond<br />the classroom.
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-ink/75">
            At Birr Castle, scientific discovery has shaped history and still inspires research today. The Castle, its gardens and its collections become the students' classroom.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {discoveries.map((t, i) => (
            <button
              key={t.title}
              onClick={() => setActive(t)}
              className={`tile reveal group relative overflow-hidden text-left ${i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''} ${i === discoveries.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}
              style={{ transitionDelay: `${(i % 3) * 80}ms` }}
            >
              <img
                src={img(t.image)}
                alt={t.title}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 ${
                  i === 0 ? 'aspect-square md:aspect-auto' : i === discoveries.length - 1 ? 'aspect-[16/9] md:aspect-[4/5]' : 'aspect-[4/5]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-ink/85 via-slate-ink/0 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 md:p-6">
                <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-gold-soft">{t.label}</p>
                <p className={`mt-1 font-display text-cream ${i === 0 ? 'text-3xl md:text-5xl' : 'text-xl md:text-3xl'}`}>{t.title}</p>
              </div>
              <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-cream/60 text-cream opacity-0 transition-opacity group-hover:opacity-100">
                +
              </span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox tile={active} onClose={() => setActive(null)} />
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-slate-ink py-16 text-cream md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 md:grid-cols-5 md:px-10">
        {stats.map((s, i) => (
          <div key={s.label} className="reveal border-l border-gold/40 pl-5" style={{ transitionDelay: `${i * 90}ms` }}>
            <p className="font-display text-5xl text-gold-soft md:text-6xl">{s.value}</p>
            <p className="mt-2 max-w-[12rem] text-sm text-cream/75">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Whirlpool() {
  return (
    <section className="relative overflow-hidden bg-black text-cream">
      <img src={img('whirlpool-drawing')} alt="Lord Rosse's drawing of the Whirlpool galaxy, made with the Great Telescope" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70 slow-zoom" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 py-32 md:px-10 md:py-48">
        <div className="reveal max-w-xl">
          <p className="text-xs tracking-[0.35em] uppercase text-gold-soft">1845 · Birr, County Offaly</p>
          <h2 className="mt-5 font-display text-4xl leading-tight md:text-6xl">
            In a field in Ireland, the spiral form of distant nebulae was first seen.
          </h2>
          <p className="mt-6 text-cream/80 leading-relaxed">
            Through the Great Telescope, Lord Rosse drew the spiral form of distant nebulae, objects we now know include galaxies. This is his drawing of the Whirlpool.
          </p>
          <blockquote className="mt-10 border-l border-gold pl-5 font-display text-2xl italic text-cream/90">
            “The cradle of modern type astronomy.”
            <footer className="mt-2 font-sans text-xs not-italic tracking-[0.25em] uppercase text-cream/60">Sir Patrick Moore, on Birr</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Legacy() {
  const people = [
    { image: 'third-earl', name: 'William Parsons, 3rd Earl of Rosse', note: 'Built the Leviathan of Parsonstown' },
    { image: 'mary-rosse', name: 'Mary, Countess of Rosse', note: 'Pioneer of early photography' },
    { image: 'turbine-gallery', name: 'Sir Charles Parsons', note: 'Inventor of the steam turbine' },
  ];
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Why Birr</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-slate-ink md:text-6xl">Four centuries of one family, and a habit of discovery.</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {people.map((p, i) => (
            <figure key={p.name} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="overflow-hidden">
                <img src={img(p.image)} alt={p.name} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <figcaption className="mt-4">
                <p className="font-display text-2xl text-slate-ink">{p.name}</p>
                <p className="text-ink/65">{p.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="reveal mt-14 max-w-3xl text-lg leading-relaxed text-ink/75">
          The family also carried out pioneering measurements of heat from the Moon, and the Historic Science Centre holds a letter from Neil Armstrong acknowledging their contribution to science. Today the story carries on through I-LOFAR.
        </p>
      </div>
    </section>
  );
}

function Programme() {
  const [sel, setSel] = useState(0);
  const d = days[sel];
  return (
    <section id="programme" className="bg-slate-ink py-24 text-cream md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-gold-soft">The programme</p>
            <h2 className="mt-4 font-display text-5xl md:text-7xl">Ten days.</h2>
          </div>
          <p className="max-w-md text-cream/70">
            Scientific and family heritage first, then two of Ireland's great excursions, field science and cultural exchange, ending in presentations and the Birr Castle Scholars Award.
          </p>
        </div>

        <div className="mt-14 flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Programme days">
          {days.map((x, i) => (
            <button
              key={x.day}
              role="tab"
              aria-selected={i === sel}
              onClick={() => setSel(i)}
              className={`shrink-0 border px-4 py-3 text-left transition-colors ${
                i === sel ? 'border-gold bg-gold/15 text-cream' : 'border-cream/15 text-cream/60 hover:border-cream/40 hover:text-cream'
              }`}
            >
              <span className="block text-[10px] tracking-[0.3em] uppercase">Day {x.day}</span>
              <span className="block font-display text-lg">{x.theme}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-stretch" role="tabpanel">
          <div className="relative overflow-hidden">
            <img key={d.image} src={img(d.image)} alt={d.theme} className="day-img aspect-[16/10] w-full object-cover md:h-full" />
          </div>
          <div key={d.day} className="day-text flex flex-col justify-center">
            <p className="font-display text-8xl leading-none text-gold/40">{String(d.day).padStart(2, '0')}</p>
            <h3 className="mt-2 font-display text-4xl">{d.theme}</h3>
            <dl className="mt-8 space-y-6">
              <div className="border-t border-cream/15 pt-4">
                <dt className="text-xs tracking-[0.3em] uppercase text-gold-soft">Morning</dt>
                <dd className="mt-2 text-lg text-cream/85">{d.am}</dd>
              </div>
              <div className="border-t border-cream/15 pt-4">
                <dt className="text-xs tracking-[0.3em] uppercase text-gold-soft">Afternoon</dt>
                <dd className="mt-2 text-lg text-cream/85">{d.pm}</dd>
              </div>
            </dl>
            <div className="mt-8 flex gap-3">
              <button onClick={() => setSel((sel + 9) % 10)} className="arrow" aria-label="Previous day">←</button>
              <button onClick={() => setSel((sel + 1) % 10)} className="arrow" aria-label="Next day">→</button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-cream/15 pt-10 md:grid-cols-2">
          <p className="reveal text-cream/75">
            <span className="font-display text-2xl text-cream">Evenings.</span> Irish music, Birr Theatre &amp; Arts Centre, quizzes, science games, photography challenges and relaxed time together, to make friends and reflect on the day.
          </p>
          <p className="reveal text-cream/75">
            <span className="font-display text-2xl text-cream">And more.</span> A Kinnitty treasure hunt, photography and media challenges and group games. The order of days adapts to the weather and final programme dates.
          </p>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const imgs = ['archery', 'library-session', 'castle-tree', 'shannon-boat', 'leviathan-painting', 'ambassador-garden'];
  return (
    <section aria-label="Gallery" className="overflow-hidden bg-cream py-6">
      <div className="marquee flex gap-4">
        {[...imgs, ...imgs].map((n, i) => (
          <img key={i} src={img(n)} alt="" aria-hidden={i >= imgs.length} loading="lazy" className="h-56 w-auto shrink-0 object-cover md:h-80" />
        ))}
      </div>
    </section>
  );
}

function People() {
  return (
    <section id="people" className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-[1fr_1.2fr] md:px-10">
        <div className="reveal">
          <p className="eyebrow">Learn from Birr's experts</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-slate-ink md:text-6xl">Taught by the people who know Birr best.</h2>
          <img src={img('library-session')} alt="A session in the Birr Castle library" loading="lazy" className="mt-10 w-full object-cover" />
        </div>
        <div>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {experts.map((e, i) => (
              <li key={e.name} className="reveal grid gap-1 py-5 md:grid-cols-[1.1fr_1fr] md:gap-6" style={{ transitionDelay: `${i * 40}ms` }}>
                <span className="font-display text-xl text-slate-ink">{e.name}</span>
                <span className="text-ink/65">{e.field}</span>
              </li>
            ))}
          </ul>
          <div className="reveal mt-14">
            <p className="eyebrow">What students take home</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {takeHome.map((t) => (
                <span key={t} className="border border-gold/60 px-4 py-2 text-sm text-slate-ink">{t}</span>
              ))}
            </div>
            <p className="mt-6 text-ink/70 leading-relaxed">
              Skills that matter more and more for young people growing up, studying and working in the AI era. Students also take part in a China–Ireland Cultural Exchange with a senior representative from the Chinese Embassy in Ireland.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Care() {
  return (
    <section id="care" className="bg-white">
      <div className="grid md:grid-cols-2">
        <img src={img('giltraps-room')} alt="A cosy bedroom at Giltraps in Kinnitty" loading="lazy" className="h-72 w-full object-cover md:h-full" />
        <div className="px-5 py-20 md:px-16 md:py-28">
          <div className="reveal max-w-lg">
            <p className="eyebrow">A home away from home</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-slate-ink md:text-5xl">Settled, supported and well looked after.</h2>
            <p className="mt-6 text-ink/75 leading-relaxed">
              Students stay at Giltraps in Kinnitty, a welcoming village at the foot of the Slieve Bloom Mountains, 15 to 20 minutes from Birr Castle. One consistent base helps a small group settle in and feel at home.
            </p>
            <p className="mt-4 text-ink/75 leading-relaxed">
              Experienced adults support students throughout, with appropriate supervision during activities, excursions and residential time. Dietary needs, allergies and medical needs are discussed with families before arrival.
            </p>
            <h3 className="mt-10 text-xs tracking-[0.3em] uppercase text-gold">What's included</h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {included.map((x) => (
                <li key={x} className="flex gap-3 text-ink/80"><span className="text-gold">—</span>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:px-10">
        <div className="reveal">
          <h3 className="font-display text-3xl text-slate-ink">Medical support &amp; insurance</h3>
          <p className="mt-3 text-ink/70 leading-relaxed">
            Local medical support is available, with clear procedures if a student becomes unwell. Parents or guardians arrange medical and travel insurance for the full programme, share any medical conditions, medication or support needs in advance, and provide proof of cover before arrival.
          </p>
        </div>
        <div className="reveal">
          <h3 className="font-display text-3xl text-slate-ink">Safety &amp; transport</h3>
          <p className="mt-3 text-ink/70 leading-relaxed">
            Activities and excursions are planned with appropriate supervision and with age, location, weather and equipment in mind. Airport transfers and programme transport are arranged as part of the residential experience.
          </p>
        </div>
      </div>
    </section>
  );
}

function Ireland() {
  return (
    <section id="ireland" className="relative bg-slate-ink text-cream">
      <img src={img('cliffs-of-moher')} alt="The Cliffs of Moher on the Wild Atlantic Way" loading="lazy" className="h-[55vh] w-full object-cover" />
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10">
        <div className="reveal max-w-2xl">
          <p className="eyebrow text-gold-soft">Why Ireland</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">An exceptional choice for international students.</h2>
        </div>
        <ol className="mt-14 grid gap-px bg-cream/10 md:grid-cols-5">
          {whyIreland.map((w, i) => (
            <li key={w.title} className="reveal bg-slate-ink p-6 md:pr-8" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="font-display text-4xl text-gold/70">{i + 1}</span>
              <h3 className="mt-4 font-display text-2xl">{w.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">{w.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Finale() {
  return (
    <section className="relative overflow-hidden">
      <img src={img('castle-evening')} alt="Birr Castle at dusk" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-slate-ink/65" />
      <div className="relative mx-auto max-w-4xl px-5 py-32 text-center text-cream md:py-44">
        <p className="reveal eyebrow text-gold-soft">The final Birr experience</p>
        <p className="reveal mt-6 font-display text-3xl leading-snug md:text-5xl">
          A remarkable past.<br />Science happening today.<br />Inspiration for what comes next.
        </p>
        <p className="reveal mx-auto mt-8 max-w-2xl text-cream/80 leading-relaxed">
          In the Birr Science &amp; Culture Challenge, students bring together what they've found across science, history, nature and culture, present their ideas, and receive the Birr Castle Scholars Award.
        </p>
      </div>
    </section>
  );
}

function Enquire() {
  return (
    <section id="enquire" className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-2 md:px-10">
        <div className="reveal">
          <p className="eyebrow">Planning your visit</p>
          <h2 className="mt-4 font-display text-5xl leading-tight text-slate-ink md:text-6xl">Places are limited to fifteen.</h2>
          <p className="mt-6 text-lg text-ink/75 leading-relaxed">
            Contact us for programme dates, prices and booking information. A 25% deposit secures a place, and bookings confirmed by 31 January 2027 receive a 15% early-booking discount.
          </p>
          <img src={img('castle-meadow')} alt="Birr Castle across the summer meadow" loading="lazy" className="mt-10 w-full object-cover" />
        </div>
        <div className="space-y-6 md:pt-16">
          {contacts.map((c) => (
            <div key={c.email} className="reveal border border-gold/50 bg-white p-8">
              <p className="font-display text-3xl text-slate-ink">{c.name}</p>
              <p className="mt-1 text-sm text-ink/60">{c.role}</p>
              <a href={`mailto:${c.email}?subject=Birr%20Castle%20Academy%20enquiry`} className="mt-6 block text-lg text-slate-ink underline decoration-gold underline-offset-4 hover:text-gold">
                {c.email}
              </a>
              {c.phone && (
                <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="mt-2 block text-ink/75 hover:text-gold">{c.phone}</a>
              )}
            </div>
          ))}
          <a href={`mailto:${contacts[0].email}?subject=Birr%20Castle%20Academy%20enquiry`} className="reveal btn-dark inline-block">Send an enquiry</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-ink py-14 text-cream/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-4">
          <img src="/img/crest.png" alt="" className="h-14 w-14 object-contain" />
          <div>
            <p className="font-display text-xl tracking-[0.15em] uppercase text-cream">Birr Castle Academy</p>
            <p className="font-display italic">A legacy of innovation. A tradition of hospitality.</p>
          </div>
        </div>
        <div className="text-sm md:text-right">
          <p>Birr Castle, Birr, County Offaly, Ireland</p>
          <a href="https://www.spiritofbirr.com" className="hover:text-cream">spiritofbirr.com</a>
          <p className="mt-2 text-cream/40">© {new Date().getFullYear()} Birr Castle Academy</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <a href="#discover" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-cream focus:p-3">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Discover />
        <Stats />
        <Whirlpool />
        <Legacy />
        <Programme />
        <Gallery />
        <People />
        <Care />
        <Ireland />
        <Finale />
        <Enquire />
      </main>
      <Footer />
    </>
  );
}
