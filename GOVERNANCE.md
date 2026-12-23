# GOVERNANCE.md — Manuel opérationnel, veille juridique et reprise

Ce document décrit les procédures opérationnelles pour maintenir `maladelongueduree.be`, organiser la veille réglementaire belge, assurer le déploiement sécurisé et préparer la reprise du projet par une ASBL ou organisation partenaire.

---

## 1. Cycle de veille *Moniteur belge* & mise à jour des règles

Le moteur repose sur des constantes de fraîcheur et des drapeaux explicites dans `src/rules/registry.ts` :

1. **Détection** : surveillance hebdomadaire du *Moniteur belge* (`ejustice.just.fgov.be`), des publications INAMI/RIZIV et du workflow GitHub Actions `.github/workflows/url-and-freshness.yml`, séparé en deux jobs distincts : `check-freshness` (`node scripts/check-urls.mjs --freshness-only`, strictement bloquant) et `check-urls` (`node scripts/check-urls.mjs --warn-on-transport-errors`, strictement bloquant sur les erreurs HTTP/DNS/TLS ou une panne totale, tout en déclassant les coupures réseau/timeouts imposés par les pare-feu fédéraux belges — Smals, Level27 — aux IP cloud américaines AWS/Azure en avertissements visibles + résumé *Job Summary*).
2. **Pull Request dédiée** :
   - Mettre à jour `RULES.md` avec la référence NUMAC et les liens ELI FR/NL (`/eli/.../justel`).
   - Adapter le moteur (`src/rules/registry.ts`, `src/rules/engine.ts`) et les traductions (`src/i18n/fr.ts`, `src/i18n/nl.ts`).
   - Ajouter ou adapter les tests unitaires dans `tests/`.
3. **Activation granulaire ReAT II (`REAT_II_FLAGS`)** :
   - Tant que la loi ReAT II ou un AR d'exécution n'est pas entré en vigueur, les drapeaux restent à `false` (`annualInvalidityCert`, `dmgRequirement`, `firstCert3Weeks`, `week6ExtraData`, `fondsReatMonth7`, ainsi que `ENABLE_REAT_II`).
   - Ne basculer chaque drapeau à `true` qu'après publication au *Moniteur belge* et vérification de la date exacte d'entrée en vigueur.
4. **Mise à jour des 3 dates de fraîcheur** :
   - `RULES_VERIFIED_AT` : date du jour de vérification (`YYYY-MM-DD`).
   - `RULES_SOFT_REVIEW_BY` : échéance de relecture préventive (généralement +1 à +2 mois).
   - `RULES_HARD_EXPIRE_AT` : date couperet au-delà de laquelle les exports `.ics`/PDF sont bloqués et la CI échoue (`today >= hard - 7j`).
5. **Validation CI & déploiement** : `npm run typecheck && npm test && npm run build && npm run verify:dist`, puis `npm run check:urls` en local depuis l'Europe/Belgique (contrôle 100 % strict des 60 URLs officielles sans filtrage IP cloud US).

---

## 2. Ouverture progressive par langue (`isLocalePublic`)

L'ouverture au public est pilotée par deux verrous dans `src/rules/registry.ts` :

- `IS_PUBLIC_RELEASE` (`false` pendant la bêta fermée, `true` lors de l'ouverture).
- `VALIDATION_STATUS` (`fr: 'pending_review' | 'validated'`, `nl: 'pending_review' | 'validated'`).
- La fonction `isLocalePublic(locale)` ne retourne `true` que si `IS_PUBLIC_RELEASE === true` **et** `VALIDATION_STATUS[locale] === 'validated'`.

**Procédure :**
1. En bêta fermée : `IS_PUBLIC_RELEASE = false`. Aucun `sitemap.xml`, `noindex, nofollow, noarchive` partout.
2. Une fois `VALIDATION.md` signé pour une langue (ex. `FR` d'abord), passer `VALIDATION_STATUS.fr = 'validated'`, puis basculer `IS_PUBLIC_RELEASE = true` et retirer `X-Robots-Tag: noindex...` de `public/_headers` (et des fichiers `deploy/`).
3. Garder `nl: 'pending_review'` tant que la relecture NL n'est pas finalisée : la langue reste utilisable avec le bandeau de pré-validation, mais exclue de l'indexation publique.

---

## 3. Repères juridiques belges pour la reprise par une ASBL

- **Portage associatif** : l'adoption par une ASBL (ou fédération/service social existant) permet d'assurer la continuité de la veille juridique, la gestion du nom de domaine et la responsabilité éditoriale.
- **Loi du 3 juillet 2005 relative aux droits des volontaires** : encadre l'activité des contributeurs bénévoles au sein d'une ASBL (note d'organisation, couverture d'assurance responsabilité civile volontaire).
- **Livre 6 du Code civil belge (responsabilité extracontractuelle)** : justifie le maintien d'un disclaimer clair (outil purement informatif, non substitutif à la mutualité ou au médecin), la traçabilité datée des règles et le coupe-circuit `RULES_HARD_EXPIRE_AT`.
- **RGPD (logs techniques d'accès)** : l'application ne collecte aucune donnée personnelle ni médicale en RAM/stockage, mais l'hébergeur web (Cloudflare ou serveur Apache/Nginx) traite techniquement les adresses IP dans ses journaux HTTP. Configurer une rétention minimale des logs sur l'hébergeur et documenter ce point dans la page À propos / Over.

---

## 4. Guide de déploiement & vérification

### Option A — Bêta fermée (Cloudflare Pages + Cloudflare Access)
1. Connecter le dépôt à Cloudflare Pages (`npm run build`, répertoire de sortie `dist`).
2. `public/_headers` est copié vers `dist/_headers` et applique `X-Robots-Tag: noindex, nofollow, noarchive`, CSP stricte et `Cache-Control`.
3. Activer **Cloudflare Access** (Zero Trust) devant l'URL de prévisualisation/bêta pour restreindre l'accès aux relecteurs.

### Option A bis — Bêta temporaire sans carte bancaire (Firebase Hosting Preview Channel)
1. La configuration `firebase.json` sert `dist/` avec `trailingSlash: true`, `X-Robots-Tag: noindex, nofollow, noarchive` et les mêmes en-têtes CSP/sécurité.
2. Déployer uniquement sur un **canal de prévisualisation éphémère** (sans publier sur le canal `live`) :
   ```bash
   firebase hosting:channel:deploy beta --expires 30d --project <project-id>
   ```
3. **Limites à connaître** : cette option s'appuie sur une URL aléatoire à expiration automatique (30 jours) + `noindex`, mais n'offre **pas** de barrière d'authentification comme Cloudflare Access. Ne jamais utiliser ce canal pour une ouverture grand public, et le supprimer dès la fin des relectures (`firebase hosting:channel:delete beta --project <project-id>`).

### Option B — Production sur hébergeur statique européen (Apache / Nginx)
1. Copier le contenu de `dist/` sur le serveur.
2. Utiliser les modèles dans `deploy/` (`deploy/apache.htaccess` ou `deploy/nginx.conf` + `deploy/nginx-security-headers.conf`).
3. Vérifier que les blocs `X-Robots-Tag: noindex...` sont retirés/commentés uniquement lorsque `IS_PUBLIC_RELEASE = true`.
4. Contrôler les en-têtes HTTP et les 404 localisées après déploiement :
   ```bash
   curl -I https://maladelongueduree.be/
   curl -I https://maladelongueduree.be/fr/page-inexistante
   curl -I https://maladelongueduree.be/nl/onbestaande-pagina
   ```

---

## 5. Modèles de prise de contact (relecture terrain & portage)

> [!NOTE]
> Ces modèles ne citent que des faits vérifiés dans `RULES.md` (droit positif 2026 et mesures ReAT II votées en attente de publication au *Moniteur belge*).

### A. Médecin généraliste / *Huisarts* (FR)
> **Objet :** Relecture courte (15 min) — outil citoyen gratuit sur l'incapacité de travail > 14 jours
>
> Bonjour Docteur,
>
> Nous développons un outil citoyen gratuit, open source (MIT) et bilingue (`maladelongueduree.be`), fonctionnant 100 % dans le navigateur sans aucune collecte de données patient, pour aider les salariés en incapacité de > 14 jours à s'y retrouver dans leurs échéances (Mult-eMediatt, plafond de 3 mois, contacts médecin-conseil, CMI).
>
> Avant toute mise en ligne publique, nous souhaitons faire relire 4 questions pratiques de terrain (`G-04` à `G-07`) et la terminologie médicale par un médecin généraliste. La fiche (`VALIDATION.md`) prend environ 15 minutes et vous pouvez la tester sur notre bêta fermée.
>
> Seriez-vous disponible pour y jeter un œil ou nous orienter vers un confrère intéressé ? Merci d'avance.

### B. *Huisarts* (NL)
> **Objet / Onderwerp:** Korte nalezing (15 min) — gratis burgertool over arbeidsongeschiktheid > 14 dagen
>
> Beste dokter,
>
> Wij ontwikkelen een gratis, open-source (MIT) en tweetalige burgertool (`maladelongueduree.be`) die 100 % lokaal in de browser werkt zonder enige patiëntgegevens op te slaan, om werknemers bij arbeidsongeschiktheid > 14 dagen te helpen hun administratieve termijnen op te volgen (Mult-eMediatt, plafond van 3 maanden, contacten adviserend arts, GRI).
>
> Vóór een publieke lancering willen wij 4 praktijkvragen (`G-04` t.e.m. `G-07`) en de medische terminologie laten nalezen door een huisarts (`VALIDATION.md`, ca. 15 minuten).
>
> Zou u bereid zijn om dit even te bekijken of ons door te verwijzen naar een geïnteresseerde collega? Alvast hartelijk dank.

### C. Assistant social de mutuelle / *Sociaal assistent ziekenfonds* (FR / NL)
> **FR :** Bonjour, nous préparons un outil citoyen gratuit et sans collecte de données (`maladelongueduree.be`) pour aider les salariés du secteur privé en incapacité (> 14 jours / invalidité) à suivre leurs obligations et délais légaux 2026. Avant toute ouverture publique, nous cherchons l'avis d'un assistant social de mutuelle sur quelques points pratiques (`G-01`, `G-03`, `G-08` à `G-12` dans `VALIDATION.md`, ~15 min). Seriez-vous d'accord de nous faire un retour ?
>
> **NL :** Beste, wij ontwikkelen een gratis burgertool zonder gegevensopslag (`maladelongueduree.be`) om werknemers in arbeidsongeschiktheid (> 14 dagen / invaliditeit) te helpen bij het opvolgen van hun wettelijke termijnen 2026. Vóór publieke openstelling zoeken wij het advies van een sociaal assistent van een ziekenfonds over enkele praktijkpunten (`G-01`, `G-03`, `G-08` t.e.m. `G-12` in `VALIDATION.md`, ca. 15 min). Zou u bereid zijn om uw feedback te geven?

### D. ASBL / Organisation partenaire (portage & continuité)
> **Objet :** Proposition de portage ou de partenariat — outil citoyen `maladelongueduree.be` (MIT, 100 % client-side)
>
> Bonjour,
>
> Nous avons conçu `maladelongueduree.be`, un outil citoyen bilingue (FR/NL) sous licence MIT destiné aux salariés en incapacité de longue durée. Par conception, l'outil ne stocke aucune donnée personnelle (exécution 100 % en mémoire vive, zéro backend, zéro tracker) et intègre un coupe-circuit d'obsolescence juridique.
>
> Le prototype technique est finalisé et verrouillé en bêta fermée en attente de validation terrain (`VALIDATION.md`). Nous recherchons une ASBL ou structure existante souhaitant adopter, héberger ou co-gouverner cet outil sur le long terme (veille *Moniteur belge* et diffusion auprès des patients). Seriez-vous disposés à en discuter lors d'un bref échange ?
