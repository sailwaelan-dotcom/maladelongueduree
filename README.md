# maladelongueduree.be

Outil citoyen gratuit, open source (licence MIT) et bilingue (**FR / NL**) d'aide au suivi des obligations administratives pour les **salariés du secteur privé en Belgique** en incapacité de travail de plus de 14 jours ou en invalidité (> 1 an).

- **100 % client-side (RAM uniquement)** : aucune base de données, aucun compte, aucun stockage persistant (`localStorage` / `sessionStorage` / `IndexedDB` interdits), aucun tracker ni cookie tiers, zéro requête réseau après chargement (`connect-src 'none'`).
- **Moteur déterministe & traçable** : chaque échéance est calculée localement à partir du droit positif belge en vigueur et reliée à sa source officielle (`inami.fgov.be`, `riziv.fgov.be`, `ejustice.just.fgov.be`, `socialsecurity.be`, `emploi.belgique.be`).
- **Double export local** : calendrier `.ics` (RFC 5545, avec mode discret et exclusion des dates passées) et fiche récapitulative PDF vectorielle générée dans le navigateur.

---

## Où on en est (au 30/11/2026)

Le projet est actuellement au stade de **prototype v1 durci (Palier 0 complet)** :

- **Moteur réglementaire & tests automatisés** : règles `R-01` à `R-16` sur le **droit positif 2026**, strictement séparées du bloc informatif **ReAT II** (`ENABLE_REAT_II = false`, 6 mesures votées en attente de publication au *Moniteur belge* et d'arrêtés royaux d'exécution).
- **Verrouillage bêta (`noindex`)** : `IS_PUBLIC_RELEASE = false`, `VALIDATION_STATUS = { fr: 'pending_review', nl: 'pending_review' }`, balises `<meta name="robots" content="noindex, nofollow, noarchive">`, en-tête `X-Robots-Tag`, absence de `sitemap.xml`.
- **Statut de mise en ligne** : **NON encore déployé publiquement et NON encore validé sur le terrain** par des professionnels de santé ou des assistants sociaux de mutuelle.

---

## Ce qu'il reste à faire avant toute ouverture publique

- [ ] **1. Validation terrain FR/NL (`VALIDATION.md`)** : faire relire les **12 zones grises (`G-01` à `G-12`)** et la terminologie FR/NL par **au moins 1 médecin généraliste et 1 assistant social de mutuelle par langue** (`FR` et `NL`), puis consigner les sign-offs dans `VALIDATION.md`.
- [ ] **2. Portage / adoption par une ASBL ou organisation existante** : transférer la gouvernance et l'hébergement à une structure associative ou institutionnelle assurant le cadre légal (loi du 3 juillet 2005 sur le volontariat, continuité de la veille juridique ; voir [GOVERNANCE.md](GOVERNANCE.md)).
- [ ] **3. Veille *Moniteur belge* (ReAT II & AR d'exécution)** : suivre la publication effective de la loi ReAT II et des arrêtés royaux correspondants, puis activer progressivement les drapeaux `REAT_II_FLAGS` et mettre à jour les dates de fraîcheur.
- [ ] **4. Déploiement progressif** : déployer d'abord en **bêta fermée** (Cloudflare Pages + Cloudflare Access, ou canal de prévisualisation temporaire Firebase Hosting via `firebase.json` pour les relectures sans carte bancaire), vérifier les en-têtes de sécurité et les 404 localisées, puis basculer `IS_PUBLIC_RELEASE = true` et `VALIDATION_STATUS[locale] = 'validated'` **par langue validée** (`isLocalePublic`).

---

## Garde-fous non-négociables

1. **Confidentialité & RGPD** : exécution 100 % en mémoire vive (RAM), zéro télémétrie, zéro cookie, aucun paramètre sensible dans l'URL, aucune police ou ressource CDN externe.
2. **Exactitude réglementaire & périmètre strict** : limité en v1 aux salariés du secteur privé ; les autres statuts (indépendants, fonctionnaires Medex, accidents du travail / maladies professionnelles Fedris, chômeurs complets au J1) reçoivent une redirection propre vers les sources officielles.
3. **Coupe-circuit d'obsolescence (3 dates)** : `RULES_VERIFIED_AT`, `RULES_SOFT_REVIEW_BY` (avertissement doux dans l'interface et les exports PDF) et `RULES_HARD_EXPIRE_AT` (blocage des exports et avertissement critique si dépassé), contrôlés aussi en CI.
4. **Hors périmètre MDR / AI Act** : outil purement informatif et déterministe de suivi administratif (aucune IA générative, aucun diagnostic, aucune décision médicale ou clinique).

---

## Commandes de développement

```bash
npm ci                 # Installer les dépendances
npm run dev            # Serveur de développement Vite
npm run typecheck      # Vérification TypeScript stricte
npm test               # Suite de tests unitaires Vitest
npm run build          # Build client + SSR + pré-rendu statique dans dist/
npm run verify:dist    # Vérification de dist/ (bêta noindex, CSP, 404, assets)
npm run check:urls     # Contrôle strict local des 60 URLs officielles (--check-freshness, --freshness-only)
```

---

## Documentation du projet

- [RULES.md](RULES.md) — Référentiel réglementaire belge (`R-01` à `R-16` en vigueur + `R-FUT-01` à `06` ReAT II) et sources officielles.
- [VALIDATION.md](VALIDATION.md) — Fiche de relecture terrain FR/NL (`G-01` à `G-12`, terminologie, registre de sign-off).
- [ARCHITECTURE.md](ARCHITECTURE.md) — Architecture technique, sécurité CSP/headers, pré-rendu statique et CI.
- [GOVERNANCE.md](GOVERNANCE.md) — Manuel opérationnel (veille *Moniteur belge*, reprise par ASBL, déploiement bêta/prod, modèles de contact).
- [LICENSE](LICENSE) — Licence MIT.
