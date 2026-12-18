import { useI18n } from '../i18n';

/** Compact two-state language toggle. Accessible, visible focus, no icon dependency. */
export default function LangSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div role="group" aria-label="Language / 语言"
      className="inline-flex items-center rounded-[10px] border border-line bg-paper p-0.5">
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className="px-2.5 py-1.5 rounded-[8px] text-[12px] font-bold tracking-wide transition-colors"
        style={{
          background: lang === 'en' ? 'var(--pine)' : 'transparent',
          color: lang === 'en' ? 'var(--paper)' : 'var(--muted)',
        }}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('zh')}
        aria-pressed={lang === 'zh'}
        className="px-2.5 py-1.5 rounded-[8px] text-[12px] font-bold transition-colors"
        style={{
          background: lang === 'zh' ? 'var(--pine)' : 'transparent',
          color: lang === 'zh' ? 'var(--paper)' : 'var(--muted)',
        }}
      >
        中文
      </button>
    </div>
  );
}
