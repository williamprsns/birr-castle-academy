import { useEffect, useState } from 'react';
import {
  atAGlance,
  contacts,
  culture,
  days,
  expertise,
  discoveries,
  img,
  included,
  programme,
  projectThemes,
  stats,
  takeHome,
  whyIreland,
  type Tile,
} from './content';
import { useReveal } from './useReveal';
import { EnquiryForm } from './components/EnquiryForm';

const nav = [
  { href: '#learning', label: 'Learning' },
  { href: '#why-birr', label: 'Why Birr' },
  { href: '#programme', label: 'Programme' },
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
        <a href="#top" className="flex items-center gap-3 text-cream" aria-label="Birr Academy at Birr Castle, home">
          <img src="/img/crest.png" alt="" className="h-10 w-10 object-contain" />
          <span className="font-display leading-none">
            <span className="block text-lg tracking-[0.18em] uppercase">Birr Academy</span>
            <span className="block text-sm italic text-gold-soft">at Birr Castle</span>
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
    <section id="top" className="relative h-[86svh] min-h-[580px] overflow-hidden bg-slate-ink">
      <img
        src={img('hero-castle-telescope')}
        alt="Birr Castle with the Great Telescope standing in the meadow beside it"
        className="hero-img absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-ink/55 via-slate-ink/5 to-slate-ink/85" />
      {/* Soft shade rising from the bottom-left behind the text, so it reads on bright skies and pale stone. */}
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-10 md:px-10 md:pb-14">
        <p className="hero-eyebrow fade-up text-xs md:text-sm font-normal tracking-[0.3em] uppercase">
          <span className="block">Birr Academy at Birr Castle</span>
          <span className="mt-1 block">Science &amp; Discovery Academic Programme</span>
        </p>
        <h1 className="hero-text fade-up delay-1 mt-5 max-w-4xl font-display text-5xl leading-[1.02] text-cream md:text-8xl">
          Ten days to discover more.
        </h1>
        <p className="hero-text fade-up delay-2 mt-6 max-w-xl text-lg text-cream/90 md:text-xl">
          Birr Castle's new international programme, for ambitious, high-achieving students from China, aged 13 to 18.
        </p>
        <div className="fade-up delay-3 mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 hero-text border-t border-gold/60 pt-6 text-xs md:text-sm tracking-[0.22em] uppercase text-cream/90">
          <span>{programme.dates}</span>
          <span>Ten days · nine nights</span>
          <span>Exclusive to 15 students</span>
          <span>Residential</span>
        </div>
      </div>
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
            A place where science, history and innovation come together, and where the Castle, its gardens and its collections become the students' classroom.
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
  const item = (s: (typeof stats)[number], hidden = false) => (
    <div key={(hidden ? 'b-' : 'a-') + s.label} aria-hidden={hidden || undefined} className="w-44 shrink-0 border-l border-gold/40 pl-4">
      <p className="font-display text-4xl text-gold-soft">{s.value}</p>
      <p className="mt-1.5 text-[13px] leading-snug text-cream/75">{s.label}</p>
    </div>
  );
  return (
    <section aria-label="Birr in numbers" className="border-t border-gold/30 bg-slate-ink py-8 text-cream md:py-14">
      {/* Phones: one row that drifts sideways and loops, so the numbers take little height. */}
      <div className="stats-track overflow-hidden md:hidden">
        <div className="stats-marquee flex gap-6 pr-6">
          {stats.map((s) => item(s))}
          {stats.map((s) => item(s, true))}
        </div>
      </div>
      <div className="mx-auto hidden max-w-7xl grid-cols-5 px-10 md:grid">
        {stats.map((s, i) => (
          <div key={s.label} className="reveal border-l border-gold/40 pl-5" style={{ transitionDelay: `${i * 90}ms` }}>
            <p className="font-display text-6xl text-gold-soft">{s.value}</p>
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
      <img src={img('whirlpool-drawing')} alt="The 3rd Earl of Rosse's drawing of the Whirlpool Galaxy, made with the Great Telescope" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70 slow-zoom" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 py-32 md:px-10 md:py-48">
        <div className="reveal max-w-xl">
          <p className="text-xs tracking-[0.35em] uppercase text-gold-soft">1845 · Birr, County Offaly</p>
          <h2 className="mt-5 font-display text-4xl leading-tight md:text-6xl">
            In a field in Ireland, the spiral form of distant nebulae was first seen.
          </h2>
          <p className="mt-6 text-cream/80 leading-relaxed">
            Through the Great Telescope, the 3rd Earl of Rosse identified the spiral form of distant nebulae, now known to be galaxies. This is his drawing of the Whirlpool Galaxy.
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
    { image: 'third-earl', name: 'William Parsons, 3rd Earl of Rosse', note: 'Built the Great Telescope, completed in 1845' },
    { image: 'mary-rosse', name: 'Mary, Countess of Rosse', note: 'Pioneered early photography' },
    { image: 'turbine-gallery', name: 'Sir Charles Parsons', note: 'Transformed engineering through the steam turbine' },
  ];
  return (
    <section id="why-birr" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="reveal grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow">Why Birr</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-slate-ink md:text-6xl">At Birr since 1620, and a habit of discovery.</h2>
          </div>
          <p className="text-lg leading-relaxed text-ink/75">
            Birr Academy is Birr Castle's new international programme, building on its established education programmes for Irish schools. Across more than 400 years, the Parsons family has made discoveries in astronomy, photography and engineering that changed the way we understand the world.
          </p>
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
        <div className="reveal mt-16 grid gap-10 border-t border-ink/10 pt-12 md:grid-cols-[1.2fr_1fr] md:items-center">
          <p className="text-lg leading-relaxed text-ink/75">
            The 4th Earl of Rosse made pioneering measurements of heat from the Moon, work later recognised in the era of the Apollo 11 Moon landing. Neil Armstrong wrote to the family to thank them, and his letter is on display at Birr Castle today. Birr now joins that past to science happening today, through Ireland's Historic Science Centre and I-LOFAR.
          </p>
          <blockquote className="border-l border-gold pl-6 font-display text-3xl italic text-slate-ink md:text-4xl">
            “Contribution to science.”
            <footer className="mt-3 font-sans text-xs not-italic tracking-[0.25em] uppercase text-ink/55">Neil Armstrong, writing to the Parsons family</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Glance() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[1fr_2fr] md:px-10">
        <div className="reveal">
          <p className="eyebrow">At a glance</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-slate-ink md:text-5xl">{programme.dates}</h2>
          <img src={img('students-steps')} alt="Two students on the Castle steps looking out towards the Great Telescope" loading="lazy" className="mt-8 hidden aspect-[3/4] w-full object-cover md:block" />
        </div>
        <dl className="grid gap-px self-start bg-ink/10 sm:grid-cols-2">
          {atAGlance.map((g, i) => (
            <div key={g.label} className={`reveal bg-white p-6 ${i === atAGlance.length - 1 && atAGlance.length % 2 ? 'sm:col-span-2' : ''}`} style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
              <dt className="text-xs tracking-[0.3em] uppercase text-gold">{g.label}</dt>
              <dd className="mt-2 font-display text-2xl leading-snug text-slate-ink">{g.value}</dd>
            </div>
          ))}
        </dl>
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
            Practical science, fieldwork, specialist-led sessions and team challenges, with days out to the Cliffs of Moher, the Slieve Bloom Mountains and Trinity College Dublin.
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
              {([['Morning', d.am], ['Afternoon', d.pm]] as const).map(([label, items]) => (
                <div key={label} className="border-t border-cream/15 pt-4">
                  <dt className="text-xs tracking-[0.3em] uppercase text-gold-soft">{label}</dt>
                  {items.map((t) => (
                    <dd key={t} className="mt-2 text-lg text-cream/85">{t}</dd>
                  ))}
                </div>
              ))}
            </dl>
            <div className="mt-8 flex gap-3">
              <button onClick={() => setSel((sel + 9) % 10)} className="arrow" aria-label="Previous day">←</button>
              <button onClick={() => setSel((sel + 1) % 10)} className="arrow" aria-label="Next day">→</button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-cream/15 pt-10 md:grid-cols-[1fr_2fr]">
          <h3 className="reveal font-display text-3xl">Culture &amp; personal development</h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {culture.map((c) => (
              <li key={c} className="reveal flex gap-3 text-cream/75"><span className="text-gold">—</span>{c}</li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-sm text-cream/50">The programme order may be adjusted according to weather and operational requirements.</p>
      </div>
    </section>
  );
}

function Gallery() {
  const imgs = ['archery', 'castle-tree', 'great-telescope', 'students-steps', 'castle-garden', 'offaly-sunrise'];
  return (
    <section aria-label="Gallery" className="overflow-hidden bg-cream py-6">
      <div className="marquee flex gap-4">
        {[...imgs, ...imgs].map((n, i) => (
          <img key={i} src={img(n)} alt="" aria-hidden="true" loading="lazy" className="h-56 w-auto shrink-0 object-cover md:h-80" />
        ))}
      </div>
    </section>
  );
}

function Experts() {
  return (
    <section id="people" className="bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-[1fr_1.2fr] md:px-10">
        <div className="reveal">
          <p className="eyebrow">Learn from Birr's experts</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-slate-ink md:text-6xl">Taught by the people who know Birr best.</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            Sessions are led by specialists in the science, history and life of Birr, many of whom have spent years working with the Castle, its collections and its demesne.
          </p>
          <img src={img('library-session')} alt="A specialist-led session in the Birr Castle library" loading="lazy" className="mt-10 w-full object-cover" />
        </div>
        <div>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {expertise.map((e, i) => (
              <li key={e.field} className="reveal flex items-baseline gap-6 py-5" style={{ transitionDelay: `${i * 40}ms` }}>
                <span className="w-8 shrink-0 font-display text-xl text-gold/70">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block font-display text-2xl text-slate-ink">{e.field}</span>
                  {e.name && <span className="text-ink/65">{e.name}</span>}
                </span>
              </li>
            ))}
          </ul>
          <p className="reveal mt-6 text-sm text-ink/55">Full details of programme contributors will be added here once confirmed.</p>
        </div>
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section id="learning" className="bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-[1fr_1.2fr] md:px-10">
        <div className="reveal">
          <p className="eyebrow">How students learn</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-slate-ink md:text-6xl">Practical science, fieldwork and team challenges.</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            The programme brings together astronomy, engineering, ecology, history and culture, and the relationship between scientific discovery and more than 400 years of Parsons family history at Birr.
          </p>
          <img src={img('leviathan-painting')} alt="A historic painting of the Great Telescope under construction at Birr" loading="lazy" className="mt-10 w-full object-cover" />
        </div>
        <div>
          <div className="reveal">
            <p className="eyebrow">The final Birr experience</p>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              Working in teams of three, students choose one of four themes and develop their investigation across all ten days.
            </p>
            <ol className="mt-8 grid grid-cols-2 gap-px bg-ink/10">
              {projectThemes.map((t, i) => (
                <li key={t} className="bg-white p-6">
                  <span className="font-display text-3xl text-gold/70">{i + 1}</span>
                  <p className="mt-2 font-display text-2xl text-slate-ink">{t}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 leading-relaxed text-ink/75">
              Throughout the programme, students keep a journal of their observations, practical investigations and project work. Together with their final presentation, it gives a structured record of their learning and forms the basis of their assessment. The programme ends with the Birr Science &amp; Culture Challenge, the Birr Castle Scholars Award and a personal letter from Lord Oxmantown.
            </p>
          </div>
          <div className="reveal mt-14">
            <p className="eyebrow">What students take home</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {takeHome.map((t) => (
                <span key={t} className="border border-gold/60 px-4 py-2 text-sm text-slate-ink">{t}</span>
              ))}
            </div>
            <p className="mt-5 text-ink/70">Skills that matter for young people growing up in the AI era.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function China() {
  return (
    <section id="china" className="bg-slate-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.1fr] md:items-center md:px-10 md:py-32">
        <figure className="reveal">
          <img src={img('ambassador-2026')} alt="His Excellency Zhao Xiyuan, Chinese Ambassador to Ireland, in the library at Birr Castle" loading="lazy" className="w-full object-cover" />
          <figcaption className="mt-3 text-sm text-cream/60">His Excellency Zhao Xiyuan, Chinese Ambassador to Ireland, visiting Birr, August 2026.</figcaption>
        </figure>
        <div className="reveal">
          <p className="eyebrow text-gold-soft">Birr and China</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">A friendship that began with seeds, in 1935.</h2>
          <p className="mt-6 text-lg leading-relaxed text-cream/80">
            Birr's connection with China dates back to 1935, when the 6th Earl of Rosse developed a friendship with the pioneering Chinese botanist Hu Xiansu. Their exchange of seeds and plants began a botanical relationship whose legacy can still be seen in the gardens today.
          </p>
          <blockquote className="mt-10 border-l border-gold pl-6 font-display text-3xl italic">
            “Deeply moving.”
            <footer className="mt-3 font-sans text-xs not-italic tracking-[0.25em] uppercase text-cream/55">His Excellency Zhao Xiyuan, on the family's bond with China</footer>
          </blockquote>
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
            <h2 className="mt-4 font-display text-4xl leading-tight text-slate-ink md:text-5xl">Comfortable, supported and well cared for.</h2>
            <p className="mt-6 text-ink/75 leading-relaxed">
              Students stay at Giltraps in Kinnitty, a welcoming village at the foot of the Slieve Bloom Mountains, about 15 to 20 minutes from Birr. One consistent residential base helps students settle in and enjoy a small, supportive group.
            </p>
            <h3 className="mt-10 text-xs tracking-[0.3em] uppercase text-gold">What's included</h3>
            <ul className="mt-4 space-y-2">
              {included.map((x) => (
                <li key={x} className="flex gap-3 text-ink/80"><span className="text-gold">—</span>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:px-10">
        <div className="reveal">
          <h3 className="font-display text-3xl text-slate-ink">Student safety &amp; care</h3>
          <p className="mt-3 text-ink/70 leading-relaxed">
            Students are supervised throughout scheduled activities, excursions and residential time, with two accompanying teachers travelling with each group. Activities are planned with care for age, location, weather and equipment, and all programme transport, including airport transfers, is arranged for the group. Families provide medical, emergency and dietary information before arrival so the right support can be put in place.
          </p>
        </div>
        <div className="reveal">
          <h3 className="font-display text-3xl text-slate-ink">Medical support &amp; insurance</h3>
          <p className="mt-3 text-ink/70 leading-relaxed">
            Parents or guardians arrange suitable medical and travel insurance for the full programme, and share details of any medical conditions, medication or additional support needs in advance. Proof of cover will be requested before arrival.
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
        <div className="reveal max-w-3xl">
          <p className="eyebrow text-gold-soft">Why Ireland</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">An exceptional choice for international students.</h2>
        </div>
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <figure className="reveal lg:sticky lg:top-28">
            <div className="bg-cream p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,.7)] ring-1 ring-gold/60 md:p-4">
              <img src={img('higgins-visit')} alt="Former President Michael D. Higgins at Birr Castle with Sir Bernard Lovell, Lady Rosse and Bridget Roden" loading="lazy" className="w-full object-cover" />
            </div>
            <figcaption className="mt-4 border-l border-gold pl-4 text-cream/75">
              <span className="block font-display text-xl text-cream">Former President Michael D. Higgins at Birr</span>
              <span className="text-sm">With Sir Bernard Lovell, the pioneer of radio astronomy, Lady Rosse and Bridget Roden.</span>
            </figcaption>
          </figure>
          <div className="grid gap-px bg-cream/10 sm:grid-cols-2">
            {whyIreland.map((w, i) => (
              <div key={w.title} className="reveal bg-slate-ink p-6 md:p-8" style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
                <p className="text-xs tracking-[0.3em] uppercase text-gold-soft">{w.title}</p>
                <p className="mt-3 font-display text-6xl text-cream">{w.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Finale() {
  return (
    <section className="relative overflow-hidden">
      <img src={img('castle-evening')} alt="Birr Castle" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-slate-ink/65" />
      <div className="relative mx-auto max-w-4xl px-5 py-32 text-center text-cream md:py-44">
        <p className="reveal font-display text-3xl leading-snug md:text-5xl">
          A remarkable past.<br />Science happening today.<br />Inspiration for what comes next.
        </p>
      </div>
    </section>
  );
}

function Enquire() {
  return (
    <section id="enquire" className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-[1fr_1.15fr] md:px-10">
        <div className="reveal">
          <p className="eyebrow">Planning your visit</p>
          <h2 className="mt-4 font-display text-5xl leading-tight text-slate-ink md:text-6xl">Fifteen places. {programme.dates}.</h2>
          <p className="mt-6 text-lg text-ink/75 leading-relaxed">
            Places are limited to a maximum of 15 students for the inaugural programme. Contact us for prices and booking information.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {contacts.map((c) => (
              <div key={c.email} className="border-t border-gold/50 pt-4">
                <p className="font-display text-2xl text-slate-ink">{c.name}</p>
                <p className="mt-1 text-sm text-ink/60">{c.role}</p>
                <a href={`mailto:${c.email}?subject=Birr%20Academy%20enquiry`} className="mt-3 block text-slate-ink underline decoration-gold underline-offset-4 hover:text-gold">{c.email}</a>
                {c.phone && <a href={`tel:${c.phone.replace(/[^+\d]/g, '')}`} className="mt-1 block text-ink/75 hover:text-gold">{c.phone}</a>}
              </div>
            ))}
          </div>
        </div>
        <div className="reveal">
          <EnquiryForm />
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
            <p className="font-display text-xl tracking-[0.15em] uppercase text-cream">Birr Academy <span className="normal-case tracking-normal italic text-gold-soft">at Birr Castle</span></p>
            <p className="font-display italic">A legacy of innovation. A tradition of hospitality.</p>
          </div>
        </div>
        <div className="text-sm md:text-right">
          <p>Birr Castle, Birr, County Offaly, Ireland</p>
          <a href="https://www.spiritofbirr.com" className="hover:text-cream">spiritofbirr.com</a>
          <p className="mt-2 text-cream/40">© {new Date().getFullYear()} Birr Academy at Birr Castle</p>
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
        <Stats />
        <Discover />
        <Learning />
        <Whirlpool />
        <Legacy />
        <Glance />
        <Programme />
        <Gallery />
        <Experts />
        <China />
        <Care />
        <Ireland />
        <Finale />
        <Enquire />
      </main>
      <Footer />
    </>
  );
}
