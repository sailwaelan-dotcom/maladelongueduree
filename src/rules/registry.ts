import { isValidIsoDate } from '../domain/dateCalc';
import type {
  EmploymentStatus,
  Locale,
  OfficialSource,
  Region,
  RulesFreshness,
  ValidationState,
} from './types';

export const RULES_VERIFIED_AT = '2026-11-30' as const;
export const RULES_AS_OF = RULES_VERIFIED_AT;
const [verifiedYear, verifiedMonth, verifiedDay] = RULES_VERIFIED_AT.split('-');
export const RULES_VERIFIED_DISPLAY: string = `${verifiedDay}/${verifiedMonth}/${verifiedYear}`;
export const RULES_SOFT_REVIEW_BY = '2026-12-31' as const;
export const RULES_HARD_EXPIRE_AT = '2027-02-28' as const;
export const IS_PUBLIC_RELEASE = false as const;
export const ENABLE_REAT_II = false as const;

export const REAT_II_FLAGS = {
  annualInvalidityCert: false,
  dmgRequirement: false,
  firstCert3Weeks: false,
  week6ExtraData: false,
  fondsReatMonth7: false,
} as const;

export const RULESET_METADATA = {
  asOf: RULES_AS_OF,
  version: `${RULES_VERIFIED_AT.replace(/-/g, '.')}-v1`,
  inForceRuleCount: 16,
  pendingRuleCount: 6,
  enableReat2: ENABLE_REAT_II,
} as const;

export const VALIDATION_STATUS: Record<Locale, ValidationState> = {
  fr: 'pending_review',
  nl: 'pending_review',
};

export function isLocalePublic(locale: Locale): boolean {
  return IS_PUBLIC_RELEASE && VALIDATION_STATUS[locale] === 'validated';
}

export function getRulesFreshness(todayIso: string): RulesFreshness {
  if (!isValidIsoDate(todayIso)) {
    return 'hard_expired';
  }
  if (todayIso > RULES_HARD_EXPIRE_AT) {
    return 'hard_expired';
  }
  if (todayIso > RULES_SOFT_REVIEW_BY) {
    return 'soft_expired';
  }
  return 'fresh';
}

export function isRulesetSoftExpired(todayIso: string): boolean {
  return getRulesFreshness(todayIso) === 'soft_expired';
}

export function isRulesetHardExpired(todayIso: string): boolean {
  return getRulesFreshness(todayIso) === 'hard_expired';
}

export const SOURCES = {
  declarer: {
    labelFr: 'INAMI — Déclarer son incapacité de travail',
    labelNl: 'RIZIV — Arbeidsongeschiktheid aangeven en erkenning',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/declarer-son-incapacite-de-travail',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/aangifte-en-erkenning',
    verifiedAt: RULES_VERIFIED_AT,
  },
  controleMedical: {
    labelFr: 'INAMI — Le contrôle médical (CMI)',
    labelNl: 'RIZIV — Medische controle (GRI)',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/le-controle-medical',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/medische-controle',
    verifiedAt: RULES_VERIFIED_AT,
  },
  calculerIndemnite: {
    labelFr: 'INAMI — Calcul de votre indemnité',
    labelNl: 'RIZIV — Berekening van uw uitkering',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/calculer-votre-indemnite',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/de-arbeidsongeschiktheidsuitkering',
    verifiedAt: RULES_VERIFIED_AT,
  },
  travailAdapte: {
    labelFr: 'INAMI — Reprendre un travail adapté',
    labelNl: 'RIZIV — Aangepast werk hervatten',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/reprendre-un-travail-adapte',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/aangepast-werk',
    verifiedAt: RULES_VERIFIED_AT,
  },
  repriseSpontanee: {
    labelFr: 'INAMI — Reprise spontanée du travail ou du chômage',
    labelNl: 'RIZIV — Spontane hervatting van het werk of de werkloosheid',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/reprise-spontanee-du-travail-ou-du-chomage',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/spontane-hervatting-van-het-werk-of-de-werkloosheid',
    verifiedAt: RULES_VERIFIED_AT,
  },
  finIncapacite: {
    labelFr: 'INAMI — Démarches si votre incapacité prend fin',
    labelNl: 'RIZIV — Stappen bij einde van uw arbeidsongeschiktheid',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/demarches-si-votre-incapacite-de-travail-prend-fin',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/einde-van-uw-arbeidsongeschiktheid',
    verifiedAt: RULES_VERIFIED_AT,
  },
  routeA: {
    labelFr: 'INAMI — Trajet Retour au Travail (Route A)',
    labelNl: 'RIZIV — Terug Naar Werk-traject (Route A)',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/reinsertion-socio-professionnelle/reprendre-un-travail-pendant-une-incapacite-de-travail-a-l-initiative-du-medecin-conseil-de-votre-mutualite',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/socio-professionele-re-integratie/het-werk-hervatten-tijdens-een-arbeidsongeschiktheid-op-initiatief-van-de-adviserend-arts-van-uw-ziekenfonds',
    verifiedAt: RULES_VERIFIED_AT,
  },
  coordinateurReat: {
    labelFr: 'INAMI — Coordinateur Retour au Travail',
    labelNl: 'RIZIV — Terug Naar Werk-coördinator',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/reinsertion-socio-professionnelle/trajet-retour-au-travail-avec-le-soutien-d-un-coordinateur',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/socio-professionele-re-integratie/het-terug-naar-werktraject-met-de-steun-van-een-coordinator',
    verifiedAt: RULES_VERIFIED_AT,
  },
  fondsReat: {
    labelFr: 'INAMI — Fonds Retour au Travail',
    labelNl: 'RIZIV — Terug Naar Werk-Fonds',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/reinsertion-socio-professionnelle/fonds-retour-au-travail',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/socio-professionele-re-integratie/het-terug-naar-werk-fonds',
    verifiedAt: RULES_VERIFIED_AT,
  },
  multEmediattCitoyen: {
    labelFr: 'INAMI — Certificat électronique via Mult-eMediatt',
    labelNl: 'RIZIV — Elektronisch attest via Mult-eMediatt',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/incapacite-de-travail/incapacite-de-travail-votre-medecin-peut-transmettre-votre-certificat-electroniquement-via-mult-emediatt',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/arbeidsongeschiktheid-uw-arts-kan-uw-attest-elektronisch-via-mult-emediatt-versturen',
    verifiedAt: RULES_VERIFIED_AT,
  },
  multEmediattPro: {
    labelFr: 'INAMI — Mult-eMediatt (médecins)',
    labelNl: 'RIZIV — Mult-eMediatt (artsen)',
    urlFr:
      'https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/medecins/incapacite-de-travail-et-reinsertion-socio-professionnelle/mult-emediatt-transmettre-un-certificat-d-incapacite-de-travail-electronique',
    urlNl:
      'https://www.riziv.fgov.be/nl/professionals/individuele-zorgverleners/artsen/arbeidsongeschiktheid-en-socioprofessionele-re-integratie/mult-emediatt-arbeidsongeschiktheidsattesten-elektronisch-versturen',
    verifiedAt: RULES_VERIFIED_AT,
  },
  certificats3Mois: {
    labelFr: 'SocialSecurity.be — Certificats de maladie limités à 3 mois',
    labelNl: 'SocialSecurity.be — Ziekteattesten beperkt tot 3 maanden',
    urlFr:
      'https://www.socialsecurity.be/citizen/fr/actualites/certificats-de-maladie-limites-a-3-mois',
    urlNl:
      'https://www.socialsecurity.be/citizen/nl/nieuws/ziekteattesten-vanaf-nu-beperkt-tot-3-maanden',
    verifiedAt: RULES_VERIFIED_AT,
  },
  reglement1997Pdf: {
    labelFr: 'INAMI — Règlement du 16/04/1997 (extrait PDF)',
    labelNl: 'RIZIV — Verordening van 16/04/1997 (uittreksel PDF)',
    urlFr:
      'https://www.inami.fgov.be/SiteCollectionDocuments/mult_eMediatt_regime_salarie_independants.pdf',
    urlNl:
      'https://www.riziv.fgov.be/SiteCollectionDocuments/mult_eMediatt_regeling_werknemers_zelfstandigen.pdf',
    verifiedAt: RULES_VERIFIED_AT,
  },
  webinaireReat2026: {
    labelFr: 'INAMI — Webinaire Politique Retour au Travail (19/05/2026, PDF)',
    labelNl: 'RIZIV — Webinar Terug Naar Werk-beleid (19/05/2026, PDF FR)',
    urlFr:
      'https://www.inami.fgov.be/SiteCollectionDocuments/20260519_presentation_webinaire_REaT.pdf',
    verifiedAt: RULES_VERIFIED_AT,
  },
  dmg: {
    labelFr: 'INAMI — Le Dossier Médical Global (DMG)',
    labelNl: 'RIZIV — Het Globaal Medisch Dossier (GMD)',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/soins-de-sante-cout-et-remboursement/facilites-financieres/dossier-medical-global',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/verzorging-kosten-en-terugbetaling/financiele-toegankelijkheid/dankzij-een-globaal-medisch-dossier-gmd-kan-u-goedkoper-naar-de-huisarts',
    verifiedAt: RULES_VERIFIED_AT,
  },
  vacancesEee: {
    labelFr: 'INAMI — Vacances dans l’EEE ou en Suisse',
    labelNl: 'RIZIV — Vakantie in de EER of Zwitserland',
    urlFr:
      'https://www.inami.fgov.be/fr/themes/soins-de-sante-cout-et-remboursement/international/vacances/vous-partez-en-vacances-dans-l-espace-economique-europeen-eee-ou-en-suisse',
    urlNl:
      'https://www.riziv.fgov.be/nl/thema-s/verzorging-kosten-en-terugbetaling/internationaal/vakantie/u-gaat-op-vakantie-in-de-europese-economische-ruimte-eer-of-zwitserland',
    verifiedAt: RULES_VERIFIED_AT,
  },
  reintegration30: {
    labelFr: 'SPF Emploi — Réintégration 3.0 (Code du bien-être)',
    labelNl: 'FOD WASO — Re-integratie 3.0 (Codex Welzijn)',
    urlFr:
      'https://emploi.belgique.be/fr/actualites/reintegration-30-modifications-apportees-au-code-du-bien-etre-au-travail-en-matiere-de',
    urlNl:
      'https://werk.belgie.be/nl/news/rit-30-wijzigingen-aan-de-codex-welzijn-op-het-werk-inzake-re-integratie-en-preventie-van',
    verifiedAt: RULES_VERIFIED_AT,
  },
  loi20251219: {
    labelFr: 'Moniteur belge / Justel — Loi du 19 décembre 2025 (TNW I)',
    labelNl: 'Belgisch Staatsblad / Justel — Wet van 19 december 2025 (TNW I)',
    urlFr: 'https://www.ejustice.just.fgov.be/eli/loi/2025/12/19/2025009870/justel',
    urlNl: 'https://www.ejustice.just.fgov.be/eli/wet/2025/12/19/2025009870/justel',
    verifiedAt: RULES_VERIFIED_AT,
  },
  ar20251217: {
    labelFr: 'Moniteur belge / Justel — AR du 17 décembre 2025 (Réintégration 3.0)',
    labelNl: 'Belgisch Staatsblad / Justel — KB van 17 december 2025 (RIT 3.0)',
    urlFr: 'https://www.ejustice.just.fgov.be/eli/arrete/2025/12/17/2025009822/justel',
    urlNl: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/12/17/2025009822/justel',
    verifiedAt: RULES_VERIFIED_AT,
  },
  ar19960703: {
    labelFr: 'Moniteur belge / Justel — AR du 3 juillet 1996 consolidé',
    labelNl: 'Belgisch Staatsblad / Justel — Gecoördineerd KB van 3 juli 1996',
    urlFr: 'https://www.ejustice.just.fgov.be/eli/arrete/1996/07/03/1996022344/justel',
    urlNl: 'https://www.ejustice.just.fgov.be/eli/besluit/1996/07/03/1996022344/justel',
    verifiedAt: RULES_VERIFIED_AT,
  },
  ar20260123: {
    labelFr: 'Moniteur belge / Justel — AR du 23 janvier 2026 (sanctions 01/03/2026)',
    labelNl: 'Belgisch Staatsblad / Justel — KB van 23 januari 2026 (sancties 01/03/2026)',
    urlFr: 'https://www.ejustice.just.fgov.be/eli/arrete/2026/01/23/2026200185/justel',
    urlNl: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/01/23/2026200185/justel',
    verifiedAt: RULES_VERIFIED_AT,
  },
  ar20260406: {
    labelFr: 'Moniteur belge / Justel — AR du 6 avril 2026 (services régionaux 01/06/2026)',
    labelNl: 'Belgisch Staatsblad / Justel — KB van 6 april 2026 (gewestelijke diensten 01/06/2026)',
    urlFr: 'https://www.ejustice.just.fgov.be/eli/arrete/2026/04/06/2026201087/justel',
    urlNl: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/04/06/2026201087/justel',
    verifiedAt: RULES_VERIFIED_AT,
  },
  ar20260903: {
    labelFr: 'Moniteur belge / Justel — AR du 3 septembre 2026 (potentiel & Route C)',
    labelNl: 'Belgisch Staatsblad / Justel — KB van 3 september 2026 (arbeidspotentieel & Route C)',
    urlFr: 'https://www.ejustice.just.fgov.be/eli/arrete/2026/09/03/2026202263/justel',
    urlNl: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/09/03/2026202263/justel',
    verifiedAt: RULES_VERIFIED_AT,
  },
  loi20260222: {
    labelFr: 'Moniteur belge / Justel — Loi du 22 février 2026 (potentiel & sanctions)',
    labelNl: 'Belgisch Staatsblad / Justel — Wet van 22 februari 2026 (arbeidspotentieel & sancties)',
    urlFr: 'https://www.ejustice.just.fgov.be/eli/loi/2026/02/22/2026001717/justel',
    urlNl: 'https://www.ejustice.just.fgov.be/eli/wet/2026/02/22/2026001717/justel',
    verifiedAt: RULES_VERIFIED_AT,
  },
  loi20221226: {
    labelFr: 'Moniteur belge / Justel — Loi du 26 décembre 2022 (jours ouvrables sécurité sociale)',
    labelNl: 'Belgisch Staatsblad / Justel — Wet van 26 december 2022 (werkdagen sociale zekerheid)',
    urlFr: 'https://www.ejustice.just.fgov.be/eli/loi/2022/12/26/2022043203/justel',
    urlNl: 'https://www.ejustice.just.fgov.be/eli/wet/2022/12/26/2022043203/justel',
    verifiedAt: RULES_VERIFIED_AT,
  },
} satisfies Record<string, OfficialSource>;

export const REGIONAL_SERVICES: Record<Region, OfficialSource> = {
  wallonia: {
    labelFr: 'Le Forem (Wallonie)',
    labelNl: 'Le Forem (Wallonië)',
    urlFr: 'https://www.leforem.be/',
    urlNl: 'https://www.leforem.be/',
    verifiedAt: RULES_VERIFIED_AT,
  },
  brussels: {
    labelFr: 'Actiris (Bruxelles-Capitale)',
    labelNl: 'Actiris (Brussel)',
    urlFr: 'https://www.actiris.brussels/fr/citoyens/',
    urlNl: 'https://www.actiris.brussels/nl/burgers/',
    verifiedAt: RULES_VERIFIED_AT,
  },
  flanders: {
    labelFr: 'VDAB (Flandre)',
    labelNl: 'VDAB (Vlaanderen)',
    urlFr: 'https://www.vdab.be/',
    urlNl: 'https://www.vdab.be/',
    verifiedAt: RULES_VERIFIED_AT,
  },
  german_community: {
    labelFr: 'ADG (Communauté germanophone)',
    labelNl: 'ADG (Duitstalige Gemeenschap)',
    urlFr: 'https://adg.be/',
    urlNl: 'https://adg.be/',
    verifiedAt: RULES_VERIFIED_AT,
  },
};

export const OUT_OF_SCOPE_REDIRECTS: Record<
  Exclude<EmploymentStatus, 'private_employee'>,
  OfficialSource[]
> = {
  self_employed: [
    {
      labelFr: 'INAMI — Indépendants : déclarer votre incapacité de travail',
      labelNl: 'RIZIV — Zelfstandigen: arbeidsongeschiktheid aangeven',
      urlFr:
        'https://www.inami.fgov.be/fr/themes/incapacite-de-travail/independants/declarer-son-incapacite-de-travail',
      urlNl:
        'https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/zelfstandigen/aangifte-en-erkenning',
      verifiedAt: RULES_VERIFIED_AT,
    },
  ],
  civil_servant_medex: [
    {
      labelFr: 'Medex — Absence pour cause de maladie (secteur public)',
      labelNl: 'Medex — Afwezigheid wegens ziekte (overheidspersoneel)',
      urlFr:
        'https://www.health.belgium.be/fr/professionnels/medex/personnel-fonction-publique/absence-cause-maladie/faire-cas-dabsence-maladie',
      urlNl:
        'https://www.health.belgium.be/nl/professionals/medex/overheidspersoneel/afwezigheid-wegens-ziekte/wat-doe-je-je-afwezig-bent-ziekte',
      verifiedAt: RULES_VERIFIED_AT,
    },
  ],
  work_accident_occupational_disease: [
    {
      labelFr: 'Fedris — Agence fédérale des risques professionnels',
      labelNl: 'Fedris — Federaal agentschap voor beroepsrisico’s',
      urlFr: 'https://www.fedris.be/fr',
      urlNl: 'https://www.fedris.be/nl',
      verifiedAt: RULES_VERIFIED_AT,
    },
  ],
  unemployed_from_start: [SOURCES.declarer],
};

export const TOTAL_OFFICIAL_SOURCES: number = new Set<string>(
  [
    ...Object.values(SOURCES),
    ...Object.values(REGIONAL_SERVICES),
    ...Object.values(OUT_OF_SCOPE_REDIRECTS).flat(),
  ].map((s) => s.urlFr),
).size;
