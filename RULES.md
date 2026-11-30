# RULES.md — Référentiel réglementaire INAMI / ReAT 2026 (Périmètre v1)

**Date de dernière vérification :** `2026-11-30`

> [!WARNING]
> **Avertissement légal (garde-fou `README.md`)**
> Ce document constitue un référentiel citoyen à caractère purement informatif, sans valeur juridique contraignante. Il ne remplace ni l'avis d'un médecin traitant, ni celui du médecin-conseil ou d'un assistant social de mutualité, ni un conseil juridique.
> **Validation terrain obligatoire** : relecture par un médecin généraliste et un assistant social de mutuelle requise avant toute mise en ligne publique de l'outil.

---

## Périmètre v1 et distinction juridique critique (au 30/11/2026)

### Périmètre strict v1 (Inclus)
- Travailleurs **salariés du secteur privé** en Belgique (ouvriers et employés) reconnus en **incapacité de travail primaire > 14 jours** (1re année) et/ou en **invalidité** (> 1 an).
- Inclut également le cas du salarié du secteur privé dont le **contrat de travail prend fin pendant l'incapacité** (licenciement, fin de CDD, force majeure médicale), car la loi du 19/12/2025 et l'AR du 06/04/2026 lui imposent des démarches obligatoires auprès des services régionaux de l'emploi (Forem / Actiris / VDAB / ADG).

### Hors périmètre v1 (Exclus explicitement)
- Travailleurs indépendants et conjoints aidants (AR du 20 juillet 1971).
- Agents statutaires des services publics relevant de Medex / HR Rail / Police.
- Demandeurs d'emploi déjà au chômage complet au premier jour d'incapacité (délai spécifique de 7 jours civils dès le départ).
- Incapacités de travail de 14 jours ou moins sans prolongation.
- Accidents du travail et maladies professionnelles (régime Fedris), repos de maternité / paternité.

### Distinction juridique majeure au 30 novembre 2026 (à ne jamais fusionner dans l'UI)
1. **`EN VIGUEUR`** — Droit positif publié au *Moniteur belge* au 30/11/2026 : Loi « TNW I / ReAT I » du 19/12/2025 (MB 30/12/2025), AR du 17/12/2025 « Réintégration 3.0 » (MB 30/12/2025), obligation Mult-eMediatt > 14 j et plafond de 3 mois au 01/01/2026, AR du 23/01/2026 (e.v. 01/03/2026), AR du 06/04/2026 (e.v. 01/06/2026), AR du 03/09/2026 (effet 01/09/2026).
2. **`VOTÉ CHAMBRE — EN ATTENTE MB / AR`** — Projet de loi « ReAT II / TNW II » (4e vague), **adopté en séance plénière à la Chambre dans la nuit du 19 au 20 novembre 2026** (visite/certificat annuel d'invalidité, DMG obligatoire pour prescrire un CIT, 1er certificat réduit à 3 semaines par AR, données complémentaires à 6 semaines pour codes F/M/Z73.0, réévaluation d'~218.000 dossiers d'ici 2029, amendes SECM 3.500 €/28.000 €, *Fit Note* 2027, élargissement Fonds ReAT dès le 7e mois). **Non encore publié au *Moniteur belge* au 30/11/2026 et dépendant d'arrêtés royaux d'exécution** : ne doit pas générer d'alertes de sanction comme droit exécutoire dans le moteur v1 tant que le MB et les dates exactes d'entrée en vigueur ne sont pas publiés.

---

## 1. Frise chronologique maître (Matrice v1)

| Jalon / Moment | ID | Acteur | Obligation clé | Délai légal | Sanction / Risque | Statut (30/11/2026) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **J+1 à J+14 / J+28** | `R-01`, `R-03` | Patient salarié & médecin généraliste | Déclaration initiale à la mutualité + envoi électronique obligatoire via Mult-eMediatt si > 14 j (papier employeur conservé) | **14 jours civils** (ouvrier) / **28 jours civils** (employé), 1er jour inclus (+ tolérance cachet postal 5 j ouvrables) | **-10 % par jour** d'indemnité jusqu'au jour de déclaration inclus (levée possible si perte ≥ 25 € + force majeure / faible revenu) | `EN VIGUEUR` |
| **Prolongation / Rechute** | `R-02`, `R-03` | Patient salarié & médecin généraliste | Déclaration prolongation / rechute (Mult-eMediatt obligatoire pour généraliste). Nouveau seuil salaire garanti employeur : **8 semaines** | **7 jours civils** (+ solde éventuel des 14/28 j) | **-10 % par jour** en cas de retard ; perte d'indemnités si rechute ≤ 8 sem. non déclarée | `EN VIGUEUR` (01/01/2026) |
| **Tous les ≤ 3 mois** | `R-04` | Prescripteur & patient | Renouvellement du certificat destiné à la mutualité (plafond max 3 mois/certificat, quelle que soit la pathologie) | Avant expiration de la période en cours (≤ 3 mois) | Blocage technique Mult-eMediatt si > 3 mois ; si oubli de renouvellement → déclaration tardive (**-10 %/j**) | `EN VIGUEUR` (01/01/2026) |
| **Avant reprise adaptée** | `R-13` | Patient salarié | Déclarer la reprise à temps partiel et demander l'autorisation du médecin-conseil | Au plus tard le **1er jour ouvrable précédant la reprise** | Examen médical sous 30 j ouvrables ; récupération / réduction ou fin de reconnaissance (art. 101) | `EN VIGUEUR` |
| **Semaine 8** | `R-12` | Employeur / Médecin du travail | Estimation du « potentiel de travail » par le médecin du travail ou infirmier (Réintégration 3.0) | Dès **8 semaines** d'IT (obligatoire pour l'employeur) | Absences injustifiées aux convocations recommandées du médecin du travail → **suppression 100 %** (`R-08`) | `EN VIGUEUR` (01/01/2026) |
| **Semaine 10** | `R-06` | Médecin-conseil & patient | Réception et renvoi du questionnaire « Retour au Travail » | Réponse sous **2 semaines** (vers S+12) | Relance Coordinateur ReAT puis convocation à un **contact physique obligatoire** (absence → suppression 100 %, `R-08`) | `EN VIGUEUR` |
| **Mois 4 (fin du 4e mois)** | `R-07` | Médecin-conseil / équipe multi. & patient | Contact physique obligatoire + 1re estimation du potentiel de travail (catégories 1 à 4) | Au plus tard le **dernier jour du 4e mois** d'IT | Absence injustifiée au contact physique → avertissement recommandé puis **suppression 100 %** (`R-08`) | `EN VIGUEUR` |
| **Mois 6 (au plus tard)** | `R-08`, `R-12` | Coordinateur ReAT / Employeur ≥ 20 trav. / Patient | 1er contact Coordinateur ReAT si cat. 4 ; lancement trajet réintégration employeur (si ≥ 20 trav. & potentiel) ; FMM possible dès 6 mois | Au plus tard durant le **6e mois** (FMM dès **6 mois** ininterrompus) | Absence 1er contact Coordinateur ReAT → **-10 %** après avertissement (`R-08`) | `EN VIGUEUR` (01/01 et 01/03/2026) |
| **Mois 7** | `R-07`, `R-09`, `R-10` | Médecin-conseil / CMI / Patient | Contact physique d'évaluation (cat. 1, 3, cat. 4 sans trajet, non classés) ; CMI compétent dès le 7e mois ; contact spontané service régional possible (Route C) | Courant du **7e mois** (Route C dès le 1er jour du 7e mois) | Absence injustifiée contrôle médical CMI → **suspension 100 %** + perte définitive après **60 j** (`R-10`) | `EN VIGUEUR` |
| **Mois 11** | `R-07`, `R-11` | Médecin-conseil / équipe multi. & patient | Contact physique préparant la proposition d'invalidité au CMI | Courant du **11e mois** | Absence injustifiée → **suppression 100 %** (`R-08` / `R-10`) | `EN VIGUEUR` |
| **Mois 12+ (Invalidité)** | `R-10`, `R-11` | CMI / Médecin-conseil & patient | Reconnaissance invalidité (65 % / 55 % / 40 %) ; contact physique à l'avant-dernier mois de chaque période CMI ; convocations CMI | Avant-dernier mois de la période CMI ; **60 j calendrier** pour réagir en cas de contrôle manqué | Suspension immédiate par recommandé ; fin définitive de l'invalidité si aucun contact sous **60 j** | `EN VIGUEUR` |
| **Mois 12+ (ReAT II)** | `R-FUT-01` | Patient & médecin traitant (DMG) | Visite et certificat médical annuel obligatoire en invalidité (sauf pathologies graves jusqu'à la pension) | **1 fois par an** (certificat max 1 an) | Suspension des indemnités d'invalidité (selon AR d'exécution à paraître) | `VOTÉ CHAMBRE — EN ATTENTE MB / AR` |
| **Fin de contrat en IT** | `R-09` | Patient sans contrat (avec potentiel) | Inscription Forem/Actiris/VDAB/ADG + présence aux entretiens conseillers | Inscription sous **14 jours** du renvoi (preuve à la mutualité +7 j) | Avertissement recommandé puis **-10 %** d'indemnité jusqu'à inscription/contact effectif | `EN VIGUEUR` (01/06/2026) |
| **Reprise spontanée** | `R-14` | Patient salarié | Avertir la mutualité par écrit de la reprise du travail | **8 jours calendrier** suivant la fin de l'incapacité | Risque de récupération d'indemnités payées indûment | `EN VIGUEUR` |
| **Contestation / Recours** | `R-14` | Patient salarié | Recours Tribunal du travail + inscription demandeur d'emploi (allocations provisoires) | **3 mois** suivant la notification de la décision | Forclusion du recours si délai de 3 mois dépassé | `EN VIGUEUR` |
| **Vacances / Étranger** | `R-15` | Patient salarié | Avertir la mutualité (UE/EEE/Suisse) ou demander autorisation préalable (hors UE/EEE) | **Avant le départ** | Convocation manquée pendant absence non signalée / perte d'indemnités hors EEE sans accord | `EN VIGUEUR` |

---

## 2. Règles EN VIGUEUR au 30 novembre 2026 (Droit positif)

### `R-01` — Déclaration initiale d'incapacité de travail à la mutualité
- **Statut :** `EN VIGUEUR`
- **Acteur(s) :** Patient salarié (et médecin généraliste via Mult-eMediatt si > 14 jours, voir `R-03`).
- **Règle applicable :** Pour ouvrir le droit aux indemnités (après un stage d'attente de 12 mois comportant 180 jours à temps plein ou 800 heures à temps partiel — prolongeable jusqu'à 36 mois —, max 30 jours depuis la fin du statut salarié, cessation de toute activité et incapacité reconnue ≥ 66 %), le salarié doit faire constater et déclarer son incapacité auprès du médecin-conseil de sa mutualité.
- **Délai légal exact** (1er jour d'incapacité inclus) :
  - **Ouvrier :** **14 jours civils** (ex. début le 10 juillet → déclaration au plus tard le 23 juillet).
  - **Employé :** **28 jours civils** (ex. début le 10 juillet → déclaration au plus tard le 6 août).
  - **Report week-end / jour férié (art. 19 Règlement 16/04/1997) :** si le dernier jour tombe un samedi, dimanche ou jour férié légal, le délai initial est prolongé jusqu'au **1er jour ouvrable suivant**.
  - **Tolérance postale (Règlement 16/04/1997, art. 2 ; Loi du 26 décembre 2022, NUMAC 2022043203, art. 2) :** le certificat signé au plus tard le dernier jour du délai est réputé envoyé à temps si le cachet postal est apposé au plus tard le **5e jour ouvrable** après l'expiration du délai. En droit de la sécurité sociale (Loi du 26/12/2022, art. 2), **le samedi compte comme jour ouvrable** pour ce décompte de 5 jours ouvrables (contrairement au droit civil). Pour un envoi électronique, la date de rédaction a la même valeur que le cachet postal.
  - **Hospitalisation :** pas d'obligation de déclarer tant que le patient est hospitalisé, mais déclaration requise **immédiatement après la sortie d'hôpital**.
- **Sanction encourue & levée :**
  - **Réduction de 10 % par jour** du montant de l'indemnité à dater du jour où le droit aux indemnités aurait pris cours jusqu'au jour de la déclaration inclus (dimanches non compris).
  - **Levée possible** par la mutualité si deux conditions cumulatives sont réunies : (1) la diminution totale d'indemnité atteint **au moins 25 €**, ET (2) il existe un cas de **force majeure** ou le ménage est un **ménage à faible revenu** (« cas dignes d'intérêt »).
- **Base légale :** Loi coordonnée du 14 juillet 1994, art. 86 et 100 ; Règlement du 16 avril 1997, art. 2 et 19 ; Loi du 26 décembre 2022, art. 2 (NUMAC 2022043203).
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Déclarer son incapacité de travail (salariés et chômeurs)](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/declarer-son-incapacite-de-travail)
  - [INAMI — Règlement du 16 avril 1997 (extrait officiel Mult-eMediatt, PDF)](https://www.inami.fgov.be/SiteCollectionDocuments/mult_eMediatt_regime_salarie_independants.pdf)
  - [eJustice (Justel) — Loi du 26 décembre 2022 (NUMAC 2022043203)](https://www.ejustice.just.fgov.be/eli/loi/2022/12/26/2022043203/justel)

---

### `R-02` — Prolongations et rechutes (délai de rechute salaire garanti à 8 semaines)
- **Statut :** `EN VIGUEUR` (modification du délai de rechute salaire garanti en vigueur depuis le **1er janvier 2026**).
- **Acteur(s) :** Patient salarié et médecin traitant.
- **Règle applicable & délai légal exact :**
  - En cas de **prolongation** après la fin de la période reconnue ou de **rechute**, la déclaration doit être effectuée dans les **7 jours civils** (prolongés le cas échéant du solde non utilisé des 14 jours ouvrier ou 28 jours employé).
  - **Nouveauté 1er janvier 2026 (Loi du 19/12/2025, art. 37–39) :** en cas de même affection, l'employeur n'est tenu de payer à nouveau le (plein) salaire garanti que si la nouvelle incapacité survient **plus de 8 semaines** après la fin de la précédente période couverte par le salaire garanti (contre 14 jours auparavant). En conséquence, si le salarié retombe en incapacité dans les **8 semaines**, l'INAMI recommande d'introduire **à nouveau une déclaration à la mutualité**, même si la nouvelle absence ne dépasse pas 14 jours (ouvrier) ou 30 jours (employé).
- **Sanction encourue :** Réduction de **10 % par jour** en cas de déclaration tardive (`R-01`) ; risque d'absence d'indemnisation sur la période non couverte par le salaire garanti si aucune déclaration n'est transmise à la mutualité.
- **Base légale :** Règlement du 16 avril 1997, art. 2 ; Loi du 3 juillet 1978 relative aux contrats de travail, art. 52, § 2 et art. 73, § 1er, modifiés par la Loi du 19 décembre 2025 (art. 37–39).
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Déclarer son incapacité de travail (salariés et chômeurs)](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/declarer-son-incapacite-de-travail)
  - [eJustice (Justel) — Loi du 19 décembre 2025 (NUMAC 2025009870)](https://www.ejustice.just.fgov.be/eli/loi/2025/12/19/2025009870/justel)

---

### `R-03` — Transmission électronique obligatoire (eCIT / Mult-eMediatt) et base de données GAOCIT
- **Statut :** `EN VIGUEUR` depuis le **1er janvier 2026** (fin de la période transitoire le 31/12/2025).
- **Acteur(s) :** **Médecin généraliste** (obligation d'envoi) et **Patient** (réception de l'accusé + transmission papier employeur).
- **Règle applicable :**
  - Pour tout salarié du secteur privé, le **médecin généraliste a l'obligation légale** d'envoyer par voie électronique via **Mult-eMediatt** (intégré au logiciel médical) directement à la mutualité :
    1. toute incapacité de travail d'une durée **supérieure à 14 jours** ;
    2. toute **prolongation** d'incapacité, quelle qu'en soit la durée.
  - L'**accord préalable du patient n'est plus requis** pour cet envoi obligatoire.
  - Le patient reçoit un **accusé de réception** dans son **eBox Citoyen** ou sur papier.
  - **Points de vigilance / exceptions :**
    - **Problème technique :** si l'envoi électronique est impossible, le médecin remet un **certificat papier** au patient, qui doit alors l'envoyer lui-même dans les délais (`R-01`/`R-02`).
    - **Annulation en cas d'erreur :** possible par le médecin en principe dans les **5 minutes** suivant l'envoi (tant que le patient est présent), avec obligation d'en informer le patient.
    - **Spécialistes / hôpitaux / dentistes / sages-femmes :** l'obligation Mult-eMediatt en vigueur au 01/01/2026 vise les **médecins généralistes** (voir Zone grise `G-04`).
    - **Volet employeur :** Mult-eMediatt ne transmet **pas** le certificat aux employeurs du secteur privé ; le patient doit toujours obtenir et remettre le **certificat papier employeur** (rappel : depuis le 01/01/2026, la dispense de certificat pour le 1er jour d'absence est réduite de 3 à **2 fois par année civile**, Loi du 19/12/2025, art. 33–34).
  - **Base de données GAOCIT (Loi du 19/12/2025, art. 13, insérant art. 13/3 loi 14/07/1994, e.v. 01/01/2026) :** enregistrement des certificats électroniques (NISS patient pseudonymisé, NISS/INAMI médecin, dates début/fin, diagnostic codé, mention 1re déclaration/prolongation, date rédaction) pour suivre le comportement de prescription des médecins (rapports envoyés aux médecins) et la relation thérapeutique (dépseudonymisation au cas par cas via eHealth en cas d'indices manifestes d'abus).
- **Sanction encourue :** Pour le patient, risque indirect de sanction de **10 %/jour** (`R-01`) si le certificat n'est pas parvenu dans les délais (ex. panne technique non suivie d'un dépôt papier, ou certificat de spécialiste non envoyé).
- **Base légale :** Loi du 19 décembre 2025 (art. 13–16 et 33–34) ; Règlement du 16 avril 1997 (règles de transmission) ; Loi coordonnée du 14 juillet 1994, art. 13/3.
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Mult-eMediatt : Transmettre un certificat d'incapacité de travail électronique (médecins)](https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/medecins/incapacite-de-travail-et-reinsertion-socio-professionnelle/mult-emediatt-transmettre-un-certificat-d-incapacite-de-travail-electronique)
  - [INAMI — Votre médecin peut transmettre votre certificat électroniquement via Mult-eMediatt (citoyens)](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/incapacite-de-travail-votre-medecin-peut-transmettre-votre-certificat-electroniquement-via-mult-emediatt)
  - [INAMI — Communiqué du 25-11-2025 (Mult-eMediatt et plafond 3 mois au 01/01/2026)](https://www.inami.fgov.be/fr/presse/alleger-la-charge-administrative-relative-a-la-prescription-de-l-incapacite-de-travail-et-renforcer-l-accompagnement-des-patients)
  - [INAMI — Webinaire Politique Retour au Travail du 19-05-2026 (PDF, slides 9–11)](https://www.inami.fgov.be/SiteCollectionDocuments/20260519_presentation_webinaire_REaT.pdf)
  - [eJustice (Justel) — Loi du 19 décembre 2025 (NUMAC 2025009870)](https://www.ejustice.just.fgov.be/eli/loi/2025/12/19/2025009870/justel)

---

### `R-04` — Plafond de durée maximale des certificats d'incapacité (3 mois maximum)
- **Statut :** `EN VIGUEUR` depuis le **1er janvier 2026**.
- **Acteur(s) :** **Tous les prescripteurs** (médecins généralistes, médecins spécialistes, dentistes, sages-femmes) et **Patient** (anticipation des renouvellements).
- **Règle applicable & délai légal exact :**
  - Toute période d'incapacité de travail prescrite sur un certificat destiné à la **mutualité** (électronique via Mult-eMediatt ou papier) est plafonnée à **3 mois maximum**, **quelle que soit la gravité de l'affection**.
  - Le certificat peut être prolongé par tranches successives de **3 mois maximum** autant de fois que le prestataire le juge médicalement nécessaire.
  - Les logiciels médicaux intègrent un contrôle technique bloquant l'envoi Mult-eMediatt si la durée dépasse 3 mois.
  - **Champ d'application strict :** cette limite s'applique **uniquement aux certificats destinés à la mutualité** (elle ne s'applique pas aux certificats destinés à l'employeur).
  - Le médecin-conseil peut accepter les dates proposées, modifier la date de fin ou convoquer le patient à un examen médical.
- **Sanction / Risque :** Blocage informatique à l'émission si > 3 mois ; en cas de non-renouvellement à l'échéance par le patient, rupture de reconnaissance ou déclaration tardive de prolongation (`R-02`, sanction **10 %/jour**). *(Articulation avec l'invalidité déjà reconnue par le CMI : voir Zone grise `G-05`.)*
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [SocialSecurity.be — Certificats de maladie limités à 3 mois (05-01-2026)](https://www.socialsecurity.be/citizen/fr/actualites/certificats-de-maladie-limites-a-3-mois)
  - [INAMI — Communiqué du 25-11-2025](https://www.inami.fgov.be/fr/presse/alleger-la-charge-administrative-relative-a-la-prescription-de-l-incapacite-de-travail-et-renforcer-l-accompagnement-des-patients)
  - [INAMI — Mult-eMediatt (médecins)](https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/medecins/incapacite-de-travail-et-reinsertion-socio-professionnelle/mult-emediatt-transmettre-un-certificat-d-incapacite-de-travail-electronique)
  - [INAMI — Webinaire REaT du 19-05-2026 (PDF, slide 12)](https://www.inami.fgov.be/SiteCollectionDocuments/20260519_presentation_webinaire_REaT.pdf)

---

### `R-05` — Dossier Médical Global (DMG) — Statut au 30 novembre 2026
- **Statut :** `EN VIGUEUR` (droit aux soins et recommandation INAMI) ; l'obligation légale liant prescription d'un CIT et accès au DMG relève de **ReAT II** (voir `R-FUT-02`, en attente de publication au MB).
- **Acteur(s) :** Patient et médecin généraliste de référence.
- **Règle applicable :** Le DMG rassemble les données médicales auprès du médecin généraliste choisi par le patient. Il est ouvert gratuitement à la demande du patient, offre un meilleur remboursement des consultations chez ce généraliste et permet la mise à jour du *Sumehr* (consultable sur `Masanté.be`). L'INAMI a lancé le 30/10/2026 une campagne incitant les assurés à ouvrir ou vérifier quel médecin gère leur DMG.
- **Sanction encourue au 30/11/2026 :** Aucune sanction sur les indemnités d'incapacité en droit positif à cette date (uniquement un ticket modérateur moins avantageux en soins de santé). **Anticipation fortement recommandée** pour éviter tout blocage lors de l'entrée en vigueur de ReAT II (`R-FUT-02`).
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Le Dossier Médical Global (DMG)](https://www.inami.fgov.be/fr/themes/soins-de-sante-cout-et-remboursement/facilites-financieres/dossier-medical-global)
  - [INAMI — Campagne DMG du 30-10-2026](https://www.inami.fgov.be/fr/actualites/le-dossier-medical-global-votre-indispensable-suivi-de-sante)

---

### `R-06` — Questionnaire « Retour au Travail » (10e semaine)
- **Statut :** `EN VIGUEUR` (AR du 03/07/1996, art. 215decies, modifié en dernier lieu par AR du 03/09/2026, effet 01/09/2026).
- **Acteur(s) :** Médecin-conseil (envoi), Patient (réponse), Coordinateur Retour au Travail (relance/accompagnement).
- **Règle applicable & délais légaux exacts :**
  - **Envoi :** **10 semaines** après le début de l'incapacité de travail.
  - **Réponse du patient :** dans un délai de **2 semaines** (vers la 12e semaine).
  - **En l'absence de réponse sous 2 semaines :** le médecin-conseil demande au Coordinateur Retour au Travail de contacter le patient pour l'aider à le remplir. S'il reste impossible de le remplir, le médecin-conseil ou l'équipe multidisciplinaire convoque le patient à un **contact physique obligatoire** (art. 215decies/2).
  - **5 dispenses légales d'envoi du questionnaire (art. 215decies, al. 2) :**
    1. Gravité de la pathologie ne justifiant pas l'envoi ;
    2. Conseiller en prévention-médecin du travail déjà sollicité pour un trajet de réintégration employeur (Code du bien-être) encore en cours ;
    3. Exercice d'un travail autorisé (art. 100, § 2) ;
    4. Trajet Retour au Travail déjà entamé à la demande du titulaire (Route B, art. 215terdecies) et encore en cours ;
    5. Incapacité débutée dans les 6 mois précédant le mois suivant l'âge légal de la pension, ou après cet âge.
- **Sanction encourue :** Le défaut de réponse déclenche la convocation à un **contact physique obligatoire** d'évaluation du potentiel de travail ; l'absence injustifiée répétée à ce contact physique entraîne la **suppression totale (100 %) des indemnités** (voir `R-08`).
- **Base légale :** AR du 3 juillet 1996, art. 215decies (modifié par AR du 03/09/2026, art. 2).
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [eJustice (Justel) — AR du 3 juillet 1996 consolidé (art. 215decies)](https://www.ejustice.just.fgov.be/eli/arrete/1996/07/03/1996022344/justel)
  - [eJustice (Justel) — AR du 3 septembre 2026 (NUMAC 2026202263)](https://www.ejustice.just.fgov.be/eli/arrete/2026/09/03/2026202263/justel)
  - [INAMI — Reprendre un travail à l'initiative du médecin-conseil (Route A)](https://www.inami.fgov.be/fr/themes/reinsertion-socio-professionnelle/reprendre-un-travail-pendant-une-incapacite-de-travail-a-l-initiative-du-medecin-conseil-de-votre-mutualite)

---

### `R-07` — Calendrier des contacts physiques et évaluations du « potentiel de travail » (mutualité)
- **Statut :** `EN VIGUEUR` (AR du 03/07/1996, art. 215decies/1 à 215decies/6, modifiés par AR du 23/01/2026 et AR du 03/09/2026).
- **Acteur(s) :** Médecin-conseil / collaborateur de l'équipe multidisciplinaire (psychologue clinicien, kinésithérapeute, ergothérapeute, infirmier) et Patient.
- **Notion légale de « potentiel de travail » (Loi du 22 février 2026, NUMAC 2026001717, art. 2 et 6, effet 01/01/2026 ; art. 2, z) Loi 14/07/1994) :** remplace les « capacités restantes » ; désigne la capacité à exercer un travail adapté compte tenu de l'état de santé, en intégrant le potentiel actuel **et les possibilités futures**.
- **Jalons légaux obligatoires :**
  1. **Au plus tard le dernier jour du 4e mois** (`art. 215decies/1` et `/2`) : contact physique (sauf hospitalisation/présomption légale, pathologie grave consignée au dossier ou proche pension) + **1re estimation du potentiel de travail** classant le patient en **4 catégories** :
     - *Catégorie 1* : reprise spontanée présumée au plus tard fin du 6e mois ;
     - *Catégorie 2* : reprise non envisageable pour raisons médicales (validation obligatoire par le médecin-conseil si posée par l'équipe multidisciplinaire) ;
     - *Catégorie 3* : priorité momentanée au diagnostic ou au traitement médical ;
     - *Catégorie 4* : reprise possible après réadaptation et/ou orientation → renvoi vers le Coordinateur ReAT (1er contact au plus tard durant le **6e mois** ; ou dans le **mois** du renvoi lors d'une réévaluation ultérieure, `art. 215undecies`).
  2. **Courant du 7e mois** (`art. 215decies/3`) : contact physique d'évaluation si classé en cat. 1, cat. 3, cat. 4 ayant décliné le trajet ReAT, ou non classé (dispenses si trajet ReAT en cours, travail autorisé ou pathologie grave) + nouvelle estimation du potentiel de travail.
  3. **Courant du 11e mois** (`art. 215decies/4`) : contact physique en vue de l'évaluation et de la proposition de passage en **invalidité** au CMI (ne peut être fait par l'équipe multidisciplinaire que si le contact du 7e mois a eu lieu avec le médecin-conseil).
  4. **Avant-dernier mois de chaque période d'invalidité** constatée par le CMI (`art. 215decies/5`) : contact physique en vue de la prolongation (si le 11e mois a été fait par l'équipe multidisciplinaire, le 1er renouvellement d'invalidité doit se faire avec le médecin-conseil).
  5. **À tout autre moment** (`art. 215decies/6`, inséré par AR 03/09/2026, effet 01/09/2026) : le médecin-conseil ou l'équipe multidisciplinaire peut évaluer le potentiel de travail à tout autre moment de l'incapacité.
  - **Garantie médicale :** si le collaborateur multidisciplinaire présume une fin d'incapacité lors d'un contact physique, un **examen médical par le médecin-conseil** doit avoir lieu dans le délai d'**1 mois**.
- **Base légale :** AR du 3 juillet 1996, art. 215decies/1 à 215decies/6 et 215undecies.
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [eJustice (Justel) — AR du 3 juillet 1996 consolidé](https://www.ejustice.just.fgov.be/eli/arrete/1996/07/03/1996022344/justel)
  - [eJustice (Justel) — AR du 3 septembre 2026 (NUMAC 2026202263)](https://www.ejustice.just.fgov.be/eli/arrete/2026/09/03/2026202263/justel)
  - [Moniteur belge — AR du 3 septembre 2026 (PDF, p. 23–27)](https://www.ejustice.just.fgov.be/mopdf/2026/09/08_1.pdf#Page23)
  - [INAMI — Webinaire REaT du 19-05-2026 (PDF, slides 7–8)](https://www.inami.fgov.be/SiteCollectionDocuments/20260519_presentation_webinaire_REaT.pdf)

---

### `R-08` — Sanctions graduées ReAT I : convocations médecin-conseil, Coordinateur ReAT et médecin du travail
- **Statut :** `EN VIGUEUR` depuis le **1er mars 2026** (Loi 19/12/2025, art. 2 ; AR 23/01/2026, art. 7 et 12, MB 02/02/2026).
- **Champ temporel critique :** s'applique **indépendamment de la date de début de l'incapacité de travail** (y compris aux incapacités ayant débuté avant 2023 ou avant 2026), pour tout contact planifié au plus tôt à partir du 01/03/2026.
- **Acteur(s) :** Patient, médecin-conseil / équipe multidisciplinaire, Coordinateur ReAT, conseiller en prévention-médecin du travail.
- **Barème gradué exact :**
  1. **Contact physique médecin-conseil / équipe multidisciplinaire (évaluation du potentiel de travail si données/questionnaire non fournis) :**
     - **1re absence sans justification valable :** envoi recommandé fixant une nouvelle date (dans un délai d'**1 mois**) + avertissement de suppression.
     - **2e absence sans justification valable :** envoi recommandé + **SUPPRESSION TOTALE (100 %) des indemnités** à compter de la date fixée ; si le patient prend contact pour fixer une nouvelle date, reprise du versement à partir du **lendemain** de la prise de contact.
     - **3e absence sans justification valable :** envoi recommandé + **SUPPRESSION TOTALE (100 %)** à compter de la date fixée **jusqu'à la veille du jour où ce contact physique a effectivement lieu**.
  2. **Premier moment de contact avec le Coordinateur Retour au Travail :**
     - **1re absence sans justification valable :** envoi recommandé fixant une nouvelle date (dans un délai d'**1 mois**) + avertissement de réduction de 10 %.
     - **2e absence sans justification valable :** envoi recommandé + **RÉDUCTION DE 10 %** du montant journalier (ex-2,5 % quadruplé) à compter de la date fixée ; reprise du montant normal à partir du **lendemain** de la prise de contact pour fixer une nouvelle date.
     - **3e absence sans justification valable :** envoi recommandé + **RÉDUCTION DE 10 %** à compter de la date fixée **jusqu'à la veille du jour où ce premier contact a effectivement lieu**.
  3. **Contact physique chez le conseiller en prévention-médecin du travail (évaluation de réintégration employeur) :**
     - **1re absence :** recommandé avec nouvelle date + avertissement de suppression.
     - **2e absence :** nouveau recommandé + notification au médecin-conseil + recommandé de la mutualité : **SUPPRESSION TOTALE (100 %)** à compter de la date fixée (sauf justification valable) ; si le patient contacte le médecin-conseil, reprise à partir du **lendemain**.
     - **3e absence :** notification à l'employeur (**fin du trajet de réintégration « codex »**) et au médecin-conseil + recommandé de la mutualité : **SUPPRESSION TOTALE (100 %)** jusqu'à la **veille du jour où un contact effectif a lieu** (contact physique médecin du travail pour réintégration ou force majeure médicale, OU 1er contact Coordinateur ReAT).
- **Justifications et garanties légales :**
  - L'absence peut être justifiée par des éléments **de nature médicale ET non médicale** (art. 100, § 1er/4, al. 4).
  - Les sanctions ne s'appliquent pas durant les périodes de **protection de la maternité** (art. 114 et 114bis).
  - Toute décision est notifiée par **envoi recommandé** contenant les mentions de la Charte de l'assuré social (art. 14 : motivation et voies de recours).
- **Alerte contradiction officielle :** la page web grand public INAMI « Route A » affiche encore l'ancien taux de « 2,5 % » au 30/11/2026 alors que la loi du 19/12/2025, l'AR du 23/01/2026 et le webinaire INAMI du 19/05/2026 appliquent **10 %** et **100 % de suppression** depuis le 01/03/2026 (voir Zone grise `G-01`).
- **Base légale :** Loi coordonnée du 14 juillet 1994, art. 100, § 1er/4 (Loi 19/12/2025, art. 2 et 7) ; AR du 3 juillet 1996, art. 215octiesdecies (AR 23/01/2026, art. 7 et 12).
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [eJustice (Justel) — Loi du 19 décembre 2025 (NUMAC 2025009870)](https://www.ejustice.just.fgov.be/eli/loi/2025/12/19/2025009870/justel)
  - [eJustice (Justel) — AR du 23 janvier 2026 (NUMAC 2026200185)](https://www.ejustice.just.fgov.be/eli/arrete/2026/01/23/2026200185/justel)
  - [Moniteur belge — AR du 23 janvier 2026 (PDF, p. 13–16)](https://www.ejustice.just.fgov.be/mopdf/2026/02/02_1.pdf#Page13)
  - [INAMI — Webinaire REaT du 19-05-2026 (PDF, slides 15–19)](https://www.inami.fgov.be/SiteCollectionDocuments/20260519_presentation_webinaire_REaT.pdf)

---

### `R-09` — Obligations si fin de contrat de travail en cours d'incapacité (services régionaux Forem / Actiris / VDAB / ADG)
- **Statut :** `EN VIGUEUR` depuis le **1er juin 2026** (AR 06/04/2026, MB 15/04/2026) et complété au **1er septembre 2026** (AR 03/09/2026, `art. 215septiesdecies/1`).
- **Acteur(s) :** Salarié dont le contrat a pris fin en cours d'incapacité et disposant d'un potentiel de travail suffisant.
- **Règle applicable & délais légaux exacts :**
  - Après renvoi (par recommandé ou lettre avec accusé de réception) par le médecin-conseil/équipe multidisciplinaire ou après 1er contact Coordinateur ReAT :
    1. **Inscription dans les 14 jours** suivant le renvoi auprès du service régional compétent (**Forem**, **Actiris**, **VDAB** ou **ADG**), avec transmission de la preuve d'inscription à la mutualité au plus tard le **7e jour** suivant l'expiration du délai de 14 jours.
    2. **Présence** à l'invitation du conseiller du service régional ou d'un partenaire.
  - **Cas du salarié encore sous contrat (Route C) :** prise de contact spontanée avec le service régional possible **à partir du 1er jour du 7e mois** d'incapacité (`art. 215septiesdecies/1`), avec suivi tous les 3 mois par le Coordinateur ReAT.
- **Sanctions encourues (AR 06/04/2026, art. 215octiesdecies §§ 2/2 et 2/3 ; Loi 22/02/2026, art. 3, 6°) :**
  - **Défaut d'inscription sous 14 jours :** le délai de 14 jours est communiqué dans un premier envoi recommandé (avec +7 jours pour transmettre la preuve d'inscription, présomption réfragable) ; en cas de non-respect sans justification valable, un **2e envoi recommandé** est adressé avant d'appliquer une **RÉDUCTION DE 10 %** à compter du 1er jour suivant l'expiration du délai jusqu'à la veille de l'inscription effective. *(Note : la suppression à 100 % pour non-inscription régionale a été abrogée par la Loi du 22/02/2026, art. 3, 6° ; seules les réductions de 10 % s'appliquent, sous réserve des justifications médicales et non médicales prévues à l'art. 100, § 1er/4, al. 4, et de la protection de la maternité aux art. 114 et 114bis.)*
  - **Absence au contact avec le conseiller régional :** 1re absence → recommandé + nouvelle date + avertissement ; 2e absence → recommandé + **RÉDUCTION DE 10 %** (reprise dès le lendemain de la prise de contact avec la mutualité) ; 3e absence → **RÉDUCTION DE 10 %** jusqu'à la veille du contact effectif (justifications médicales et non médicales admises, art. 100, § 1er/4, al. 4 ; protection de la maternité, art. 114/114bis).
- **Base légale :** Loi coordonnée du 14 juillet 1994, art. 100, § 1er/4, al. 2 et 3 ; AR du 3 juillet 1996, art. 215octiesdecies et 215septiesdecies/1.
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [eJustice (Justel) — AR du 6 avril 2026 (NUMAC 2026201087)](https://www.ejustice.just.fgov.be/eli/arrete/2026/04/06/2026201087/justel)
  - [Moniteur belge — AR du 6 avril 2026 (PDF, p. 47–48)](https://www.ejustice.just.fgov.be/mopdf/2026/04/15_1.pdf#Page47)
  - [eJustice (Justel) — AR du 3 septembre 2026 (NUMAC 2026202263)](https://www.ejustice.just.fgov.be/eli/arrete/2026/09/03/2026202263/justel)
  - [INAMI — Webinaire REaT du 19-05-2026 (PDF, slides 20–22)](https://www.inami.fgov.be/SiteCollectionDocuments/20260519_presentation_webinaire_REaT.pdf)

---

### `R-10` — Convocations au contrôle médical INAMI / Conseil Médical de l'Invalidité (CMI)
- **Statut :** `EN VIGUEUR`
- **Acteur(s) :** Patient salarié et Secrétariat médical du CMI (INAMI).
- **Règle applicable & délais légaux exacts :**
  - Le contrôle médical INAMI (dans un centre d'examen régional) intervient **à partir du 7e mois** d'incapacité primaire (maintien de la reconnaissance) et durant toute la **période d'invalidité** (1re demande ou prolongation).
  - **Présence obligatoire** avec carte d'identité et tous rapports/documents médicaux utiles. Possibilité d'être accompagné d'un médecin ou d'une personne de confiance (avec accord exprès, sans entraver le contrôle).
  - **En cas d'empêchement :** contacter au plus vite le **Secrétariat médical du CMI** (numéro sur la convocation) et transmettre l'attestation justificative. Si le CMI refuse le motif, le patient doit tout de même se présenter.
- **Sanction encourue :**
  - En cas d'absence injustifiée : **SUSPENSION IMMÉDIATE des indemnités**, communiquée par **lettre recommandée** du CMI.
  - **Délai couperet de 60 jours calendrier :** si le patient ne contacte pas le Secrétariat médical du CMI dans les **60 jours calendrier** suivant la date du contrôle manqué pour fixer un nouveau rendez-vous, le CMI **met fin définitivement à la reconnaissance d'invalidité**.
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Le contrôle médical de votre incapacité de travail](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/le-controle-medical)

---

### `R-11` — Passage en invalidité (> 1 an), indemnisation et réévaluations CMI
- **Statut :** `EN VIGUEUR` (régime actuel avant publication MB / entrée en vigueur du certificat annuel ReAT II `R-FUT-01`).
- **Acteur(s) :** Patient salarié, médecin-conseil / équipe multidisciplinaire, Conseil médical de l'invalidité (CMI).
- **Règle applicable :**
  - Durant la 1re année (**incapacité primaire**), l'indemnité est égale à **60 %** du salaire journalier brut plafonné (avec montant minimal dès le 3e mois, puis tenant compte de la situation familiale dès le 4e mois).
  - Après 1 an (**période d'invalidité**), le taux d'indemnisation dépend de la situation familiale : **65 %** (avec charge de famille), **55 %** (isolé) ou **40 %** (cohabitant).
  - La décision de reconnaissance et de prolongation d'invalidité est prise par le **CMI (INAMI)** sur proposition du médecin-conseil / équipe multidisciplinaire (préparée lors du contact du **11e mois**, `art. 215decies/4`).
  - **Réévaluation périodique (`art. 215decies/5`) :** un contact physique obligatoire a lieu au cours de l'**avant-dernier mois** précédant l'expiration de chaque période d'invalidité constatée par le CMI.
  - **Gel du coefficient de revalorisation (Loi du 22 février 2026, art. 7) :** le coefficient de revalorisation des indemnités d'invalidité est gelé pour la période **2026–2029** (mesure distincte de l'indexation automatique liée à l'indice pivot).
- **Sanction encourue :** Suspension ou fin d'invalidité en cas d'absence injustifiée aux convocations (`R-08`, `R-10`).
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Calcul de votre indemnité d'incapacité de travail](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/calculer-votre-indemnite)
  - [INAMI — Déclarer son incapacité de travail](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/declarer-son-incapacite-de-travail)
  - [eJustice (Justel) — AR du 3 juillet 1996 consolidé (art. 215decies/4 et /5)](https://www.ejustice.just.fgov.be/eli/arrete/1996/07/03/1996022344/justel)

---

### `R-12` — Interactions avec l'employeur et la médecine du travail (Réintégration 3.0)
- **Statut :** `EN VIGUEUR` depuis le **1er janvier 2026** (Loi 19/12/2025, Titre 3 ; AR 17/12/2025 modifiant le Code du bien-être au travail).
- **Acteur(s) :** Employeur, conseiller en prévention-médecin du travail, médecin traitant, médecin-conseil et patient salarié.
- **Règles clés impactant le salarié en IT > 14 jours :**
  - **Maintien du contact :** l'employeur doit prévoir dans le règlement de travail une procédure de maintien du contact (personne de contact et fréquence).
  - **1 mois d'IT :** le médecin du travail informe le travailleur des possibilités de réintégration et peut proposer une conversation.
  - **Visite de pré-reprise :** peut désormais aussi être demandée par l'employeur (frais de déplacement à charge de l'employeur).
  - **8 semaines d'IT :** l'employeur fait estimer le **potentiel de travail** par le médecin du travail (ou son personnel infirmier) ; un trajet de réintégration formel peut démarrer dès le début avec l'accord du travailleur, ou dès 8 semaines s'il existe un potentiel de travail.
  - **6 mois d'IT (employeurs ≥ 20 travailleurs) :** obligation pour l'employeur de demander le lancement d'un trajet de réintégration au plus tard à 6 mois si potentiel de travail (pour les IT débutant à partir du 01/01/2026 ; sinon sanction pénale sociale de niveau 2 pour l'employeur, art. 127/1 Code pénal social).
  - **Force majeure médicale (FMM) :** délai d'attente d'incapacité ininterrompue abaissé de **9 mois à 6 mois** dès le 01/01/2026 (Loi 19/12/2025, art. 35–36 ; AR 17/12/2025, art. 14).
  - **Neutralisation du salaire garanti en reprise partielle autorisée :** étendue à **toute la durée** de la reprise partielle autorisée (plus limitée à 20 semaines, Loi 19/12/2025, art. 40–42) — en cas de rechute, la mutualité indemnise directement.
  - **Plateforme TRIO :** échanges sécurisés entre médecin traitant, médecin du travail et médecin-conseil.
- **Sanction encourue (côté salarié) :** Les invitations du médecin du travail à l'évaluation de réintégration sont envoyées par **courrier recommandé** ; en cas de 2e ou 3e absence injustifiée, notification au médecin-conseil et **SUPPRESSION TOTALE (100 %) des indemnités INAMI** (`R-08`).
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [eJustice (Justel) — AR du 17 décembre 2025 (NUMAC 2025009822)](https://www.ejustice.just.fgov.be/eli/arrete/2025/12/17/2025009822/justel)
  - [eJustice (Justel) — Loi du 19 décembre 2025 (NUMAC 2025009870)](https://www.ejustice.just.fgov.be/eli/loi/2025/12/19/2025009870/justel)
  - [SPF Emploi — Réintégration 3.0 : modifications au Code du bien-être au travail](https://emploi.belgique.be/fr/actualites/reintegration-30-modifications-apportees-au-code-du-bien-etre-au-travail-en-matiere-de)

---

### `R-13` — Reprise d'un travail adapté (temps partiel médical autorisé)
- **Statut :** `EN VIGUEUR`
- **Acteur(s) :** Patient salarié et médecin-conseil (ou équipe multidisciplinaire pour le renouvellement).
- **Règle applicable & délais légaux exacts :**
  - **Déclaration et demande d'autorisation :** à transmettre à la mutualité **au plus tard le 1er jour ouvrable qui précède immédiatement la reprise** (ex. reprise lundi 12 → au plus tard vendredi 9).
  - Le salarié peut reprendre dès les formalités introduites avant la réponse écrite ; le médecin-conseil dispose de **30 jours ouvrables** à compter de la reprise pour délivrer son autorisation écrite.
  - **Conditions :** travail compatible avec la maladie + conservation d'une réduction de capacité d'au moins **50 %** sur le plan médical.
  - **Durée :** autorisation valable **2 ans maximum**, renouvelable par périodes de 2 ans max.
  - **Impact sur l'indemnité salarié (art. 230 AR 03/07/1996) :** aucune réduction jusqu'à **20 % (1/5 temps)** ; au-delà, réduction égale à la fraction d'occupation dépassant 20 % (ex. mi-temps à 50 % → réduction de 30 % de l'indemnité).
- **Sanction encourue (travail non autorisé) :** En cas de reprise sans autorisation préalable, examen médical sous **30 jours ouvrables** (`art. 245decies`) + application de l'art. 101 de la loi coordonnée (réduction / récupération des indemnités indûment perçues, voire fin de reconnaissance).
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Reprendre un travail adapté à votre état de santé](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/reprendre-un-travail-adapte)
  - [eJustice (Justel) — AR du 3 juillet 1996 consolidé (art. 230, 245decies–245undecies)](https://www.ejustice.just.fgov.be/eli/arrete/1996/07/03/1996022344/justel)

---

### `R-14` — Reprise spontanée du travail, fin de reconnaissance et recours
- **Statut :** `EN VIGUEUR`
- **Acteur(s) :** Patient salarié.
- **Délais légaux exacts :**
  - **Reprise spontanée du travail :** avertir par écrit la mutualité dans les **8 jours calendrier** suivant la fin de l'incapacité (formulaire de déclaration de reprise du travail).
  - **Contestation d'une décision de fin d'incapacité (ou de sanction) :** recours auprès du **Tribunal du travail** de l'arrondissement judiciaire dans les **3 mois** suivant la notification (requête datée et signée ou recommandé au greffe).
  - **Réflexe de protection sociale :** s'inscrire immédiatement comme **demandeur d'emploi** (Forem/Actiris/VDAB/ADG + syndicat ou CAPAC) pour percevoir des allocations de chômage provisoires et préserver ses droits durant la procédure.
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Reprise spontanée du travail ou du chômage](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/reprise-spontanee-du-travail-ou-du-chomage)
  - [INAMI — Vos démarches si votre incapacité de travail prend fin](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/demarches-si-votre-incapacite-de-travail-prend-fin)

---

### `R-15` — Vacances et séjour à l'étranger pendant l'incapacité ou l'invalidité
- **Statut :** `EN VIGUEUR`
- **Acteur(s) :** Patient salarié et médecin-conseil / Service des indemnités.
- **Règle applicable :**
  - **Séjour dans l'UE, l'EEE ou en Suisse :** aucune autorisation préalable du médecin-conseil n'est requise, mais le patient **doit avertir** le Service des indemnités de sa mutualité des dates de séjour afin d'éviter une convocation pendant son absence.
  - **Séjour hors UE / EEE / Suisse :** **autorisation préalable obligatoire** du médecin-conseil avant le départ.
- **Sanction / Risque :** Absence injustifiée à un contrôle convoqué pendant un séjour non signalé (`R-10`) ou perte des indemnités en cas de séjour hors EEE sans autorisation préalable.
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Le contrôle médical de votre incapacité de travail](https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/le-controle-medical)
  - [INAMI — En vacances dans l'EEE ou en Suisse](https://www.inami.fgov.be/fr/themes/soins-de-sante-cout-et-remboursement/international/vacances/vous-partez-en-vacances-dans-l-espace-economique-europeen-eee-ou-en-suisse)

---

### `R-16` — Fonds Retour au Travail (Fonds ReAT) et suppression de présomptions légales
- **Statut :** `EN VIGUEUR` (Fonds ReAT : 01/04/2024 et 01/04/2025 ; suppression présomptions : **01/01/2026**, Loi 19/12/2025, art. 8–10 ; AR 23/01/2026, art. 10–11).
- **Règle applicable :**
  - **Fonds ReAT :** voucher unique jusqu'à **1.800 €** auprès d'un prestataire agréé INAMI (accompagnement de carrière / coaching) pour les salariés licenciés pour force majeure médicale (depuis le 01/04/2024) ou en incapacité depuis **plus d'1 an** (depuis le 01/04/2025). *(Extension au 7e mois prévue dans ReAT II, voir `R-FUT-06`.)*
  - **Suppression de présomptions légales d'incapacité au 01/01/2026 :** en régime salarié, seules subsistent la présomption durant l'**hospitalisation** et le **congé prophylactique**. Les anciennes présomptions automatiques de 6 mois (trajet ReAT/codex, réadaptation CMI, voucher Fonds ReAT) sont **supprimées** pour les nouvelles démarches à partir du 01/01/2026 : le patient reste donc évaluable médicalement pendant ces parcours.
- **Sources officielles vérifiées (`2026-11-30`) :**
  - [INAMI — Fonds Retour Au Travail](https://www.inami.fgov.be/fr/themes/reinsertion-socio-professionnelle/fonds-retour-au-travail)
  - [INAMI — Webinaire REaT du 19-05-2026 (PDF, slides 13–14)](https://www.inami.fgov.be/SiteCollectionDocuments/20260519_presentation_webinaire_REaT.pdf)
  - [eJustice (Justel) — Loi du 19 décembre 2025 (NUMAC 2025009870)](https://www.ejustice.just.fgov.be/eli/loi/2025/12/19/2025009870/justel)

---

## 3. Réforme « ReAT II » / « TNW II » (4e vague) — Votée à la Chambre (19–20/11/2026), EN ATTENTE DE PUBLICATION MB & AR

> [!IMPORTANT]
> **Statut au 30 novembre 2026 : `VOTÉ CHAMBRE — EN ATTENTE MB / AR`**
> Le projet de loi « Retour au travail II » (4e vague) a été approuvé en séance plénière à la Chambre des représentants dans la nuit du **19 au 20 novembre 2026**, mais **n'est pas encore publié au *Moniteur belge* au 30/11/2026**, et plusieurs mesures dépendent d'**arrêtés royaux d'exécution** à paraître (entrées en vigueur échelonnées prévues fin 2026 / 2027).
> **Règle d'implémentation v1 :** Ne pas déclencher d'alertes de sanction comme droit exécutoire sur la base de ces dispositions avant publication au *Moniteur belge* et confirmation des dates d'entrée en vigueur.

- **`R-FUT-01` — Visite et certificat médical annuel obligatoire en invalidité (> 1 an) :** Les personnes en incapacité depuis plus d'un an devront consulter leur médecin traitant au moins **1 fois par an** et transmettre à leur mutualité un nouveau certificat d'incapacité (durée max **1 an**) sous peine de **suspension des indemnités**. Des exceptions seront fixées par arrêté royal pour les pathologies graves justifiant une reconnaissance jusqu'à l'âge de la pension.
- **`R-FUT-02` — Ancrage obligatoire du DMG pour prescrire un CIT :** En principe, les médecins généralistes ne pourront prescrire un certificat d'incapacité destiné au médecin-conseil que s'ils ont accès au **Dossier Médical Global (DMG)** du patient (exceptions prévues par AR : cabinet de groupe, service de garde, urgences, force majeure). Les médecins de base ne pourront plus établir de CIT.
- **`R-FUT-03` — Durée réduite à 3 semaines pour le 1er certificat généraliste :** Habilitation au Roi pour réduire la durée maximale en deçà de 3 mois ; le projet d'arrêté d'exécution fixe à **3 semaines** la durée maximale du premier certificat établi par le médecin généraliste à l'intention du médecin-conseil.
- **`R-FUT-04` — Informations médicales complémentaires à 6 semaines (pathologies ciblées) :** Le projet d'arrêté d'exécution prévoit que le généraliste devra intégrer des données médicales actualisées d'autres prestataires après **6 semaines** d'IT pour les **codes F** (troubles mentaux/comportement), **codes M** (système musculosquelettique) et **Z73.0** (burn-out), ou documenter la demande/motif d'absence.
- **`R-FUT-05` — Réévaluation de ~218.000 dossiers (d'ici 2029), *Fit Note* (2027) et amendes SECM :** Convocation progressive des dossiers existants d'incapacité de longue durée par les mutualités d'ici fin 2029 ; déploiement de la *Fit Note* envisagé pour 2027 ; amendes administratives SECM de **3.500 € par certificat frauduleux** (plafond **28.000 €**) en cas de fraude intentionnelle.
- **`R-FUT-06` — Incitants financiers ReAT II :** Accès élargi au **Fonds ReAT dès le 7e mois** d'incapacité primaire avec indexation du plafond (cible début 2027) ; hausse de la **prime de reprise du travail employeur** à **3.000 €** pour la reprise d'un travailleur en invalidité (effet prévu dès le 01/11/2026 pour les autorisations/reprises débutant au plus tôt à cette date).

**Sources fédérales de suivi (`2026-11-30`) :**
- `https://news.belgium.be/fr/politique-de-retour-au-travail-mise-en-oeuvre-de-la-quatrieme-vague-de-reformes` *(HTTP 403 anti-bot en accès automatisé — vérifié via indexation officielle `2026-11-30` ; à remplacer par le lien ELI `ejustice.just.fgov.be` dès publication au MB)*
- `https://vandenbroucke.belgium.be/fr/actualites/quatrieme-vague-de-reformes-retour-au-travail-le-conseil-des-ministres-approuve-le-reat` *(idem)*

---

## 4. Zones grises, contradictions officielles et points à faire valider sur le terrain

### A. Contradictions et décalages officiels constatés le 30/11/2026
- **`G-01` — Contradiction « 2,5 % » vs « 10 % / suppression 100 % » sur `inami.fgov.be`**
  - *Constat :* Au 30/11/2026, la page grand public INAMI « Route A » affiche encore « réduit de 2,5 % » alors que la loi du 19/12/2025, l'AR du 23/01/2026 (e.v. 01/03/2026) et le webinaire INAMI du 19/05/2026 appliquent **10 %** (Coordinateur ReAT / services régionaux) et **100 % de suppression** (médecin-conseil / médecin du travail).
  - *À confirmer par :* **Assistant social de mutuelle** (les organismes assureurs appliquent-ils tous strictement 10 % et 100 % depuis mars/juin 2026 ?).
- **`G-02` — Publication MB et arrêtés d'exécution manquants pour ReAT II**
  - *Constat :* Dates exactes d'entrée en vigueur non encore publiées au MB (fin 2026 vs 2027), liste des pathologies graves dispensées du certificat annuel d'invalidité non arrêtée, texte définitif des AR (3 semaines, 6 semaines codes F/M/Z73.0, exceptions DMG) en attente.
  - *À confirmer par :* **Veille Moniteur belge** avant toute activation de `R-FUT-*` dans le moteur d'échéances.
- **`G-03` — Texte juridique consolidé exact de l'obligation Mult-eMediatt & du plafond 3 mois**
  - *Constat :* Le PDF INAMI `mult_eMediatt_regime_salarie_independants.pdf` lié sur le portail Mult-eMediatt reproduit encore l'ancienne rédaction (« avec le consentement du titulaire ») du Règlement du 16/04/1997.
  - *À confirmer par :* **Veille juridique / assistant social de mutuelle** (référence MB exacte de l'acte modifiant le Règlement du 16/04/1997).

### B. Points à faire confirmer par un médecin généraliste
- **`G-04` — Certificats émis par un médecin spécialiste ou un hôpital (hors généraliste) :** L'obligation Mult-eMediatt du 01/01/2026 vise expressément les généralistes, tandis que le plafond de 3 mois vise aussi les spécialistes/dentistes/sages-femmes. En pratique, un salarié recevant un certificat papier > 14 jours d'un spécialiste doit-il toujours l'envoyer lui-même à la mutualité ?
- **`G-05` — Articulation entre le plafond de 3 mois (`R-04`) et une invalidité déjà reconnue par le CMI :** Une fois le patient reconnu en invalidité par le CMI pour une période donnée (ex. 1 an), doit-il encore obtenir des certificats tous les 3 mois auprès de son généraliste, ou uniquement lors de la réévaluation CMI (puis annuellement sous ReAT II) ? *(Critique pour éviter de générer de faux rappels trimestriels en invalidité.)*
- **`G-06` — Preuve d'envoi Mult-eMediatt & gestion des pannes :** Comment le patient vérifie-t-il concrètement la bonne réception par la mutualité (délai eBox Citoyen, application mutuelle) et quelle preuve conserver en cas d'échec technique ?
- **`G-07` — Certificat employeur vs certificat mutualité :** Quelles confusions fréquentes chez les patients (ex. durée > 3 mois possible pour l'employeur mais bloquée pour la mutuelle ; croyance erronée que Mult-eMediatt prévient l'employeur) ?

### C. Points à faire confirmer par un assistant social de mutuelle
- **`G-08` — Feuille de renseignements indemnités :** Sans ce document (données bancaires, situation familiale, employeur), aucun paiement n'est effectué en début d'IT, mais les délais pratiques varient selon les mutualités (MC, Solidaris, Partenamut, Mutualité Neutre, Libérale, CAAMI). Quel délai standard afficher dans l'outil ?
- **`G-09` — Critères pratiques de « justification valable » (médicale et non médicale) et de levée de sanction 10 % :** Quels motifs non médicaux sont concrètement acceptés par les mutualités pour excuser une absence à un contact ReAT, et comment s'applique la règle des « cas dignes d'intérêt » (≥ 25 € + force majeure / faible revenu) ?
- **`G-10` — Articulation S+8 (médecin du travail) et S+10 (questionnaire médecin-conseil) :** Comment éviter en pratique que le salarié confonde les deux démarches et les deux médecins, notamment concernant la dispense du questionnaire mutualité lorsqu'un trajet employeur est déjà en cours ?
- **`G-11` — Rechute courte dans les 8 semaines (nouvelle règle 2026) :** En cas de rechute ≤ 14 jours dans les 8 semaines suivant un arrêt ayant épuisé le salaire garanti, le délai de déclaration mutuelle de 7 jours s'applique-t-il strictement dès le 1er jour de rechute et le généraliste doit-il utiliser Mult-eMediatt (car c'est une rechute) ?

---

## 5. Registre bilingue FR / NL des sources officielles vérifiées (le `2026-11-30`)

| Thème / Acte | URL officielle FR (vérifiée `2026-11-30`) | URL officielle NL (vérifiée `2026-11-30`) |
| :--- | :--- | :--- |
| Déclarer incapacité (salariés / chômeurs) | https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/declarer-son-incapacite-de-travail | https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/aangifte-en-erkenning |
| Contrôle médical (CMI / 60 jours) | https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/le-controle-medical | https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/medische-controle |
| Calcul indemnité (primaire & invalidité) | https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/calculer-votre-indemnite | https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/de-arbeidsongeschiktheidsuitkering |
| Travail adapté (temps partiel autorisé) | https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/reprendre-un-travail-adapte | https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/aangepast-werk |
| Reprise spontanée (délai 8 jours) | https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/reprise-spontanee-du-travail-ou-du-chomage | https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/spontane-hervatting-van-het-werk-of-de-werkloosheid |
| Fin d'incapacité & recours Tribunal du travail (3 mois) | https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/demarches-si-votre-incapacite-de-travail-prend-fin | https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/einde-van-uw-arbeidsongeschiktheid |
| Trajet Retour au Travail — Route A (questionnaire 10 sem.) | https://www.inami.fgov.be/fr/themes/reinsertion-socio-professionnelle/reprendre-un-travail-pendant-une-incapacite-de-travail-a-l-initiative-du-medecin-conseil-de-votre-mutualite | https://www.riziv.fgov.be/nl/thema-s/socio-professionele-re-integratie/het-werk-hervatten-tijdens-een-arbeidsongeschiktheid-op-initiatief-van-de-adviserend-arts-van-uw-ziekenfonds |
| Coordinateur Retour au Travail | https://www.inami.fgov.be/fr/themes/reinsertion-socio-professionnelle/trajet-retour-au-travail-avec-le-soutien-d-un-coordinateur | https://www.riziv.fgov.be/nl/thema-s/socio-professionele-re-integratie/het-terug-naar-werktraject-met-de-steun-van-een-coordinator |
| Fonds Retour au Travail (Fonds ReAT / TNW-Fonds) | https://www.inami.fgov.be/fr/themes/reinsertion-socio-professionnelle/fonds-retour-au-travail | https://www.riziv.fgov.be/nl/thema-s/socio-professionele-re-integratie/het-terug-naar-werk-fonds |
| Mult-eMediatt (professionnels de santé) | https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/medecins/incapacite-de-travail-et-reinsertion-socio-professionnelle/mult-emediatt-transmettre-un-certificat-d-incapacite-de-travail-electronique | https://www.riziv.fgov.be/nl/professionals/individuele-zorgverleners/artsen/arbeidsongeschiktheid-en-socioprofessionele-re-integratie/mult-emediatt-arbeidsongeschiktheidsattesten-elektronisch-versturen |
| Mult-eMediatt (citoyens) | https://www.inami.fgov.be/fr/themes/incapacite-de-travail/incapacite-de-travail-votre-medecin-peut-transmettre-votre-certificat-electroniquement-via-mult-emediatt | https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/arbeidsongeschiktheid-uw-arts-kan-uw-attest-elektronisch-via-mult-emediatt-versturen |
| Communiqué 25-11-2025 (Mult-eMediatt & plafond 3 mois) | https://www.inami.fgov.be/fr/presse/alleger-la-charge-administrative-relative-a-la-prescription-de-l-incapacite-de-travail-et-renforcer-l-accompagnement-des-patients | https://www.riziv.fgov.be/nl/pers/arbeidsongeschiktheid-de-administratieve-last-verminderen-via-elektronisch-voorschrijven-van-attesten-en-de-ondersteuning-van-patienten-versterken |
| Règlement 16/04/1997 — extrait Mult-eMediatt (PDF) | https://www.inami.fgov.be/SiteCollectionDocuments/mult_eMediatt_regime_salarie_independants.pdf | https://www.riziv.fgov.be/SiteCollectionDocuments/mult_eMediatt_regeling_werknemers_zelfstandigen.pdf |
| Webinaire INAMI Retour au Travail (19-05-2026, PDF) | https://www.inami.fgov.be/SiteCollectionDocuments/20260519_presentation_webinaire_REaT.pdf | *(PDF FR ; pas de version NL distincte trouvée sur `riziv.fgov.be` le `2026-11-30`)* |
| Dossier Médical Global (DMG / GMD) | https://www.inami.fgov.be/fr/themes/soins-de-sante-cout-et-remboursement/facilites-financieres/dossier-medical-global | https://www.riziv.fgov.be/nl/thema-s/verzorging-kosten-en-terugbetaling/financiele-toegankelijkheid/dankzij-een-globaal-medisch-dossier-gmd-kan-u-goedkoper-naar-de-huisarts |
| Campagne DMG / GMD (30-10-2026) | https://www.inami.fgov.be/fr/actualites/le-dossier-medical-global-votre-indispensable-suivi-de-sante | https://www.riziv.fgov.be/nl/nieuws/het-globaal-medisch-dossier-een-goede-opvolging-voor-een-goede-gezondheid |
| Vacances EEE / Suisse | https://www.inami.fgov.be/fr/themes/soins-de-sante-cout-et-remboursement/international/vacances/vous-partez-en-vacances-dans-l-espace-economique-europeen-eee-ou-en-suisse | https://www.riziv.fgov.be/nl/thema-s/verzorging-kosten-en-terugbetaling/internationaal/vakantie/u-gaat-op-vakantie-in-de-europese-economische-ruimte-eer-of-zwitserland |
| SocialSecurity.be — Certificats limités à 3 mois (05-01-2026) | https://www.socialsecurity.be/citizen/fr/actualites/certificats-de-maladie-limites-a-3-mois | https://www.socialsecurity.be/citizen/nl/nieuws/ziekteattesten-vanaf-nu-beperkt-tot-3-maanden |
| SPF Emploi / FOD WASO — Réintégration 3.0 / RIT 3.0 | https://emploi.belgique.be/fr/actualites/reintegration-30-modifications-apportees-au-code-du-bien-etre-au-travail-en-matiere-de | https://werk.belgie.be/nl/news/rit-30-wijzigingen-aan-de-codex-welzijn-op-het-werk-inzake-re-integratie-en-preventie-van |
| Loi du 19 décembre 2025 (TNW I / ReAT I, Justel) | https://www.ejustice.just.fgov.be/eli/loi/2025/12/19/2025009870/justel | https://www.ejustice.just.fgov.be/eli/wet/2025/12/19/2025009870/justel |
| Loi du 22 février 2026 (potentiel de travail, sanctions, gel revalorisation, Justel) | https://www.ejustice.just.fgov.be/eli/loi/2026/02/22/2026001717/justel | https://www.ejustice.just.fgov.be/eli/wet/2026/02/22/2026001717/justel |
| Loi du 26 décembre 2022 (jours ouvrables sécurité sociale, Justel) | https://www.ejustice.just.fgov.be/eli/loi/2022/12/26/2022043203/justel | https://www.ejustice.just.fgov.be/eli/wet/2022/12/26/2022043203/justel |
| AR du 17 décembre 2025 (Réintégration 3.0, Justel) | https://www.ejustice.just.fgov.be/eli/arrete/2025/12/17/2025009822/justel | https://www.ejustice.just.fgov.be/eli/besluit/2025/12/17/2025009822/justel |
| AR du 3 juillet 1996 consolidé (Justel) | https://www.ejustice.just.fgov.be/eli/arrete/1996/07/03/1996022344/justel | https://www.ejustice.just.fgov.be/eli/besluit/1996/07/03/1996022344/justel |
| AR du 23 janvier 2026 (Justel + MB PDF `02_1.pdf#Page13`) | https://www.ejustice.just.fgov.be/eli/arrete/2026/01/23/2026200185/justel | https://www.ejustice.just.fgov.be/eli/besluit/2026/01/23/2026200185/justel |
| AR du 6 avril 2026 (Justel + MB PDF `15_1.pdf#Page47`) | https://www.ejustice.just.fgov.be/eli/arrete/2026/04/06/2026201087/justel | https://www.ejustice.just.fgov.be/eli/besluit/2026/04/06/2026201087/justel |
| AR du 3 septembre 2026 (Justel + MB PDF `08_1.pdf#Page23`) | https://www.ejustice.just.fgov.be/eli/arrete/2026/09/03/2026202263/justel | https://www.ejustice.just.fgov.be/eli/besluit/2026/09/03/2026202263/justel |
| Suivi ReAT II / 4e vague *(HTTP 403 anti-bot ; attente ELI MB)* | https://news.belgium.be/fr/politique-de-retour-au-travail-mise-en-oeuvre-de-la-quatrieme-vague-de-reformes | *(attente lien ELI Moniteur belge)* |
| Communiqué ReAT II *(HTTP 403 anti-bot ; attente ELI MB)* | https://vandenbroucke.belgium.be/fr/actualites/quatrieme-vague-de-reformes-retour-au-travail-le-conseil-des-ministres-approuve-le-reat | *(attente lien ELI Moniteur belge)* |

---

## 6. Liens officiels de redirection (sorties propres hors périmètre v1 & services régionaux)

### A. Sorties propres hors périmètre v1 (Étape 1 — Filtre de statut)
| Statut hors périmètre v1 | URL officielle FR (vérifiée `2026-11-30`) | URL officielle NL (vérifiée `2026-11-30`) |
| :--- | :--- | :--- |
| Travailleur indépendant / conjoint aidant | https://www.inami.fgov.be/fr/themes/incapacite-de-travail/independants/declarer-son-incapacite-de-travail | https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/zelfstandigen/aangifte-en-erkenning |
| Fonctionnaire statutaire (Medex) | https://www.health.belgium.be/fr/professionnels/medex/personnel-fonction-publique/absence-cause-maladie/faire-cas-dabsence-maladie | https://www.health.belgium.be/nl/professionals/medex/overheidspersoneel/afwezigheid-wegens-ziekte/wat-doe-je-je-afwezig-bent-ziekte |
| Accident du travail / maladie professionnelle (Fedris) | https://www.fedris.be/fr | https://www.fedris.be/nl |
| Demandeur d'emploi déjà au chômage complet au J1 | https://www.inami.fgov.be/fr/themes/incapacite-de-travail/salaries-et-chomeurs/declarer-son-incapacite-de-travail | https://www.riziv.fgov.be/nl/thema-s/arbeidsongeschiktheid/werknemers-en-werklozen/aangifte-en-erkenning |

### B. Services régionaux de l'emploi (`R-09` & `R-14`)
| Région / Communauté | Organisme | URL officielle (vérifiée `2026-11-30`) |
| :--- | :--- | :--- |
| Wallonie | Le Forem | https://www.leforem.be/ *(HTTP 200)* |
| Bruxelles-Capitale (FR) | Actiris | https://www.actiris.brussels/fr/citoyens/ *(HTTP 200)* |
| Bruxelles-Capitale (NL) | Actiris | https://www.actiris.brussels/nl/burgers/ *(HTTP 200)* |
| Flandre | VDAB | https://www.vdab.be/ *(HTTP 200)* |
| Communauté germanophone | ADG (*Arbeitsamt der Deutschsprachigen Gemeinschaft*) | https://adg.be/ *(HTTP 403 anti-bot sur requête scriptée ; site officiel à vérifier en navigateur standard)* |
