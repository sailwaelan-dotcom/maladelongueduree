import type { Translations } from '../../i18n/types';

interface CaregiverTipsBoxProps {
  dict: Translations;
}

export function CaregiverTipsBox({ dict }: CaregiverTipsBoxProps) {
  return (
    <section className="caregiver-tips-box" aria-labelledby="caregiver-tips-title">
      <h3 id="caregiver-tips-title" className="timeline-heading">
        {dict.ui.caregiver.tipsTitle}
      </h3>
      <ul className="about-list">
        {dict.ui.caregiver.tipsItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
