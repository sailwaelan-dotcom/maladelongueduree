import type { Translations } from '../../i18n/types';
import { getRulesFreshness, VALIDATION_STATUS } from '../../rules/registry';
import type { Locale } from '../../rules/types';

interface ValidationBannerProps {
  locale: Locale;
  dict: Translations;
  todayIso: string;
}

export function ValidationBanner({ locale, dict, todayIso }: ValidationBannerProps) {
  const showPreValidation = VALIDATION_STATUS[locale] === 'pending_review';
  const freshness = getRulesFreshness(todayIso);

  if (!showPreValidation && freshness === 'fresh') {
    return null;
  }

  return (
    <>
      {showPreValidation && (
        <div className="validation-banner" role="note">
          <div className="validation-banner-inner">{dict.meta.preValidationBanner}</div>
        </div>
      )}
      {freshness === 'soft_expired' && (
        <div className="validation-banner" role="note">
          <div className="validation-banner-inner">{dict.meta.softExpiryBanner}</div>
        </div>
      )}
      {freshness === 'hard_expired' && (
        <div className="validation-banner is-expired" role="alert">
          <div className="validation-banner-inner">{dict.meta.hardExpiryBanner}</div>
        </div>
      )}
    </>
  );
}
