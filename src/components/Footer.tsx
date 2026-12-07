import { Link } from 'react-router-dom';
import { Crown, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT } from '../data/site';

export const Footer = () => (
  <footer className="border-t border-white/10 bg-obsidian" data-testid="site-footer">
    <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
              <Crown className="h-4 w-4" />
            </span>
            <span className="font-heading text-sm font-semibold uppercase tracking-[0.22em] text-white">
              Royal Goa Adventures
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
            Casino packages, island adventures and the Jet Car experience in Goa. Same package price, more value,
            booked with a local team on WhatsApp.
          </p>
        </div>
        <div>
          <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">Explore</h4>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/65">
            <Link to="/#casino" className="transition-colors hover:text-gold" data-testid="footer-link-casino">
              Atlantiz Casino
            </Link>
            <Link to="/#island" className="transition-colors hover:text-gold" data-testid="footer-link-island">
              Grand Island combo
            </Link>
            <Link to="/#jetcar" className="transition-colors hover:text-gold" data-testid="footer-link-jetcar">
              Jet Car
            </Link>
            <Link to="/#faq" className="transition-colors hover:text-gold" data-testid="footer-link-faq">
              FAQ
            </Link>
            <Link to="/book" className="transition-colors hover:text-gold" data-testid="footer-link-book">
              Book a package
            </Link>
          </div>
        </div>
        <div>
          <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">Bookings</h4>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/65">
            <a
              href={`tel:${CONTACT.phone}`}
              className="flex items-center gap-2.5 transition-colors hover:text-gold"
              data-testid="footer-phone-link"
            >
              <Phone className="h-3.5 w-3.5" /> {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.whatsappMessage}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 transition-colors hover:text-gold"
              data-testid="footer-whatsapp-link"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp us
            </a>
            <span className="flex items-center gap-2.5" data-testid="footer-location">
              <MapPin className="h-3.5 w-3.5" /> Atlantiz Casino, Goa
            </span>
          </div>
        </div>
      </div>
      <p className="mt-14 max-w-4xl border-t border-white/10 pt-8 text-[11px] leading-relaxed text-white/35">
        OTC stands for on-table credit. Package benefits, unlimited drinks and food options, and availability are
        subject to casino terms and conditions. Please confirm all inclusions before booking. Guests must carry a
        valid government photo ID. Entry is for guests aged 18 and above.
      </p>
      <p className="mt-4 text-[11px] text-white/30" data-testid="footer-copyright">
        © {new Date().getFullYear()} Royal Goa Adventures. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
