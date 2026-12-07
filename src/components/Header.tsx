import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Crown, Menu, Phone, X } from 'lucide-react';
import { CONTACT, NAV_ITEMS } from '../data/site';
import { useLanguage } from '../i18n';
import { LanguageSelect } from './LanguageSelect';

export const Header = () => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const goTo = (hash: string) => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
    } else {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-obsidian/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-5 sm:px-8 md:h-20">
        <Link to="/" className="group flex items-center gap-3" data-testid="header-logo-link">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
            <Crown className="h-4 w-4" />
          </span>
          <span className="leading-none">
            <span className="block font-heading text-[13px] font-semibold uppercase tracking-[0.16em] text-white sm:text-[15px] sm:tracking-[0.22em]">
              Royal Goa
            </span>
            <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.26em] text-white/45 sm:text-[9px] sm:tracking-[0.34em]">
              Adventures
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.hash}
              type="button"
              data-testid={`nav-${item.hash}`}
              onClick={() => goTo(item.hash)}
              className="text-[13px] font-medium tracking-wide text-white/60 transition-colors hover:text-gold"
            >
              {t(item.key)}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSelect className="hidden sm:inline-flex" />
          <a
            href={`tel:${CONTACT.phone}`}
            className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[12px] font-medium tracking-wide text-white/80 transition-colors hover:border-white/40 hover:text-white xl:flex"
            data-testid="header-phone-link"
          >
            <Phone className="h-3.5 w-3.5" />
            {CONTACT.phoneDisplay}
          </a>
          <Link
            to="/book"
            data-testid="book-now-button"
            className="whitespace-nowrap rounded-full bg-gold px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-obsidian transition-transform hover:scale-[1.03] active:scale-95 sm:px-5 sm:text-[12px] sm:tracking-[0.14em]"
          >
            {t('bookNow')}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            data-testid="header-menu-toggle"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-obsidian px-5 py-4 lg:hidden" data-testid="header-mobile-menu">
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => goTo(item.hash)}
                className="border-b border-white/5 py-3 text-left text-sm text-white/75"
              >
                {t(item.key)}
              </button>
            ))}
            <a href={`tel:${CONTACT.phone}`} className="py-3 text-sm text-gold">
              Call {CONTACT.phoneDisplay}
            </a>
            <LanguageSelect className="mt-2 self-start sm:hidden" />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
