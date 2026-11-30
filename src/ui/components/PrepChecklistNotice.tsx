import type { Translations } from '../../i18n/types';
import type { UserRole } from '../../rules/types';

interface PrepChecklistNoticeProps {
  dict: Translations;
  role: UserRole;
}

export function PrepChecklistNotice({ dict, role }: PrepChecklistNoticeProps) {
  const prep = dict.ui.prepNotice;
  const title = role === 'caregiver' ? prep.titleCaregiver : prep.titlePatient;

  return (
    <aside className="prep-notice-box no-print" aria-labelledby="prep-notice-title">
      <h2 id="prep-notice-title" className="prep-notice-title">
        {title}
      </h2>
      <ul className="prep-notice-list">
        {prep.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="prep-notice-note">{prep.reassuranceNote}</p>
    </aside>
  );
}
