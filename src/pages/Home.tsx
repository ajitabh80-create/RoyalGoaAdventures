import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Clock,
  Hotel,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Sparkles,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import ShelfCanvas from '../components/ShelfCanvas';
import Reveal from '../components/Reveal';
import Gallery from '../components/Gallery';
import {
  CONTACT,
  COMPARE_ROWS,
  FAQS,
  ISLAND_INCLUSIONS,
  JET_SESSIONS,
  PACKAGES,
  VOLUMES,
  formatINR,
} from '../data/site';
import { useLanguage } from '../i18n';

const pad2 = (n: number) => String(n + 1).padStart(2, '0');

const Hero = () => {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [tipPos, setTipPos] = useState<{ x: number; y: number } | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);

  const vol = VOLUMES[selected];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setSelected((s) => Math.max(0, s - 1));
      if (e.key === 'ArrowRight') setSelected((s) => Math.min(VOLUMES.length - 1, s + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const onBookHover = (index: number | null) => {
    setHovered(index);
    if (index === null) setTipPos(null);
  };

  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-[#171a24] text-[#f4eee6] md:min-h-[calc(100svh-5rem)]"
      aria-label="The Atlantiz Casino collection"
      onPointerMove={(e) => {
        if (hovered !== null) setTipPos({ x: e.clientX, y: e.clientY });
      }}
      data-testid="hero-shelf"
    >
      <div className="absolute inset-0">
        <ShelfCanvas selected={selected} onSelect={setSelected} onHover={onBookHover} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_18%,rgba(255,214,170,0.10)_0%,rgba(23,26,36,0)_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#171a24] via-[#171a24]/70 to-transparent"
      />

      {hovered !== null && tipPos && (
        <div
          className="pointer-events-none fixed left-0 top-0 z-20 hidden md:block"
          style={{ transform: `translate(${tipPos.x}px, ${tipPos.y}px)` }}
          data-testid="hero-tooltip"
        >
          <div className="-translate-x-1/2 -translate-y-[150%] rounded-md border border-white/15 bg-[#10131b]/90 px-3 py-2 backdrop-blur">
            <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-copper">
              Volume {VOLUMES[hovered].roman}
            </span>
            <strong className="mt-0.5 block font-serif text-sm font-medium text-[#f4eee6]">
              {VOLUMES[hovered].title}
            </strong>
          </div>
        </div>
      )}

      <div className="relative z-10 flex shrink-0 items-start justify-between gap-6 px-5 pt-6 sm:px-10 sm:pt-7">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-copper">{t('workingVolumes')}</p>
          <p className="mt-2 max-w-xs font-serif text-[13px] leading-snug text-[#b9b4ae]">{t('shelfIntro')}</p>
        </div>
        <div className="hidden items-center gap-7 sm:flex">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#b9b4ae]">{t('sevenPacks')}</span>
          <Link
            to="/book"
            data-testid="hero-book-table-button"
            className="rounded-full border border-copper/60 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f4eee6] transition-colors hover:bg-copper hover:text-[#171a24]"
          >
            {t('bookTable')}
          </Link>
        </div>
      </div>

      <div className="relative z-10 mt-auto px-5 pb-6 pt-8 sm:px-10 sm:pb-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-7">
          <div className="min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-copper">
              {pad2(selected)} / {pad2(VOLUMES.length - 1)}
            </span>
            <div className="shelf-rise" key={vol.id}>
              <h1 className="mt-2 break-words font-serif text-[clamp(2rem,6.6vw,4.6rem)] font-normal leading-[0.95] tracking-[-0.02em] text-[#f4eee6] md:mt-3">
                {vol.title}
              </h1>
              <p className="mt-2 max-w-md font-serif text-[14px] italic leading-snug text-[#b9b4ae] md:mt-3 md:text-[15px]">
                {vol.note}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3 md:mt-6">
              <button
                type="button"
                aria-label="Previous volume"
                data-testid="hero-prev-button"
                onClick={() => setSelected((s) => Math.max(0, s - 1))}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-[#f4eee6] transition-colors hover:border-copper hover:text-copper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                data-testid="hero-open-button"
                onClick={() => setPanelOpen(true)}
                className="min-h-[44px] px-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#f4eee6] underline decoration-copper decoration-1 underline-offset-[6px] transition-colors hover:text-copper"
              >
                {t('open')}
              </button>
              <button
                type="button"
                aria-label="Next volume"
                data-testid="hero-next-button"
                onClick={() => setSelected((s) => Math.min(VOLUMES.length - 1, s + 1))}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-[#f4eee6] transition-colors hover:border-copper hover:text-copper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="ml-2 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#b9b4ae]/60 sm:block">
                Drag the shelf · ← → keys
              </span>
            </div>
            <div className="mt-4 flex items-center gap-6 md:hidden">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#b9b4ae]/70">{t('packagePrice')}</span>
                <p className="mt-0.5 font-serif text-lg text-[#f4eee6]">{formatINR(vol.price)}</p>
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#b9b4ae]/70">{t('onTableCredit')}</span>
                <p className="mt-0.5 font-serif text-lg text-copper">{vol.otc ? formatINR(vol.otc) : '—'}</p>
              </div>
            </div>
          </div>

          <dl className="hidden shrink-0 gap-x-10 gap-y-3 border-l border-white/10 pl-8 md:grid">
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#b9b4ae]/70">{t('packagePrice')}</dt>
              <dd className="mt-1 font-serif text-lg text-[#f4eee6]">{formatINR(vol.price)}</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#b9b4ae]/70">{t('onTableCredit')}</dt>
              <dd className="mt-1 font-serif text-lg text-copper">{vol.otc ? formatINR(vol.otc) : '—'}</dd>
            </div>
            <div className="col-span-2">
              <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#b9b4ae]/70">Binding</dt>
              <dd className="mt-1 font-serif text-[13px] text-[#b9b4ae]">{vol.binding}</dd>
            </div>
          </dl>
        </div>
      </div>

      <AnimatePresence>
        {panelOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              onClick={() => setPanelOpen(false)}
            />
            <motion.aside
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5, ease: [0.2, 0.72, 0.24, 1] }}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto border-l border-white/10 bg-[#10131b]/95 p-6 backdrop-blur-xl sm:p-8"
              data-testid="hero-volume-panel"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-copper">
                  Volume {vol.roman} · {t('bookThisPackage')}
                </p>
                <button
                  type="button"
                  aria-label="Close panel"
                  data-testid="hero-panel-close"
                  onClick={() => setPanelOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                <img src={vol.photo} alt={vol.title} referrerPolicy="no-referrer" className="aspect-[16/9] w-full object-cover" />
              </div>
              <h3 className="mt-6 font-serif text-3xl font-normal tracking-[-0.02em] text-[#f4eee6]">{vol.title}</h3>
              <p className="mt-1 font-serif text-[14px] italic text-[#b9b4ae]">{vol.note}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{vol.deck}</p>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-heading text-3xl font-semibold text-white">{formatINR(vol.price)}</span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-white/35">package</span>
                <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-copper">
                  {vol.otc ? `${formatINR(vol.otc)} OTC` : 'No OTC'}
                </span>
              </div>
              <p className="mt-2 font-serif text-[13px] text-[#b9b4ae]">{vol.binding}</p>
              <ul className="mt-6 space-y-2.5 text-[13px] text-white/70">
                {vol.inclusions.map((inc) => (
                  <li key={inc} className="flex items-center gap-2.5">
                    <Check className="h-3.5 w-3.5 shrink-0 text-gold" /> {inc}
                  </li>
                ))}
              </ul>
              <Link
                to={`/book?package=${vol.id}`}
                data-testid="hero-panel-book-button"
                className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gold text-[12px] font-semibold uppercase tracking-[0.14em] text-obsidian transition-transform hover:scale-[1.02] active:scale-95"
              >
                {t('bookThisPackage')} <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`${CONTACT.whatsapp}?text=${encodeURIComponent(
                  `Hi Royal Goa Adventures, I'd like to ask about Atlantiz Casino ${vol.title} (${formatINR(vol.price)} package${
                    vol.otc ? `, ${formatINR(vol.otc)} OTC` : ''
                  }).`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-center gap-2 py-3 text-[12px] uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-gold"
              >
                <MessageCircle className="h-4 w-4" /> {t('askWhatsapp')}
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

const CasinoSection = () => {
  const { t } = useLanguage();
  return (
    <section id="casino" className="relative border-t border-white/10 bg-obsidian py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-gold/70">01 / Night</p>
            <h2 className="mt-5 font-heading text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-white">
              Atlantiz Casino,
              <br />
              Goa
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/55 md:pb-2">{t('casinoIntro')}</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]" data-testid="casino-compare-table">
            <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-2 border-b border-white/10 px-4 py-4 sm:px-6">
              <span className="self-end font-mono text-[9px] uppercase tracking-[0.24em] text-white/35">₹2,000 package</span>
              <span className="text-center text-[11px] font-medium uppercase tracking-[0.12em] text-white/50 sm:text-xs">Book direct</span>
              <span className="text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-gold sm:text-xs">Book with us</span>
            </div>
            <table className="w-full">
              <thead className="sr-only">
                <tr>
                  <th scope="col">What you get</th>
                  <th scope="col">Booked directly at the casino</th>
                  <th scope="col">Booked with Royal Goa Adventures</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-white/5 last:border-0">
                    <th scope="row" className="px-4 py-4 text-left text-[13px] font-normal text-white/55 sm:px-6 sm:text-sm">
                      {row.label}
                    </th>
                    <td className={`px-2 py-4 text-center text-[13px] ${row.gold ? 'bg-gold/[0.07]' : ''}`}>
                      {row.direct === null ? (
                        <Minus className="mx-auto h-4 w-4 text-white/25" />
                      ) : (
                        <span className="text-white/70">{row.direct}</span>
                      )}
                    </td>
                    <td className={`px-2 py-4 text-center text-[13px] ${row.gold ? 'bg-gold/[0.07]' : ''}`}>
                      <span className={row.gold ? 'font-mono font-medium text-gold' : 'text-white/70'}>{row.us}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center gap-3 border-t border-gold/25 bg-gold/[0.08] px-4 py-4 sm:px-6">
              <Check className="h-4 w-4 shrink-0 text-gold" />
              <p className="text-[13px] leading-snug text-white/80">
                Same ₹2,000 price. <span className="font-semibold text-gold">₹1,000 extra on-table credit</span> when you book through us.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">Every package</p>
              <ul className="mt-4 space-y-2.5 text-[13px] text-white/70">
                <li>Unlimited food</li>
                <li>Unlimited drinks</li>
                <li>Live entertainment</li>
                <li>Local team on WhatsApp</li>
              </ul>
            </div>
            <Link
              to="/book?package=signature-2000"
              data-testid="casino-extra-credit-card"
              className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-gold/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gold/[0.1]"
            >
              <Sparkles className="h-5 w-5 text-gold" />
              <div className="mt-6">
                <p className="font-heading text-2xl font-semibold text-gold">₹1,000</p>
                <p className="mt-1 text-[12px] leading-snug text-white/65">extra on-table credit on the ₹2,000 package, with us only.</p>
              </div>
            </Link>
          </div>
        </div>

        <div className="mt-16 flex items-baseline justify-between gap-4">
          <h3 className="font-heading text-xl font-medium text-white">{t('packagesLabel')}</h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/30">Price · OTC</span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.slug} delay={i * 0.07}>
              <Link
                to={`/book?package=${pkg.slug}`}
                data-testid={`package-card-${pkg.slug}`}
                className={`group relative flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.highlight
                    ? 'border-gold/45 bg-gradient-to-b from-gold/[0.10] to-transparent hover:border-gold'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/30'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-heading text-base font-medium text-white">{pkg.name}</h4>
                    {pkg.tag && (
                      <span className="rounded-full bg-gold px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-obsidian">
                        {pkg.tag}
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-heading text-[28px] font-semibold leading-none text-white">{formatINR(pkg.price)}</span>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-white/35">package</span>
                  </div>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-gold">{pkg.otc ? `${formatINR(pkg.otc)} OTC` : 'No OTC'}</p>
                  <p className="mt-4 text-[13px] leading-relaxed text-white/50">{pkg.desc}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/45 transition-colors group-hover:text-gold">
                  {t('bookThisPackage')}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const IslandSection = () => {
  const { t } = useLanguage();
  const chips = [
    { icon: Clock, label: '8:00 AM – 4:30 PM' },
    { icon: MapPin, label: 'Free pickup & drop' },
    { icon: Utensils, label: 'Breakfast & lunch' },
  ];

  return (
    <section id="island" className="relative overflow-hidden border-t border-white/10 bg-[#04101F] py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_15%_10%,rgba(0,87,255,0.28)_0%,rgba(4,16,31,0)_70%)]"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/10">
              <img
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/5] w-full object-cover"
                alt="A scuba diver exploring a reef near Grand Island, Goa"
                src="/images/island-scuba.png"
              />
            </div>
            <div
              className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-white/15 bg-obsidian/90 p-5 backdrop-blur-xl sm:left-8 sm:right-auto sm:w-64"
              data-testid="island-price-card"
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/40">Special price</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-heading text-3xl font-semibold text-white">₹1,700</span>
                <span className="font-mono text-sm text-white/35 line-through">₹2,000</span>
              </div>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-gold">per person</p>
            </div>
          </div>

          <div className="pt-8 lg:pt-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-ocean-mist/60">02 / Day</p>
            <h2 className="mt-5 font-heading text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-white">
              Grand Island
              <br />
              Adventure Combo
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60">
              One trip, six activities. Scuba diving with a GoPro video of your dive, parasailing, jet ski, banana ride, bumper ride and a
              speed boat run to the island, with breakfast and lunch on us.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-[11px] text-white/70"
                >
                  <chip.icon className="h-3.5 w-3.5 text-gold" /> {chip.label}
                </span>
              ))}
            </div>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {ISLAND_INCLUSIONS.map((inc) => (
                <li key={inc} className="flex items-start gap-2.5 text-[13px] leading-snug text-white/65">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" /> {inc}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                to="/book?package=island-combo"
                data-testid="island-book-button"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gold px-7 text-[12px] font-semibold uppercase tracking-[0.14em] text-obsidian transition-transform hover:scale-[1.03] active:scale-95"
              >
                {t('islandBook')}
              </Link>
              <a
                href={`${CONTACT.whatsapp}?text=${encodeURIComponent(
                  "Hi Royal Goa Adventures, I'd like to ask about the Grand Island Adventure Combo (₹1,700 per person)."
                )}`}
                target="_blank"
                rel="noreferrer"
                data-testid="island-whatsapp-button"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-6 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-white/60 hover:bg-white/5"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-white/30">Limited seats · advance booking recommended</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const JetCarSection = () => {
  const { t } = useLanguage();
  const [session, setSession] = useState(JET_SESSIONS[1]);

  return (
    <section id="jetcar" className="relative border-t border-white/10 bg-obsidian py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-gold/70">03 / Drive</p>
            <h2 className="mt-5 font-heading text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-white">
              Jet Car
            </h2>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ocean-mist/70">A first in Goa</p>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/55 md:pb-2">{t('jetIntro')}</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <img
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full object-cover lg:aspect-[16/11]"
              alt="Jet Car cutting across the water in Goa"
              src="/images/jetcar-water.jpg"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-6">
              <p className="font-heading text-lg font-medium text-white">Feel the power. Ride the waves.</p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">Choose a session</p>
              <div className="mt-4 flex gap-2">
                {JET_SESSIONS.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    data-testid={`jetcar-session-${s.value}`}
                    onClick={() => setSession(s)}
                    className={`min-h-[44px] flex-1 rounded-xl border px-2 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors ${
                      session.value === s.value
                        ? 'border-gold bg-gold text-obsidian'
                        : 'border-white/15 text-white/60 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <div className="mt-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">Ride charge</p>
                <p className="mt-2 font-heading text-[40px] font-semibold leading-none text-white" data-testid="jetcar-ride-charge">
                  {formatINR(session.price)}
                </p>
                <p className="mt-2 text-[12px] text-white/45">Per session · {session.duration} · up to 4 guests</p>
              </div>
              <div className="mt-7 space-y-2.5">
                <div className="flex items-center gap-2.5 text-[12px] text-white/55">
                  <Camera className="h-3.5 w-3.5 text-gold" /> Drone photography &amp; video
                </div>
                <div className="flex items-center gap-2.5 text-[12px] text-white/55">
                  <Hotel className="h-3.5 w-3.5 text-gold" /> Hotel pickup &amp; drop
                </div>
                <div className="flex items-center gap-2.5 text-[12px] text-white/55">
                  <Users className="h-3.5 w-3.5 text-gold" /> 1 + 4 seater · up to 4 guests
                </div>
              </div>
            </div>

            <Link
              to={`/book?package=${session.slug}`}
              data-testid="jetcar-book-button"
              className="group mt-8 inline-flex min-h-[48px] items-center justify-between gap-3 rounded-full border border-gold/50 px-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-obsidian"
            >
              {t('jetBook')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const FaqSection = () => {
  const { t } = useLanguage();
  return (
    <section id="faq" className="border-t border-white/10 bg-obsidian py-20 md:py-28">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-gold/70">04 / Details</p>
          <h2 className="mt-5 font-heading text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-white">
            {t('faqTitle')}
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">{t('faqIntro')}</p>
          <a
            href={CONTACT.whatsappMessage}
            target="_blank"
            rel="noreferrer"
            data-testid="faq-whatsapp-button"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2.5 text-[12px] font-medium text-gold transition-colors hover:bg-gold hover:text-obsidian"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
        <Accordion type="single" collapsible className="w-full" data-testid="faq-accordion">
          {FAQS.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`} className="border-b border-white/10">
              <AccordionTrigger
                className="py-5 text-left text-[15px] font-medium text-white/85 hover:text-white hover:no-underline"
                data-testid={`faq-trigger-${i}`}
              >
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-white/60">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

const BannerSection = () => {
  const { t } = useLanguage();
  return (
    <section className="border-t border-white/10 bg-obsidian py-16 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFC933] via-gold to-[#E09B00] px-6 py-12 sm:px-12 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-black/5"
          />
          <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-obsidian/60">Before you book anywhere else</p>
              <h2 className="mt-4 max-w-xl font-heading text-[clamp(1.9rem,4.4vw,3.1rem)] font-semibold leading-[1.03] tracking-[-0.02em] text-obsidian">
                {t('bannerTitle')}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-obsidian/70">{t('bannerIntro')}</p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                to="/book"
                data-testid="banner-start-booking"
                className="group inline-flex min-h-[52px] items-center justify-between gap-3 rounded-full bg-obsidian px-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-transform hover:scale-[1.02]"
              >
                {t('startBooking')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={CONTACT.whatsappMessage}
                target="_blank"
                rel="noreferrer"
                data-testid="banner-whatsapp"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-obsidian/30 px-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-obsidian/10"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
              <a
                href={`tel:${CONTACT.phone}`}
                data-testid="banner-phone"
                className="inline-flex items-center justify-center gap-2 py-2 text-[13px] font-medium text-obsidian/70 transition-colors hover:text-obsidian"
              >
                <Phone className="h-3.5 w-3.5" /> {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => (
  <main>
    <Hero />
    <Reveal>
      <CasinoSection />
    </Reveal>
    <Reveal>
      <IslandSection />
    </Reveal>
    <Reveal>
      <JetCarSection />
    </Reveal>
    <Reveal>
      <Gallery />
    </Reveal>
    <Reveal>
      <FaqSection />
    </Reveal>
    <Reveal>
      <BannerSection />
    </Reveal>
  </main>
);

export default Home;
