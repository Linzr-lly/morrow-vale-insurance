import { useRef, useState } from 'react';
import { ClipboardList } from 'lucide-react';
import { useI18n } from '../i18n';

export default function DocTabs() {
  const { c } = useI18n();
  const tabs = c.claimsPage.documents.tabs;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    let next = active;
    if (e.key === 'ArrowRight') next = (active + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (active - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={c.claimsPage.documents.heading} className="grid gap-2 sm:grid-cols-3" onKeyDown={onKey}>
        {tabs.map((tab, i) => (
          <button key={tab.id} ref={(el) => { tabRefs.current[i] = el; }}
            role="tab" id={`tab-${tab.id}`} aria-selected={active === i}
            aria-controls={`panel-${tab.id}`} tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className="rounded-[12px] border px-5 py-4 text-[16px] font-semibold transition-colors"
            style={{
              background: active === i ? 'var(--pine)' : 'var(--paper)',
              color: active === i ? 'var(--paper)' : 'var(--forest)',
              borderColor: active === i ? 'var(--pine)' : 'var(--line)',
            }}>
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, i) => active === i && (
        <div key={tab.id} role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`}
          tabIndex={0} className="mt-4 rounded-[14px] bg-sage p-6 md:p-8 animate-tabfade">
          <div className="flex items-center gap-3">
            <ClipboardList size={22} aria-hidden="true" className="text-pine" />
            <h3 className="font-display text-[22px]">{tab.label} {c.claimsPage.documents.checklistLabel}</h3>
          </div>
          <ul className="mt-5 space-y-3">
            {tab.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[16px]">
                <span aria-hidden="true" className="mt-1 w-[18px] h-[18px] rounded-[4px] border-2 border-pine shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 pt-4 border-t border-line/70 text-[14px] text-muted">{c.claimsPage.documents.keepNote}</p>
        </div>
      ))}
    </div>
  );
}
