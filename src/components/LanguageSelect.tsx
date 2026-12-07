import { Globe } from 'lucide-react';
import { LANGUAGES, useLanguage } from '../i18n';

export const LanguageSelect = ({ className = '' }: { className?: string }) => {
  const { lang, setLang } = useLanguage();
  return (
    <label
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-3 py-2 transition-colors hover:border-white/40 ${className}`}
    >
      <Globe className="h-3.5 w-3.5 shrink-0 text-gold" />
      <span className="sr-only">Language</span>
      <select
        data-testid="language-select"
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        aria-label="Choose language"
        className="cursor-pointer appearance-none bg-transparent pr-1 text-[11px] font-medium tracking-wide text-white/80 outline-none focus-visible:text-white"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} className="bg-obsidian text-white">
            {l.native}
          </option>
        ))}
      </select>
    </label>
  );
};

export default LanguageSelect;
