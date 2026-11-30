import { useState } from 'react';
import type { Translations } from '../../i18n/types';
import type { Locale, Reat2PendingItem } from '../../rules/types';

interface Reat2NoticeProps {
  locale: Locale;
  dict: Translations;
  items: Reat2PendingItem[];
}

export function Reat2Notice({ locale, dict, items }: Reat2NoticeProps) {
  const [expanded, setExpanded] = useState(false);

  if (items.length === 0) {
    return null;
  }

  const colon = locale === 'fr' ? ' :' : ':';

  return (
    <section className="reat2-box" aria-labelledby="reat2-title">
      <h2 id="reat2-title" className="timeline-heading">
        {dict.reat2.sectionTitle}
      </h2>
      <p className="step-helper">{dict.reat2.sectionNotice}</p>

      <button
        type="button"
        className="btn btn-secondary no-print"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        {expanded ? dict.ui.reat2.toggleHide : dict.ui.reat2.toggleShow}
      </button>

      {expanded && (
        <ul className="reat2-list">
          {items.map((item) => (
            <li key={item.id}>
              <strong>
                [{item.id}] {item.title}
                {colon}
              </strong>{' '}
              {item.summary}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
