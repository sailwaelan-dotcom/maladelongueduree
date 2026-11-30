import { formatDateDisplay } from '../../domain/dateCalc';
import type { Translations } from '../../i18n/types';
import {
  IS_PUBLIC_RELEASE,
  OUT_OF_SCOPE_REDIRECTS,
  REGIONAL_SERVICES,
  RULES_HARD_EXPIRE_AT,
  RULES_SOFT_REVIEW_BY,
  RULESET_METADATA,
  SOURCES,
  VALIDATION_STATUS,
} from '../../rules/registry';
import type { Locale, OfficialSource } from '../../rules/types';

interface AboutSectionProps {
  locale: Locale;
  dict: Translations;
  onBackToTool: () => void;
}

const LEGISLATION_SOURCES: OfficialSource[] = [
  SOURCES.loi20251219,
  SOURCES.loi20260222,
  SOURCES.loi20221226,
  SOURCES.ar20251217,
  SOURCES.ar19960703,
  SOURCES.ar20260123,
  SOURCES.ar20260406,
  SOURCES.ar20260903,
];

const INAMI_EMPLOYMENT_SOURCES: OfficialSource[] = [
  SOURCES.declarer,
  SOURCES.controleMedical,
  SOURCES.calculerIndemnite,
  SOURCES.travailAdapte,
  SOURCES.repriseSpontanee,
  SOURCES.finIncapacite,
  SOURCES.routeA,
  SOURCES.coordinateurReat,
  SOURCES.fondsReat,
  SOURCES.multEmediattCitoyen,
  SOURCES.multEmediattPro,
  SOURCES.certificats3Mois,
  SOURCES.reglement1997Pdf,
  SOURCES.webinaireReat2026,
  SOURCES.dmg,
  SOURCES.vacancesEee,
  SOURCES.reintegration30,
];

const REGIONAL_SOURCE_LIST: OfficialSource[] = Object.values(REGIONAL_SERVICES);

const OUT_OF_SCOPE_SOURCE_LIST: OfficialSource[] = [
  ...OUT_OF_SCOPE_REDIRECTS.self_employed,
  ...OUT_OF_SCOPE_REDIRECTS.civil_servant_medex,
  ...OUT_OF_SCOPE_REDIRECTS.work_accident_occupational_disease,
];

export function AboutSection({ locale, dict, onBackToTool }: AboutSectionProps) {
  const about = dict.ui.about;
  const validationNote =
    VALIDATION_STATUS[locale] === 'validated'
      ? about.validationStatusValidatedNote
      : about.validationStatusPendingNote;

  const renderSourceGroup = (title: string, list: OfficialSource[]) => (
    <div className="doc-group">
      <h4>{title}</h4>
      <ul className="doc-source-list">
        {list.map((src) => {
          const url = locale === 'nl' && src.urlNl ? src.urlNl : src.urlFr;
          const label = locale === 'nl' ? src.labelNl : src.labelFr;
          return (
            <li key={`${title}-${url}`}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {label}
              </a>{' '}
              <span className="doc-verified-tag">
                ({about.verifiedDateLabel} {formatDateDisplay(src.verifiedAt, locale)})
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className="about-layout">
      <div className="no-print">
        <button type="button" className="btn btn-secondary" onClick={onBackToTool}>
          ← {about.backToToolButton}
        </button>
      </div>

      <section className="card" aria-labelledby="about-main-title">
        <p className="step-kicker">{about.lastVerifiedBadge}</p>
        <h2 id="about-main-title" className="step-title">
          {about.title}
        </h2>
        <p className="step-helper">{about.subtitle}</p>

        <div className="as-of-box" role="region" aria-labelledby="about-as-of-title">
          <h3 id="about-as-of-title">{about.asOfCard.title}</h3>
          <dl className="as-of-dl">
            <div>
              <dt>{about.asOfCard.asOfLabel}</dt>
              <dd>
                <strong>{formatDateDisplay(RULESET_METADATA.asOf, locale)}</strong> (
                <code>{RULESET_METADATA.asOf}</code>)
              </dd>
            </div>
            <div>
              <dt>{about.asOfCard.softReviewLabel}</dt>
              <dd>
                <strong>{formatDateDisplay(RULES_SOFT_REVIEW_BY, locale)}</strong> (
                <code>{RULES_SOFT_REVIEW_BY}</code>)
              </dd>
            </div>
            <div>
              <dt>{about.asOfCard.hardExpireLabel}</dt>
              <dd>
                <strong>{formatDateDisplay(RULES_HARD_EXPIRE_AT, locale)}</strong> (
                <code>{RULES_HARD_EXPIRE_AT}</code>)
              </dd>
            </div>
            <div>
              <dt>{about.asOfCard.versionLabel}</dt>
              <dd>
                <code>{RULESET_METADATA.version}</code>
              </dd>
            </div>
            <div>
              <dt>{about.asOfCard.releaseModeLabel}</dt>
              <dd>
                {IS_PUBLIC_RELEASE
                  ? about.asOfCard.releaseModePublicValue
                  : about.asOfCard.releaseModeBetaValue}
              </dd>
            </div>
            <div>
              <dt>{about.asOfCard.activeRulesLabel}</dt>
              <dd>{RULESET_METADATA.inForceRuleCount} (R-01 → R-16)</dd>
            </div>
            <div>
              <dt>{about.asOfCard.pendingRulesLabel}</dt>
              <dd>{about.asOfCard.pendingRulesDisabledValue}</dd>
            </div>
            <div>
              <dt>{about.asOfCard.validationLabel}</dt>
              <dd>
                FR: <code>{VALIDATION_STATUS.fr}</code> · NL:{' '}
                <code>{VALIDATION_STATUS.nl}</code>
              </dd>
            </div>
          </dl>
        </div>

        <div className="disclaimer-card" role="region" aria-labelledby="about-disclaimer-title">
          <h3 id="about-disclaimer-title">{about.disclaimerTitle}</h3>
          <p>{about.disclaimerIntro}</p>
          <ul className="about-list">
            {about.disclaimerPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card" aria-labelledby="about-publisher-title">
        <h3 id="about-publisher-title" className="timeline-heading">
          {about.publisherAndPrivacy.title}
        </h3>
        <dl className="as-of-dl">
          <div>
            <dt>{about.publisherAndPrivacy.publisherLabel}</dt>
            <dd>{about.publisherAndPrivacy.publisherValue}</dd>
          </div>
          <div>
            <dt>{about.publisherAndPrivacy.contactLabel}</dt>
            <dd>{about.publisherAndPrivacy.contactValue}</dd>
          </div>
          <div>
            <dt>{about.publisherAndPrivacy.hostingLabel}</dt>
            <dd>{about.publisherAndPrivacy.hostingValue}</dd>
          </div>
        </dl>
        <div className="doc-group">
          <h4>{about.publisherAndPrivacy.gdprTitle}</h4>
          <ul className="about-list">
            {about.publisherAndPrivacy.gdprPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card" aria-labelledby="about-encoding-title">
        <h3 id="about-encoding-title" className="timeline-heading">
          {about.encoding.title}
        </h3>
        <p className="step-helper">{about.encoding.intro}</p>

        <div className="doc-group">
          <h4>{about.encoding.algorithmTitle}</h4>
          <ul className="about-list">
            {about.encoding.algorithmPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>

        <div className="doc-group">
          <h4>{about.encoding.tableTitle}</h4>
          <div className="table-scroll">
            <table className="rules-table">
              <thead>
                <tr>
                  <th scope="col">{about.encoding.columns.id}</th>
                  <th scope="col">{about.encoding.columns.rule}</th>
                  <th scope="col">{about.encoding.columns.encoding}</th>
                  <th scope="col">{about.encoding.columns.sanction}</th>
                  <th scope="col">{about.encoding.columns.status}</th>
                </tr>
              </thead>
              <tbody>
                {about.encoding.encodedRules.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.id}</strong>
                    </td>
                    <td>{row.rule}</td>
                    <td>{row.encoding}</td>
                    <td>{row.sanction}</td>
                    <td>
                      <span className="status-pill-active">
                        {about.encoding.statusInForce}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="inline-warning">
            <span className="status-pill-pending">{about.encoding.statusPendingMb}</span>{' '}
            {about.encoding.pendingFooterNote}
          </p>
        </div>
      </section>

      <section className="card" aria-labelledby="about-methodology-title">
        <h3 id="about-methodology-title" className="timeline-heading">
          {about.methodologyTitle}
        </h3>
        <p>{about.scopeSummary}</p>
        <p>{about.reatDistinction}</p>
        <p>
          <strong>{validationNote}</strong>
        </p>

        <div className="doc-group">
          <h4>{about.greyZonesTitle}</h4>
          <ul className="about-list">
            {about.greyZones.map((gz) => (
              <li key={gz.code}>
                <strong>{gz.code}</strong> — {gz.summary}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card" aria-labelledby="about-sources-title">
        <h3 id="about-sources-title" className="timeline-heading">
          {about.sourcesTitle}
        </h3>
        <p className="step-helper">{about.sourcesIntro}</p>

        {renderSourceGroup(about.sourceGroups.legislation, LEGISLATION_SOURCES)}
        {renderSourceGroup(about.sourceGroups.inamiAndEmployment, INAMI_EMPLOYMENT_SOURCES)}
        {renderSourceGroup(about.sourceGroups.regionalServices, REGIONAL_SOURCE_LIST)}
        {renderSourceGroup(about.sourceGroups.outOfScope, OUT_OF_SCOPE_SOURCE_LIST)}
      </section>

      <div className="no-print">
        <button type="button" className="btn btn-primary" onClick={onBackToTool}>
          ← {about.backToToolButton}
        </button>
      </div>
    </div>
  );
}
