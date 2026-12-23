# ARCHITECTURE.md — Blueprint technique v1 (`maladelongueduree.be`)

**Statut :** Spécification d'architecture v1 (`2026-11-30`) — **Licence :** [MIT](LICENSE)  
**Référentiels :** [README.md](README.md) · [RULES.md](RULES.md) · [VALIDATION.md](VALIDATION.md) · [GOVERNANCE.md](GOVERNANCE.md)

---

## 1. Garde-fous architecturaux non-négociables

1. **100 % statique et client-side (`dist/`)** : zéro backend, zéro base de données, zéro compte utilisateur, zéro analytics, zéro cookie tiers.
2. **Zéro stockage persistant dans le navigateur (`Q3`)** : aucune écriture dans `localStorage`, `sessionStorage`, `IndexedDB` ni dans les query strings de l'URL. Toutes les saisies restent exclusivement en **mémoire vive (RAM)** et disparaissent dès la fermeture ou le rechargement de l'onglet.
3. **Zéro requête réseau après chargement (`Q8`)** :
   - Aucune police externe (Google Fonts interdit : utiliser la pile système ou des polices auto-hébergées dans `dist/`).
   - Aucun CDN tiers.
   - Politique de sécurité du contenu (CSP) stricte appliquée via `public/_headers` (Cloudflare Pages) et les modèles `deploy/` (Apache/Nginx), sans `'unsafe-inline'` ni attributs `style="..."` en ligne :
     ```text
     default-src 'self'; connect-src 'none'; img-src 'self' data:; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'
     ```

---

## 2. Synthèse des décisions produit & techniques (`Q1`–`Q8`)

| Décision | Choix retenu |
| :--- | :--- |
| **Q1 — ReAT II** | Exclu du moteur d'échéances et de l'export `.ics` tant que non publié au *Moniteur belge*. Bloc informatif séparé « À venir (voté Chambre 20/11/2026) », piloté par `ENABLE_REAT_II = false`. |
| **Q2 — Parcours & schéma** | Workflow progressif (1 question par écran, 4 à 6 questions adaptatives) construisant le schéma étape par étape : panneau latéral sur desktop (`≥ 1024px`), aperçu/tiroir compact dépliable sur mobile (`< 1024px`). Chaque vignette s'ouvre pour afficher règles, sanctions, délais et liens officiels. |
| **Q3 — Confidentialité** | Mémoire vive (RAM) uniquement. |
| **Q4 — Exports** | Double export à égalité : **calendrier `.ics`** (titres sobres par défaut + case « Mode discret », export global ou par vignette, dates passées exclues) **+** **rapport PDF « Quoi faire et quand »** (téléchargement direct 1 clic via `jsPDF` vectoriel + feuille `@media print`). |
| **Q5 — Langues & Régions** | **FR / NL** dès la v1 (i18n typé prêt pour `DE` plus tard) + choix de Région (Wallonie / Bruxelles / Flandre / Communauté germanophone → Forem / Actiris / VDAB / ADG). |
| **Q6 — Validation terrain** | Bandeau « pré-validation terrain » par langue (`VALIDATION_STATUS.fr` / `nl`), prudence maximale sur `G-01`, `G-05`, `G-08`, et fiche `VALIDATION.md`. |
| **Q7 — Premier écran** | Accès direct sur `maladelongueduree.be` à la **Question 1 (filtre de statut)** : sortie propre avec lien officiel FR/NL si hors périmètre v1 (indépendant, fonctionnaire Medex, Fedris, chômeur au J1). |
| **Q8 — Stack & SEO** | **Vite + TypeScript (`strict: true`) + React + Vitest** + **pré-rendu HTML statique (SSG)** pour `/`, `/fr/`, `/nl/` (`hreflang`, Open Graph, `sitemap.xml`, `robots.txt`). |

---

## 3. Stack technique et SEO bilingue

- **Runtime & Build :** `vite`, `react`, `react-dom`, `typescript` (`strict: true`, `noUncheckedIndexedAccess: true`), `vitest`.
- **PDF client-side :** `jspdf` (génération vectorielle légère côté client, texte sélectionnable, pas de `html2canvas` flou).
- **Pré-rendu statique (SSG) au build (`scripts/prerender.mjs`) :**
  - Génère `dist/index.html`, `dist/fr/index.html`, `dist/fr/a-propos/index.html`, `dist/nl/index.html`, `dist/nl/over/index.html`, ainsi que **3 pages 404 localisées** (`dist/404.html`, `dist/fr/404.html`, `dist/nl/404.html`).
  - Chaque page pré-rendue contient le vrai HTML initial, les balises `<link rel="canonical">`, `<link rel="alternate" hreflang="fr" ...>`, `<link rel="alternate" hreflang="nl" ...>`, `<link rel="alternate" hreflang="x-default" ...>`.
  - **Pilotage bêta vs ouverture publique (`IS_PUBLIC_RELEASE` & `isLocalePublic`) :** tant que `IS_PUBLIC_RELEASE === false` (ou que `VALIDATION_STATUS[locale] !== 'validated'`), le pré-rendu injecte `<meta name="robots" content="noindex, nofollow, noarchive">`, exclut `dist/sitemap.xml` et retire `Sitemap:` de `dist/robots.txt`.
  - **Coupe-circuit d'obsolescence (3 dates dans `src/rules/registry.ts`) :** `RULES_VERIFIED_AT`, `RULES_SOFT_REVIEW_BY` (alerte douce + mention PDF) et `RULES_HARD_EXPIRE_AT` (blocage des exports + alerte critique si dépassé), évalués par `getRulesFreshness(todayIso)`.
  - **Déploiement & CI :**
    - En-têtes Cloudflare Pages / Netlify dans `public/_headers` (format strict sans commentaire `#` indenté, directives `Cache-Control` disjointes entre HTML/meta `no-cache, must-revalidate` et `/assets/*` `immutable`).
    - Modèles de serveur européen dans `deploy/` (`apache.htaccess`, `nginx-security-headers.conf`, `nginx.conf`) avec routage des 404 localisées et exemption `.well-known/acme-challenge/`.
    - Vérifications automatisées : `scripts/verify-dist.mjs` (contrôle de `dist/`, drapeaux bêta, zéro `style="..."`, zéro `file:///`, intégrité des assets) et `scripts/check-urls.mjs` (contrôle hebdomadaire séparé en CI : `--freshness-only` strictement bloquant + `--warn-on-transport-errors` pour les runners cloud US avec *Job Summary* GitHub, les erreurs HTTP/DNS/TLS et `npm run check:urls` en local restant 100 % stricts).

---

## 4. Arborescence cible du projet

```text
maladelongueduree/
├── README.md
├── RULES.md
├── VALIDATION.md
├── ARCHITECTURE.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── scripts/
│   └── prerender.ts              # SSG /fr/, /nl/, sitemap.xml, robots.txt
├── src/
│   ├── domain/
│   │   ├── belgianHolidays.ts    # Calcul des 10 jours fériés légaux belges (Pâques, Ascension, Pentecôte...)
│   │   └── dateCalc.ts           # Délais civils/ouvrables, report week-end/férié, ajout de mois
│   ├── rules/
│   │   ├── types.ts              # Modèles UserProfile, RuleDefinition, TimelineMilestone, TimelineResult
│   │   ├── registry.ts           # R-01..R-16, R-FUT-01..06, ENABLE_REAT_II, VALIDATION_STATUS, URLs FR/NL
│   │   └── engine.ts             # Fonction pure computeTimeline(profile, today)
│   ├── exports/
│   │   ├── ics.ts                # Générateur RFC 5545 (CRLF, folding 75B, VALARM, mode discret, filtre passé)
│   │   └── pdf.ts                # Générateur jsPDF « Quoi faire et quand »
│   ├── i18n/
│   │   ├── types.ts              # Contrat strict commun FR/NL (extensible DE)
│   │   ├── fr.ts
│   │   └── nl.ts
│   └── ui/
│       ├── App.tsx
│       ├── components/
│       │   ├── StatusFilterStep.tsx
│       │   ├── QuestionWizard.tsx
│       │   ├── ProgressiveTimeline.tsx
│       │   ├── MilestoneModal.tsx
│       │   ├── ExportBar.tsx
│       │   ├── Reat2Notice.tsx
│       │   └── ValidationBanner.tsx
│       └── styles/
│           ├── app.css           # Accessible, haut contraste, gros boutons tactiles
│           └── print.css         # Feuille d'impression propre (@media print)
└── tests/
    ├── belgianHolidays.test.ts
    ├── engine.test.ts            # Cas officiels inami.fgov.be + scénarios ouvrier/employé/invalidité
    ├── ics.test.ts               # Conformité RFC 5545, mode discret, exclusion dates passées
    └── i18n.test.ts              # Parité 100 % des clés FR/NL + intégrité des URLs
```

---

## 5. Modèles TypeScript clés (`src/rules/types.ts`)

```ts
export type Locale = 'fr' | 'nl';

export type EmploymentStatus =
  | 'private_employee'
  | 'self_employed'
  | 'civil_servant_medex'
  | 'unemployed_from_start'
  | 'work_accident_occupational_disease';

export type WorkerCategory = 'blue_collar' | 'white_collar'; // ouvrier (14j) | employé (28j)
export type IncapacityStage = 'primary_year_1' | 'invalidity_over_1y';
export type ContractStatus = 'active' | 'ended';
export type CompanySize = 'under_20' | '20_or_more' | 'unknown';
export type Region = 'wallonia' | 'brussels' | 'flanders' | 'german_community';

export interface UserProfile {
  locale: Locale;
  status: EmploymentStatus;
  workerCategory?: WorkerCategory;
  stage?: IncapacityStage;
  contractStatus?: ContractStatus;
  companySize?: CompanySize;
  region?: Region;
  incapacityStartDate?: string;      // ISO YYYY-MM-DD (obligatoire en 1re année)
  cmiPeriodEndDate?: string;         // ISO YYYY-MM-DD (optionnel en invalidité)
  currentCertEndDate?: string;       // ISO YYYY-MM-DD (optionnel)
  convocationDate?: string;          // ISO YYYY-MM-DD (optionnel)
  adaptedWorkStartDate?: string;     // ISO YYYY-MM-DD (optionnel)
}

export type RuleStatus = 'in_force' | 'voted_pending_mb';

export interface OfficialSource {
  labelFr: string;
  labelNl: string;
  urlFr: string;
  urlNl?: string;
  verifiedAt: '2026-11-30';
}

export interface TimelineMilestone {
  id: string;                        // ex. 'M-R01-DECL', 'M-R06-Q10'
  ruleId: string;                    // ex. 'R-01', 'R-06'
  dateType: 'exact_deadline' | 'window_start' | 'window_end' | 'recurring_rule' | 'on_event';
  dueDate?: string;                  // ISO YYYY-MM-DD
  windowStart?: string;
  windowEnd?: string;
  isPast?: boolean;
  urgency: 'critical' | 'important' | 'info';
  title: string;
  discreetTitle: string;
  summary: string;
  sanctionSummary: string;
  legalBasis: string;
  sources: OfficialSource[];
  greyZoneNote?: string;
}

export interface TimelineResult {
  inScope: boolean;
  redirectInfo?: {
    reason: string;
    sources: OfficialSource[];
  };
  milestones: TimelineMilestone[];
  reat2PendingItems: Array<{ id: string; title: string; summary: string }>;
  verifiedAt: '2026-11-30';
}
```

---

## 6. Traitement explicite des zones grises dans le moteur v1

- **`G-01` (2,5 % vs 10 % / 100 %)** : le moteur applique les sanctions de la loi du 19/12/2025 et de l'AR du 23/01/2026 (**10 %** pour Coordinateur ReAT et services régionaux, **suppression 100 %** pour médecin-conseil et médecin du travail), tout en affichant une note transparente signalant que la page citoyenne `inami.fgov.be` Route A mentionne encore 2,5 %.
- **`G-05` (plafond 3 mois en invalidité reconnue par le CMI)** : lorsque `stage === 'invalidity_over_1y'`, le moteur **ne génère pas** de rappel trimestriel automatique. Il affiche la règle `R-11` (contact à l'avant-dernier mois avant `cmiPeriodEndDate` si renseignée) et une note invitant à confirmer avec le médecin traitant si des certificats intermédiaires sont demandés par la mutualité.
- **`G-08` (feuille de renseignements indemnités)** : affichée en tête de frise au statut `on_event` (*« Dès réception du courrier de votre mutualité »*) sans inventer de délai fixe en jours.

---

## 7. Feuille de route des jalons suivants

1. **Jalon 2 — Socle TypeScript + Moteur réglementaire + Exports + Vitest** : initialisation `package.json` / `tsconfig.json` / `vite.config.ts`, implémentation de `domain/`, `rules/`, `exports/` (`ics.ts`, `pdf.ts`), `i18n/` (`fr.ts`, `nl.ts`), et validation par suite de tests unitaires Vitest (dont les cas officiels INAMI et les 10 jours fériés belges).
2. **Jalon 3 — Interface progressive accessible FR/NL + SSG + Audit CSP** : implémentation des composants React, schéma progressif responsive (panneau desktop / tiroir mobile), modale de détail, `scripts/prerender.ts`, vérification zéro fuite réseau (`connect-src 'none'`).
3. **Jalon 4 — Validation terrain & mise en ligne** : envoi de `VALIDATION.md` aux relecteurs (généraliste + assistant social FR/NL), bascule de `VALIDATION_STATUS`, déploiement sur `maladelongueduree.be`.
