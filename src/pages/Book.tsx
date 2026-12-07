import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle, Phone } from 'lucide-react';
import { BOOKING_OPTIONS, BOOKING_STEPS, CONTACT, normalizePackage } from '../data/site';

interface BookingFormState {
  full_name: string;
  phone: string;
  package: string;
  travel_date: string;
  guests: string;
  notes: string;
}

const openWhatsAppLink = (url: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const Book = () => {
  const [search] = useSearchParams();
  const [form, setForm] = useState<BookingFormState>({
    full_name: '',
    phone: '',
    package: normalizePackage(search.get('package')),
    travel_date: '',
    guests: '2',
    notes: '',
  });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const set =
    (key: keyof BookingFormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const selectedLabel = BOOKING_OPTIONS.find((o) => o.value === form.package)?.label || form.package;

  const buildWhatsappUrl = (refCode: string) => {
    const lines = [
      'Hi Royal Goa Adventures, I would like to book a package.',
      '',
      `Reference: ${refCode}`,
      `Name: ${form.full_name.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      `Package: ${selectedLabel}`,
      `Preferred Date: ${form.travel_date || 'Flexible'}`,
      `Guests: ${Number(form.guests) || 1}`,
      `Notes: ${form.notes.trim() || '-'}`,
    ];
    return `${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.full_name.trim() || !form.phone.trim() || !form.package) {
      setError('Please add your name, phone number and the package you want.');
      return;
    }

    const refCode = `RGA-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const url = buildWhatsappUrl(refCode);
    setBookingRef(refCode);
    setDone(true);
    openWhatsAppLink(url);
  };

  const whatsappUrl = buildWhatsappUrl(bookingRef);

  return (
    <div className="min-h-screen bg-obsidian">
      <main className="mx-auto max-w-[1280px] px-5 pb-24 pt-10 sm:px-8 md:pt-14">
        <Link
          to="/"
          data-testid="book-back-link"
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white/40 transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to the site
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-gold/70">Booking request</p>
            <h1 className="mt-5 font-heading text-[clamp(2.1rem,5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-white">
              Reserve your
              <br />
              Goa experience
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55">
              Tell us what you want and when. Your details open directly in WhatsApp with our team so we can confirm availability, the exact
              price and payment details. No payment is taken on this page.
            </p>
            <div className="mt-10 space-y-5">
              {BOOKING_STEPS.map((step, i) => (
                <div key={step} className="flex gap-4">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold/40 font-mono text-[11px] text-gold">
                    {i + 1}
                  </span>
                  <p className="text-[13px] leading-relaxed text-white/60">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">Prefer to talk?</p>
              <a
                href={`tel:${CONTACT.phone}`}
                data-testid="book-phone-link"
                className="mt-3 flex items-center gap-2.5 text-sm text-white transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 text-gold" /> {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.whatsappMessage}
                target="_blank"
                rel="noreferrer"
                data-testid="book-whatsapp-link"
                className="mt-2 flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-gold"
              >
                <MessageCircle className="h-4 w-4 text-gold" /> Message us on WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-9" data-testid="booking-card">
            {done ? (
              <div data-testid="booking-success">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-obsidian">
                  <Check className="h-6 w-6" />
                </span>
                <h2 className="mt-6 font-heading text-2xl font-semibold text-white">Ready to send on WhatsApp</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Thanks {form.full_name.split(' ')[0]}. All your details have been formatted for WhatsApp. Tap below if WhatsApp did not
                  open automatically.
                </p>
                <dl className="mt-7 space-y-3 border-y border-white/10 py-5 text-[13px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/40">Package</dt>
                    <dd className="text-right text-white/85">{selectedLabel}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/40">Date</dt>
                    <dd className="text-right text-white/85">{form.travel_date || 'Flexible'}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/40">Guests</dt>
                    <dd className="text-right text-white/85">{form.guests}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/40">Phone</dt>
                    <dd className="text-right text-white/85">{form.phone}</dd>
                  </div>
                  {form.notes.trim() && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/40">Notes</dt>
                      <dd className="text-right text-white/85">{form.notes.trim()}</dd>
                    </div>
                  )}
                  {bookingRef && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/40">Reference</dt>
                      <dd className="text-right font-mono text-white/85">{bookingRef}</dd>
                    </div>
                  )}
                </dl>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="booking-whatsapp-confirm"
                  className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gold text-[12px] font-semibold uppercase tracking-[0.14em] text-obsidian transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4" /> Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="mt-3 block w-full py-2 text-center text-[12px] uppercase tracking-[0.14em] text-white/55 transition-colors hover:text-gold"
                >
                  Edit booking details
                </button>
                <Link
                  to="/"
                  data-testid="booking-back-packages"
                  className="mt-1 block py-2 text-center text-[12px] uppercase tracking-[0.14em] text-white/40 transition-colors hover:text-white"
                >
                  Back to packages
                </Link>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5" data-testid="booking-form">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Full name</span>
                    <input
                      value={form.full_name}
                      onChange={set('full_name')}
                      required
                      placeholder="Your name"
                      data-testid="booking-full-name"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-gold focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Phone / WhatsApp</span>
                    <input
                      value={form.phone}
                      onChange={set('phone')}
                      required
                      type="tel"
                      placeholder="+91"
                      data-testid="booking-phone"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-gold focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Package</span>
                  <select
                    value={form.package}
                    onChange={set('package')}
                    required
                    data-testid="booking-package"
                    className="mt-2 w-full appearance-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white focus:border-gold focus:outline-none"
                  >
                    <option value="" className="bg-obsidian">
                      Select a package
                    </option>
                    {BOOKING_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value} className="bg-obsidian">
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Preferred date</span>
                    <input
                      value={form.travel_date}
                      onChange={set('travel_date')}
                      type="date"
                      data-testid="booking-date"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white focus:border-gold focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Guests</span>
                    <input
                      value={form.guests}
                      onChange={set('guests')}
                      type="number"
                      min="1"
                      max="40"
                      data-testid="booking-guests"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white focus:border-gold focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Anything else?</span>
                  <textarea
                    value={form.notes}
                    onChange={set('notes')}
                    rows={3}
                    placeholder="Pickup area, occasion, questions"
                    data-testid="booking-notes"
                    className="mt-2 w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-gold focus:outline-none"
                  />
                </label>

                {error && (
                  <p className="text-[13px] text-red-400" data-testid="booking-error">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  data-testid="booking-submit-button"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gold text-[12px] font-semibold uppercase tracking-[0.14em] text-obsidian transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send booking on WhatsApp
                </button>
                <p className="text-center text-[11px] leading-relaxed text-white/30">
                  Opens WhatsApp ({CONTACT.phoneDisplay}) with all your booking details pre-filled.
                </p>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Book;
