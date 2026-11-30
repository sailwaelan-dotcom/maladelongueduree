# VALIDATION.md — Fiche de relecture terrain (`FR` / `NL`)

**Projet :** `maladelongueduree.be` (outil citoyen bénévole, 100 % client-side, sans collecte de données patient)  
**Référentiel audité :** [RULES.md](RULES.md) (vérifié au `2026-11-30`)  
**Objectif :** Conformément au garde-fou #2 de [README.md](README.md), valider les **12 zones grises (`G-01` à `G-12`)** et la **terminologie FR/NL** auprès d'un médecin généraliste (*huisarts*) et d'un assistant social de mutuelle (*sociaal assistent ziekenfonds*) avant toute mise en ligne publique.

> [!NOTE]
> **Mode d'emploi pour le relecteur (~15 minutes)**  
> Il n'est pas nécessaire de relire tout le droit social : concentre-toi uniquement sur les questions pratiques de ta partie et sur le tableau terminologique FR/NL correspondant. Chaque réponse permet d'éviter une fausse alerte ou une omission pour des patients souvent fatigués ou en burn-out.

---

## Partie 1 — Questionnaire Médecin généraliste / *Huisarts*

### Questions pratiques (`G-04` à `G-07`)

1. **`G-04` — Certificats émis par un médecin spécialiste ou un hôpital (hors généraliste)**  
   L'obligation *Mult-eMediatt* au 01/01/2026 vise expressément les médecins généralistes, tandis que le plafond de 3 mois vise aussi les spécialistes, dentistes et sages-femmes.  
   - En pratique, lorsqu'un patient sort d'hospitalisation ou d'une consultation de spécialiste avec un certificat > 14 jours, l'hôpital/le spécialiste l'envoie-t-il via *Mult-eMediatt* ou le patient doit-il encore l'envoyer lui-même sur papier à sa mutualité ?  
   - **Réponse / nuance recommandée pour l'outil :** _________________________________________________

2. **`G-05` — Articulation entre le plafond de 3 mois (`R-04`) et une invalidité déjà reconnue par le CMI (POINT BLOQUANT)**  
   Une fois le patient reconnu en invalidité (> 1 an) par le Conseil médical de l'invalidité (CMI / GRI) pour une période donnée (ex. 1 an ou 2 ans), doit-il encore obtenir des certificats tous les 3 mois auprès de son généraliste, ou uniquement lors de la réévaluation CMI (puis annuellement dès l'entrée en vigueur de ReAT II) ?  
   *(Par prudence, l'outil v1 ne génère pas de rappel trimestriel en invalidité tant que ce point n'est pas tranché.)*  
   - **Réponse :** ☐ Certificats tous les 3 mois requis même en invalidité ☐ Uniquement à la réévaluation CMI / annuel ReAT II ☐ Dépend de la mutualité  
   - **Commentaire :** _________________________________________________

3. **`G-06` — Preuve d'envoi *Mult-eMediatt* et pannes techniques**  
   - En cabinet, comment le patient sait-il avec certitude que l'eCIT est bien parti (accusé dans *eBox Citoyen*, trace dans le dossier, papier remis en main propre en cas de panne) ?  
   - Quel réflexe concret recommander au patient pour éviter un litige sur la date d'envoi ?  
   - **Réponse :** _________________________________________________

4. **`G-07` — Certificat employeur vs certificat mutualité**  
   - Les employeurs continuent d'exiger un certificat papier (sans diagnostic) pouvant dépasser 3 mois, tandis que le volet mutuelle est plafonné à 3 mois. Quelles confusions observes-tu le plus souvent chez les patients (ex. croire que *Mult-eMediatt* prévient aussi l'employeur) ?  
   - **Réponse :** _________________________________________________

### Validation terminologique médicale (`FR` / `NL`)

| Terme FR utilisé dans l'outil | Terme NL utilisé dans l'outil | Correct ? (Oui/Non + correction) |
| :--- | :--- | :--- |
| Certificat d'incapacité de travail (eCIT) | Getuigschrift van arbeidsongeschiktheid (eGAO) | ☐ Oui ☐ À corriger : __________ |
| Dossier Médical Global (DMG) | Globaal Medisch Dossier (GMD) | ☐ Oui ☐ À corriger : __________ |
| Médecin-conseil (mutualité) | Adviserend arts (ziekenfonds) | ☐ Oui ☐ À corriger : __________ |
| Conseiller en prévention-médecin du travail | Preventieadviseur-arbeidsarts | ☐ Oui ☐ À corriger : __________ |

---

## Partie 2 — Questionnaire Assistant social de mutuelle / *Sociaal assistent ziekenfonds*

### Questions pratiques (`G-01`, `G-03`, `G-08` à `G-12`)

1. **`G-01` — Contradiction « 2,5 % » (page web INAMI) vs « 10 % / suppression 100 % » (Loi 19/12/2025 & AR 23/01/2026)**  
   La page grand public INAMI « Route A » mentionne encore 2,5 %, alors que la loi et les AR en vigueur depuis le 01/03/2026 prévoient **10 %** (Coordinateur ReAT / services régionaux) et **suppression 100 %** (médecin-conseil / médecin du travail).  
   - Sur le terrain, les mutualités appliquent-elles toutes strictement le barème 10 % / 100 % depuis mars/juin 2026 ?  
   - **Réponse :** ☐ Oui, strictement 10 % / 100 % ☐ Période de tolérance / avertissement préalable  
   - **Commentaire :** _________________________________________________

2. **`G-03` — Référence juridique exacte de l'obligation *Mult-eMediatt* et du plafond 3 mois au 01/01/2026**  
   Le PDF extrait du Règlement du 16/04/1997 disponible sur `inami.fgov.be` affiche encore l'ancienne mention « avec le consentement du titulaire ». Quelle est la référence exacte publiée au *Moniteur belge* modifiant le Règlement du 16/04/1997 pour l'obligation au 01/01/2026 ?  
   - **Réponse :** _________________________________________________

3. **`G-08` — Feuille de renseignements indemnités / *Inlichtingenblad***  
   Sans ce document, aucun paiement n'est versé en début d'incapacité, mais les délais de renvoi varient selon les organismes assureurs (MC/CM, Solidaris, Partenamut/Helan, Mutualité Neutre, Mutualité Libérale, CAAMI/HZIV).  
   - Quel libellé / délai standard recommandes-tu pour l'outil sans induire en erreur ?  
   - **Réponse :** _________________________________________________

4. **`G-09` — « Justification valable » (médicale et non médicale) & levée de sanction 10 %**  
   - Quels motifs **non médicaux** sont concrètement acceptés par les mutualités pour excuser une absence à un contact ReAT (art. 100, § 1er/4, al. 4) ?  
   - Comment la règle des « cas dignes d'intérêt » (perte ≥ 25 € + force majeure ou faible revenu) est-elle appliquée en pratique lors d'une déclaration tardive ?  
   - **Réponse :** _________________________________________________

5. **`G-10` — Articulation S+8 (médecin du travail) et S+10 (questionnaire médecin-conseil)**  
   - Comment éviter que le salarié confonde l'évaluation du potentiel de travail par le médecin du travail (S+8) et le questionnaire mutualité (S+10), notamment pour la dispense du questionnaire si un trajet de réintégration employeur est déjà en cours ?  
   - **Réponse :** _________________________________________________

6. **`G-11` — Rechute courte (≤ 14 jours) dans les 8 semaines (nouvelle règle salaire garanti 2026)**  
   Si un salarié retombe malade pour ≤ 14 jours dans les 8 semaines suivant une précédente incapacité ayant épuisé le salaire garanti :  
   - Le délai de 7 jours civils vers la mutualité court-il strictement dès le 1er jour de rechute ?  
   - Le généraliste doit-il obligatoirement utiliser *Mult-eMediatt* (car il s'agit d'une rechute/prolongation) ?  
   - **Réponse :** _________________________________________________

7. **`G-12` — Samedi comme jour ouvrable (Loi 26/12/2022) & tolérance postale / dépôt électronique (`R-01`, `R-13`)**  
   En sécurité sociale (Loi du 26/12/2022, art. 2), le samedi compte comme jour ouvrable pour la tolérance postale de **5 jours ouvrables** (art. 2, al. 6 Règlement 16/04/1997), alors que l'art. 19 reporte le délai initial s'il tombe un samedi/dimanche/férié :  
   - En pratique, lorsqu'un délai initial reporté au lundi fait tomber le 5e jour ouvrable de grâce postale un **samedi**, les mutualités acceptent-elles sans retenue un cachet postal du lundi suivant (ou un dépôt électronique le samedi pour `R-13` reprise spontanée) ?  
   - **Réponse :** _________________________________________________

### Validation terminologique sociale (`FR` / `NL`)

| Terme FR utilisé dans l'outil | Terme NL utilisé dans l'outil | Correct ? (Oui/Non + correction) |
| :--- | :--- | :--- |
| Feuille de renseignements (indemnités) | Inlichtingenblad (uitkeringen) | ☐ Oui ☐ À corriger : __________ |
| Potentiel de travail | Arbeidspotentieel | ☐ Oui ☐ À corriger : __________ |
| Coordinateur Retour au Travail | Terug Naar Werk-coördinator (TNW-coördinator) | ☐ Oui ☐ À corriger : __________ |
| Conseil médical de l'invalidité (CMI) | Geneeskundige raad voor invaliditeit (GRI) | ☐ Oui ☐ À corriger : __________ |
| Cas dignes d'intérêt | Behartigenswaardige gevallen | ☐ Oui ☐ À corriger : __________ |
| Salaire garanti | Gewaarborgd loon | ☐ Oui ☐ À corriger : __________ |

---

## Partie 3 — Suivi de veille *Moniteur belge* (`G-02` — ReAT II / TNW II)

Checklist bloquante avant de basculer le drapeau `ENABLE_REAT_II = true` dans le moteur de règles :

- [ ] Publication au *Moniteur belge* de la loi ReAT II / TNW II (votée à la Chambre le 19–20/11/2026) : noter le NUMAC et les liens ELI FR (`/eli/loi/.../justel`) et NL (`/eli/wet/.../justel`).
- [ ] Vérifier la ou les **dates exactes d'entrée en vigueur** de chaque mesure (décembre 2026 vs 2027).
- [ ] Publication de l'AR fixant la **liste des pathologies graves** dispensées du certificat annuel d'invalidité (`R-FUT-01`).
- [ ] Publication de l'AR fixant les **exceptions DMG** pour prescrire un CIT (`R-FUT-02`).
- [ ] Publication de l'AR fixant la durée maximale à **3 semaines** du 1er certificat généraliste (`R-FUT-03`).
- [ ] Publication de l'AR sur les **données complémentaires à 6 semaines** pour codes F, M et Z73.0 (`R-FUT-04`).

---

## Partie 4 — Registre de sign-off par langue (`FR` / `NL`)

Le retrait du bandeau « En cours de validation terrain » dans l'interface est conditionné par langue dans `VALIDATION_STATUS` (`src/rules/registry.ts`).

| Langue | Profil relecteur | Nom / Organisation (optionnel) | Date | Statut (`pending_review` / `validated`) |
| :--- | :--- | :--- | :--- | :--- |
| `FR` | Médecin généraliste | | | `pending_review` |
| `FR` | Assistant social de mutuelle | | | `pending_review` |
| `NL` | Huisarts | | | `pending_review` |
| `NL` | Sociaal assistent ziekenfonds | | | `pending_review` |
