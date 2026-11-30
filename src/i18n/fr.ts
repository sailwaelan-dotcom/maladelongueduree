import {
  RULES_HARD_EXPIRE_AT,
  RULES_SOFT_REVIEW_BY,
  RULES_VERIFIED_AT,
  RULES_VERIFIED_DISPLAY,
  TOTAL_OFFICIAL_SOURCES,
} from '../rules/registry';
import type { Translations } from './types';

export const fr: Translations = {
  meta: {
    siteName: 'maladelongueduree.be',
    tagline:
      'Suivi citoyen des délais et obligations administratives (salariés du secteur privé en Belgique)',
    verifiedLabel: `Règles vérifiées le ${RULES_VERIFIED_DISPLAY}`,
    disclaimer:
      'Outil citoyen à caractère purement informatif. Il ne remplace pas l’avis de votre médecin traitant, de votre mutualité (médecin-conseil ou assistant social) ni un conseil juridique.',
    preValidationBanner:
      'Version en cours de validation terrain (médecin généraliste et assistant social de mutuelle) — vérifiez toujours vos courriers officiels.',
    softExpiryBanner: `Attention : la dernière vérification réglementaire date du ${RULES_VERIFIED_DISPLAY} (révision prévue avant le ${RULES_SOFT_REVIEW_BY}). Vérifiez si de nouveaux arrêtés royaux sont parus au Moniteur belge.`,
    hardExpiryBanner: `Base réglementaire expirée (vérifiée le ${RULES_VERIFIED_DISPLAY}, date limite de validité dépassée le ${RULES_HARD_EXPIRE_AT}). Pour votre sécurité juridique, les exports PDF, .ics et l’impression sont verrouillés jusqu’à la mise à jour des règles.`,
  },
  labels: {
    statuses: {
      private_employee: 'Salarié du secteur privé (ouvrier ou employé)',
      self_employed: 'Travailleur indépendant ou conjoint aidant',
      civil_servant_medex: 'Agent statutaire du secteur public (Medex)',
      unemployed_from_start: 'Demandeur d’emploi déjà au chômage complet au 1er jour',
      work_accident_occupational_disease: 'Accident du travail ou maladie professionnelle',
    },
    workerCategories: {
      blue_collar: 'Ouvrier (délai initial 14 jours civils)',
      white_collar: 'Employé (délai initial 28 jours civils)',
    },
    stages: {
      primary_year_1: '1re année (incapacité primaire > 14 jours)',
      invalidity_over_1y: 'Plus d’1 an (invalidité)',
    },
    contractStatuses: {
      active: 'Contrat de travail toujours en cours',
      ended: 'Contrat de travail terminé pendant l’incapacité',
    },
    companySizes: {
      under_20: 'Moins de 20 travailleurs',
      '20_or_more': '20 travailleurs ou plus',
      unknown: 'Taille d’entreprise inconnue',
    },
    regions: {
      wallonia: 'Wallonie (Le Forem)',
      brussels: 'Bruxelles-Capitale (Actiris)',
      flanders: 'Flandre (VDAB)',
      german_community: 'Communauté germanophone (ADG)',
    },
    urgencies: {
      critical: 'Critique',
      important: 'Important',
      info: 'Information',
    },
    pastBadge: 'Échéance passée — à vérifier',
    upcomingBadge: 'À venir',
    onEventBadge: 'Selon situation / événement',
  },
  outOfScope: {
    self_employed: {
      reason:
        'La v1 couvre uniquement les salariés du secteur privé. Les travailleurs indépendants relèvent d’un régime distinct (délai de déclaration de 7 jours civils, AR du 20/07/1971).',
    },
    civil_servant_medex: {
      reason:
        'La v1 couvre uniquement les salariés du secteur privé. Les agents statutaires des administrations publiques relèvent de Medex (envoi Mult-eMediatt dès le 1er jour).',
    },
    work_accident_occupational_disease: {
      reason:
        'La v1 ne couvre pas les accidents du travail ni les maladies professionnelles, qui relèvent de Fedris et de l’assureur accidents du travail.',
    },
    unemployed_from_start: {
      reason:
        'La v1 cible les salariés sous contrat au début de l’incapacité. Si vous étiez déjà au chômage complet au 1er jour, le délai initial de déclaration est de 7 jours civils.',
    },
  },
  milestones: {
    'M-R01-DECL': {
      title: 'Déclarer l’incapacité à la mutualité (eCIT / Mult-eMediatt)',
      discreetTitle: 'Échéance administrative personnelle — démarche n° 1',
      summary:
        'Votre incapacité > 14 jours doit être déclarée au médecin-conseil de la mutualité dans le délai légal (14 jours civils pour un ouvrier, 28 jours civils pour un employé, 1er jour inclus ; report au 1er jour ouvrable suivant au sens de la loi du 26/12/2022 si la date tombe un week-end ou un jour férié). Exception légale : en cas d’hospitalisation, il n’y a pas d’obligation de déclarer pendant le séjour, mais la déclaration doit suivre immédiatement la sortie. Depuis le 01/01/2026, votre médecin généraliste envoie obligatoirement le certificat par voie électronique via Mult-eMediatt.',
      sanctionSummary:
        'Réduction de 10 % par jour d’indemnité jusqu’au jour de déclaration inclus (dimanches non compris). Levée possible si la perte totale est >= 25 EUR ET en cas de force majeure ou de ménage à faible revenu (« cas dignes d’intérêt »).',
      legalBasis:
        'Loi coord. 14/07/1994, art. 86 & 100 ; Règlement 16/04/1997, art. 2 & 19 (report jour ouvrable) ; Loi 26/12/2022 (jours ouvrables sécurité sociale)',
      actionChecklist: [
        'Vérifier l’accusé de réception Mult-eMediatt (eBox Citoyen ou papier).',
        'En cas d’hospitalisation, déclarer immédiatement dès la sortie de l’hôpital.',
        'En cas de panne technique ou de certificat d’un spécialiste, envoyer ou déposer le certificat papier dans les délais.',
        'Remettre le certificat papier distinct à l’employeur (Mult-eMediatt ne l’envoie pas à l’employeur privé).',
      ],
      greyZoneNote:
        'Zone grise G-04 : l’obligation Mult-eMediatt au 01/01/2026 vise les généralistes ; si un spécialiste vous remet un certificat papier, transmettez-le vous-même.',
    },
    'M-G08-INFO-SHEET': {
      title: 'Renvoyer la feuille de renseignements indemnités à la mutualité',
      discreetTitle: 'Échéance administrative personnelle — dossier à compléter',
      summary:
        'Dès réception du courrier ou message de votre mutualité, complétez et renvoyez la feuille de renseignements (coordonnées bancaires, situation familiale, employeur). Sans ce document, aucun paiement d’indemnité ne peut démarrer.',
      sanctionSummary:
        'Blocage / retard complet du versement des indemnités tant que le dossier administratif est incomplet.',
      legalBasis: 'Procédure administrative des organismes assureurs (Loi coord. 14/07/1994)',
      actionChecklist: [
        'Compléter le formulaire papier ou via l’espace en ligne de la mutualité dès réception.',
        'Conserver une copie ou capture de l’envoi.',
      ],
      greyZoneNote:
        'Zone grise G-08 : le délai pratique de renvoi varie selon la mutualité ; réagissez dès réception du courrier.',
    },
    'M-R04-CERT-CAP': {
      title: 'Plafond légal : 3 mois maximum par certificat mutuelle',
      discreetTitle: 'Suivi périodique à planifier — renouvellement',
      summary:
        'Depuis le 01/01/2026, tout certificat d’incapacité destiné à la mutualité est limité à 3 mois maximum, quelle que soit la gravité de la pathologie. Prolongeable par tranches de 3 mois maximum.',
      sanctionSummary:
        'Blocage technique à l’envoi électronique si > 3 mois. En cas d’oubli de prolongation avant échéance : risque de déclaration tardive (-10 %/jour).',
      legalBasis: 'Mesure INAMI entrée en vigueur le 01/01/2026 (communiqué du 25/11/2025)',
      actionChecklist: [
        'Prendre rendez-vous chez le médecin avant la date de fin inscrite sur votre certificat.',
        'Vérifier que la durée mentionnée pour la mutualité ne dépasse pas 3 mois.',
      ],
    },
    'M-R04-CERT-RENEW': {
      title: 'Échéance du certificat médical en cours (renouvellement)',
      discreetTitle: 'Rendez-vous de suivi à planifier avant échéance',
      summary:
        'Votre certificat actuel arrive à échéance à cette date. Pour éviter toute rupture d’indemnisation, consultez votre médecin traitant avant cette date s’il faut prolonger (max 3 mois par tranche via Mult-eMediatt).',
      sanctionSummary:
        'En cas de prolongation déclarée tardivement (> 7 jours civils) : réduction de 10 %/jour sur la période de retard.',
      legalBasis: 'Mesure INAMI 01/01/2026 (3 mois max) ; Règlement 16/04/1997, art. 2',
      actionChecklist: [
        'Anticiper le rendez-vous 7 à 14 jours avant la fin du certificat.',
        'Vérifier l’envoi électronique Mult-eMediatt (ou transmettre le certificat papier si spécialiste/panne).',
        'Fournir le nouveau certificat papier à l’employeur si le contrat est toujours en cours.',
      ],
    },
    'M-R02-RELAPSE': {
      title: 'Rechute : nouveau délai salaire garanti de 8 semaines',
      discreetTitle: 'Information importante en cas de reprise puis nouvel arrêt',
      summary:
        'Depuis le 01/01/2026, en cas de reprise du travail suivie d’une rechute pour la même affection dans les 8 semaines (au lieu de 14 jours avant), l’employeur ne paie plus un nouveau salaire garanti. L’INAMI recommande de déclarer la rechute à la mutualité dans les 7 jours civils, même pour un arrêt court.',
      sanctionSummary:
        'Absence d’indemnisation ou réduction de 10 %/jour en cas de déclaration tardive à la mutualité.',
      legalBasis: 'Loi 03/07/1978, art. 52 §2 & 73 §1 modifiés par Loi 19/12/2025, art. 37–39',
      actionChecklist: [
        'En cas de rechute dans les 8 semaines suivant une reprise, demander au médecin d’envoyer une déclaration à la mutualité dans les 7 jours.',
      ],
      greyZoneNote:
        'Zone grise G-11 : vérifier avec la mutualité si un généraliste doit utiliser Mult-eMediatt pour toute rechute <= 14 jours.',
    },
    'M-R12-W8-POTENTIAL': {
      title: 'Semaine 8 : estimation du potentiel de travail (médecine du travail)',
      discreetTitle: 'Étape administrative — point de contact externe',
      summary:
        'À partir de 8 semaines d’incapacité, l’employeur doit faire estimer votre « potentiel de travail » par le conseiller en prévention-médecin du travail (ou son personnel infirmier).',
      sanctionSummary:
        'Les invitations du médecin du travail pour une évaluation de réintégration sont envoyées par recommandé : 2e/3e absence injustifiée = suppression totale (100 %) des indemnités INAMI.',
      legalBasis: 'AR 17/12/2025 (Réintégration 3.0) ; Loi 19/12/2025, art. 2',
      actionChecklist: [
        'Surveiller les courriers recommandés provenant du service externe de prévention.',
        'En cas d’impossibilité de vous déplacer, prévenir immédiatement avec justificatif médical ou non médical.',
      ],
    },
    'M-R06-W10-QUEST': {
      title: 'Semaine 10 : renvoyer le questionnaire « Retour au Travail »',
      discreetTitle: 'Courrier à compléter et renvoyer sous 2 semaines',
      summary:
        'À titre indicatif autour de la 10e semaine (fenêtre S+10 à S+12), le médecin-conseil vous envoie un questionnaire (sauf dispense : pathologie grave, trajet réintégration employeur ou Route B déjà en cours, travail autorisé, ou proche de la pension). Le délai légal de 2 semaines court à partir de la réception effective du courrier.',
      sanctionSummary:
        'À défaut de retour sous 2 semaines après réception, le Coordinateur ReAT vous contacte puis le médecin-conseil peut vous convoquer à un contact physique obligatoire (absence injustifiée répétée = suppression à 100 %).',
      legalBasis: 'AR 03/07/1996, art. 215decies (modifié par AR 03/09/2026)',
      actionChecklist: [
        'Compléter et renvoyer le questionnaire dans les 2 semaines suivant la réception effective du courrier.',
        'Si vous avez des difficultés à le remplir, demander l’aide du Coordinateur ReAT ou d’un assistant social.',
      ],
    },
    'M-R07-M4-EVAL': {
      title: 'Fin du 4e mois : contact physique & 1re estimation du potentiel de travail',
      discreetTitle: 'Rendez-vous de suivi périodique à prévoir',
      summary:
        'Au plus tard le dernier jour du 4e mois, un contact physique a lieu avec le médecin-conseil ou l’équipe multidisciplinaire (sauf dispense médicale ou hospitalisation) pour évaluer l’incapacité et classer le potentiel de travail en 4 catégories (1 à 4).',
      sanctionSummary:
        'En cas de convocation à ce contact physique : 1re absence injustifiée = avertissement recommandé ; 2e/3e absence injustifiée = suppression totale (100 %) des indemnités.',
      legalBasis: 'AR 03/07/1996, art. 215decies/1 & 215decies/2 ; art. 215octiesdecies',
      actionChecklist: [
        'Préparer les rapports médicaux récents avec votre médecin traitant.',
        'Honorer la convocation ou justifier toute absence au plus vite.',
      ],
    },
    'M-R08-M6-COORD': {
      title: 'Au plus tard au 6e mois : 1er contact Coordinateur Retour au Travail',
      discreetTitle: 'Entretien d’orientation à honorer',
      summary:
        'Si le médecin-conseil vous a orienté vers la catégorie 4 (reprise possible après adaptation/orientation), un premier moment de contact avec le Coordinateur ReAT de votre mutualité a lieu au plus tard durant le 6e mois.',
      sanctionSummary:
        '1re absence injustifiée = recommandé + nouvelle date sous 1 mois ; 2e/3e absence injustifiée = réduction de 10 % de l’indemnité journalière (depuis le 01/03/2026).',
      legalBasis: 'Loi 19/12/2025, art. 2 & 7 ; AR 23/01/2026, art. 7 & 12 ; AR 03/07/1996, art. 215undecies & 215octiesdecies',
      actionChecklist: [
        'Si vous êtes convoqué par le Coordinateur ReAT, vous présenter ou demander un report justifié par écrit avant le rendez-vous.',
      ],
      greyZoneNote:
        'Zone grise G-01 : le portail citoyen INAMI mentionne encore 2,5 %, mais la loi du 19/12/2025 et l’AR du 23/01/2026 appliquent 10 % depuis le 01/03/2026.',
    },
    'M-R12-M6-REINT': {
      title: 'Au plus tard à 6 mois : trajet de réintégration formel employeur',
      discreetTitle: 'Échéance de suivi employeur — à surveiller',
      summary:
        'Si votre employeur occupe 20 travailleurs ou plus et que le médecin du travail a identifié un potentiel de travail, l’employeur doit demander un trajet de réintégration formel au plus tard 6 mois après le début de l’incapacité (pour les arrêts débutant à partir du 01/01/2026).',
      sanctionSummary:
        'Si le médecin du travail vous convoque par recommandé : 2e/3e absence injustifiée = suppression totale (100 %) des indemnités INAMI.',
      legalBasis: 'Loi 19/12/2025, art. 44 (Code pénal social, art. 127/1) ; AR 17/12/2025',
      actionChecklist: [
        'Répondre aux recommandés du médecin du travail.',
        'Vous faire accompagner par un délégué syndical ou un assistant social si un trajet est lancé.',
      ],
    },
    'M-R12-M6-FMM': {
      title: 'Dès 6 mois ininterrompus : seuil légal « force majeure médicale »',
      discreetTitle: 'Jalon contractuel à connaître (6 mois)',
      summary:
        'Depuis le 01/01/2026, le délai d’attente d’incapacité ininterrompue pour entamer une procédure spécifique de force majeure médicale (rupture du contrat pour inaptitude définitive) est réduit de 9 mois à 6 mois.',
      sanctionSummary:
        'Fin possible du contrat de travail sans préavis ni indemnité de rupture si inaptitude définitive constatée ; ouverture des droits au Fonds ReAT (voucher 1.800 EUR) et obligation d’inscription régionale si potentiel de travail.',
      legalBasis: 'Loi 03/07/1978, art. 34 modifié par Loi 19/12/2025, art. 35–36 ; AR 17/12/2025, art. 14',
      actionChecklist: [
        'Ne jamais signer de document de fin de contrat sans avis syndical ou juridique.',
        'En cas de rupture pour force majeure médicale, vérifier votre droit au voucher Fonds ReAT (1.800 EUR).',
      ],
    },
    'M-R07-M7-EVAL': {
      title: '7e mois : réévaluation incapacité & compétence du CMI',
      discreetTitle: 'Étape de suivi périodique (7e mois)',
      summary:
        'Un contact physique a lieu au 7e mois pour réévaluer l’incapacité et le potentiel de travail (sauf dispense : trajet ReAT en cours, travail autorisé, pathologie grave). À partir du 7e mois, le Conseil médical de l’invalidité (CMI) de l’INAMI est également compétent.',
      sanctionSummary:
        'Absence injustifiée aux convocations médicales : suspension des indemnités, et perte définitive après 60 jours calendrier sans contact avec le CMI.',
      legalBasis: 'AR 03/07/1996, art. 215decies/3 ; page INAMI contrôle médical',
      actionChecklist: [
        'Rassembler les comptes rendus de spécialistes récents.',
        'Si souhaité et sous contrat, une prise de contact spontanée avec le service régional de l’emploi (Route C) est possible dès le 1er jour du 7e mois.',
      ],
    },
    'M-R07-M11-INV-PREP': {
      title: '11e mois : évaluation préparatoire au passage en invalidité',
      discreetTitle: 'Étape de suivi périodique (11e mois)',
      summary:
        'Au cours du 11e mois, un contact physique avec le médecin-conseil ou l’équipe multidisciplinaire prépare la proposition de passage en invalidité transmise au Conseil médical de l’invalidité (CMI).',
      sanctionSummary:
        'Absence injustifiée : suspension / suppression des indemnités.',
      legalBasis: 'AR 03/07/1996, art. 215decies/4',
      actionChecklist: [
        'Faire le point avec votre médecin traitant sur l’évolution médicale avant l’entretien du 11e mois.',
        'Vérifier que votre situation familiale auprès de la mutualité est à jour (impact sur le taux en invalidité).',
      ],
    },
    'M-R11-M12-INV-START': {
      title: 'Fin du 12e mois : passage en régime d’invalidité (> 1 an)',
      discreetTitle: 'Changement de phase administrative (12 mois)',
      summary:
        'Après 1 an d’incapacité primaire (60 % du salaire plafonné), vous passez en invalidité sur décision du CMI (INAMI). Le taux d’indemnité dépend alors de votre situation familiale : 65 % (charge de famille), 55 % (isolé) ou 40 % (cohabitant).',
      sanctionSummary:
        'Des données familiales inexactes ou non déclarées peuvent entraîner une baisse de taux ou une récupération d’indemnités.',
      legalBasis: 'Loi coord. 14/07/1994, art. 93 ; AR 03/07/1996, art. 212–215',
      actionChecklist: [
        'Déclarer immédiatement tout changement de situation familiale ou de revenus du ménage à la mutualité.',
      ],
    },
    'M-G05-INV-CERT': {
      title: 'Certificats médicaux en invalidité : point à confirmer avec votre médecin',
      discreetTitle: 'Suivi médical périodique — point à vérifier',
      summary:
        'En invalidité déjà reconnue par le CMI pour une période déterminée, la durée maximale de 3 mois par certificat destinée à la mutualité est en vigueur depuis le 01/01/2026. Par prudence, aucun rappel trimestriel automatique n’est généré ici tant que l’articulation exacte avec les décisions CMI n’est pas validée.',
      sanctionSummary:
        'Vérifiez auprès de votre médecin traitant et de votre mutualité si des prolongations de 3 mois restent attendues pendant la période CMI en cours.',
      legalBasis: 'Mesure INAMI 01/01/2026 ; AR 03/07/1996, art. 215decies/5',
      actionChecklist: [
        'Demander à votre médecin généraliste ou à votre mutualité si un certificat intermédiaire est requis avant la prochaine échéance CMI.',
      ],
      greyZoneNote:
        'Zone grise G-05 : en attente de confirmation terrain par un médecin généraliste.',
    },
    'M-R11-CMI-RENEW': {
      title: 'Avant-dernier mois de la période CMI : contact physique de réévaluation',
      discreetTitle: 'Rendez-vous de suivi périodique (fenêtre)',
      summary:
        'Au cours de l’avant-dernier mois précédant la fin de votre période d’invalidité reconnue par le CMI, un contact physique obligatoire a lieu pour préparer une éventuelle prolongation.',
      sanctionSummary:
        'Absence injustifiée : suspension des indemnités et risque de fin d’invalidité après 60 jours sans contact.',
      legalBasis: 'AR 03/07/1996, art. 215decies/5',
      actionChecklist: [
        'Préparer un dossier médical actualisé avec votre généraliste et vos spécialistes avant cette fenêtre.',
      ],
    },
    'M-R11-CMI-END': {
      title: 'Fin de la période d’invalidité reconnue par le CMI',
      discreetTitle: 'Échéance administrative majeure',
      summary:
        'Date d’expiration de la reconnaissance actuelle par le Conseil médical de l’invalidité (CMI). Une décision de prolongation doit avoir été prise avant cette date.',
      sanctionSummary:
        'Arrêt du paiement des indemnités si la reconnaissance n’est pas prolongée.',
      legalBasis: 'AR 03/07/1996, art. 189–192 & 215decies/5',
      actionChecklist: [
        'Vérifier la réception de la nouvelle décision CMI avant cette date.',
        'En cas de décision de fin d’invalidité contestée, introduire un recours dans les 3 mois (voir R-14).',
      ],
    },
    'M-R11-CMI-GENERAL': {
      title: 'Réévaluation périodique d’invalidité (CMI / médecin-conseil)',
      discreetTitle: 'Suivi périodique à anticiper',
      summary:
        'Sans date de fin de période CMI saisie, retenez que le médecin-conseil ou l’équipe multidisciplinaire organise un contact physique au cours de l’avant-dernier mois avant la fin de chaque période CMI, et peut réévaluer votre potentiel de travail à tout moment (AR 03/09/2026).',
      sanctionSummary:
        'Absence injustifiée aux convocations : suspension des indemnités, puis fin définitive après 60 jours sans contact avec le CMI.',
      legalBasis: 'AR 03/07/1996, art. 215decies/5 & 215decies/6',
      actionChecklist: [
        'Consulter votre notification CMI pour noter la date exacte de fin de période reconnue.',
        'Maintenir votre dossier médical à jour et votre situation familiale déclarée.',
      ],
    },
    'M-R10-CMI-CONTROL': {
      title: 'Convocations obligatoires au contrôle médical (CMI / INAMI)',
      discreetTitle: 'Règle de présence aux rendez-vous officiels',
      summary:
        'Se présenter au contrôle médical INAMI dans un centre d’examen régional est obligatoire. Si vous ne pouvez pas vous déplacer, contactez au plus vite le Secrétariat médical du CMI (numéro sur la convocation) avec un justificatif.',
      sanctionSummary:
        'Absence injustifiée = suspension immédiate des indemnités par recommandé. Si vous ne contactez pas le Secrétariat médical du CMI dans les 60 jours calendrier suivant le contrôle manqué, le CMI met fin définitivement à votre invalidité.',
      legalBasis: 'Page officielle INAMI « Le contrôle médical »',
      actionChecklist: [
        'Apporter carte d’identité et tous rapports médicaux utiles.',
        'En cas d’absence imprévue, appeler le Secrétariat médical du CMI immédiatement et jamais au-delà de 60 jours calendrier.',
      ],
    },
    'M-R10-CONVOC': {
      title: 'Convocation médicale / Retour au travail planifiée',
      discreetTitle: 'Rendez-vous officiel impératif',
      summary:
        'Vous avez indiqué une convocation à cette date. Présentez-vous avec votre carte d’identité et vos rapports médicaux récents, ou prévenez/justifiez votre empêchement par écrit sans délai.',
      sanctionSummary:
        'Selon l’organisme convocateur : réduction de 10 % (Coordinateur ReAT / service régional), suppression à 100 % (médecin-conseil / médecin du travail après avertissement), ou suspension immédiate + perte définitive à 60 jours (CMI).',
      legalBasis: 'Loi 14/07/1994, art. 100 §1/4 ; AR 03/07/1996, art. 215octiesdecies ; INAMI CMI',
      actionChecklist: [
        'Vérifier sur la lettre quel acteur vous convoque (CMI, médecin-conseil, Coordinateur ReAT, médecin du travail ou service régional).',
        'En cas d’empêchement médical ou non médical, envoyer un justificatif écrit avant le rendez-vous.',
      ],
    },
    'M-R09-REGIONAL': {
      title: 'Contrat terminé : inscription obligatoire au service régional de l’emploi',
      discreetTitle: 'Démarche d’inscription obligatoire (délai 14 jours)',
      summary:
        'Lorsque votre contrat de travail a pris fin et que le médecin-conseil estime votre potentiel de travail suffisant, il vous notifie le renvoi par courrier recommandé. Vous devez vous inscrire auprès du service régional de l’emploi (Forem, Actiris, VDAB ou ADG) dans le délai d’au moins 14 jours calendrier communiqué dans ce recommandé, puis transmettre la preuve d’inscription à votre mutualité dans les +7 jours calendrier suivants (présomption réfragable de non-inscription en l’absence de preuve).',
      sanctionSummary:
        'À défaut d’inscription ou de preuve dans les délais : envoi d’un 2e courrier recommandé (nouveau délai). Si l’absence d’inscription ou de collaboration persiste sans motif valable (justifications médicales et non médicales admises ; protection spécifique maternité) : réduction de 10 % de l’indemnité journalière uniquement (pas de suppression à 100 % sur ce motif) jusqu’à l’inscription ou le contact effectif.',
      legalBasis:
        'Loi coord. 14/07/1994, art. 100 §1/4 (modifié par Loi 22/02/2026) ; AR 06/04/2026, §§ 2/2, 2/3 & 4 (MB 15/04/2026, e.v. 01/06/2026)',
      actionChecklist: [
        'S’inscrire auprès du service régional compétent dans le délai d’au moins 14 jours communiqué dans le 1er recommandé.',
        'Transmettre l’attestation d’inscription à votre mutualité dans les +7 jours calendrier suivants.',
        'En cas d’empêchement (motif médical, non médical ou congé de maternité), fournir un justificatif écrit sans délai.',
      ],
    },
    'M-R13-ADAPTED-DEADLINE': {
      title: 'Date limite demande de reprise adaptée (temps partiel médical)',
      discreetTitle: 'Échéance préalable impérative (avant reprise)',
      summary:
        'La déclaration et la demande d’autorisation au médecin-conseil doivent parvenir à votre mutualité au plus tard le 1er jour ouvrable précédant immédiatement la reprise de travail adapté (ici le jour ouvrable précédent calculé avec les jours fériés belges).',
      sanctionSummary:
        'Travailler sans autorisation préalable entraîne un examen médical sous 30 jours ouvrables et la récupération / réduction possible des indemnités (art. 101).',
      legalBasis: 'AR 03/07/1996, art. 230 & 245decies ; page INAMI travail adapté',
      actionChecklist: [
        'Envoyer ou déposer le formulaire de reprise adaptée contre accusé de réception au plus tard à cette date.',
        'Vérifier l’impact sur l’indemnité : aucune réduction jusqu’à 20 % (1/5 temps) ; au-delà, réduction égale au % dépassant 20 %.',
      ],
    },
    'M-R13-ADAPTED-INFO': {
      title: 'Reprendre un travail adapté : autorisation préalable obligatoire',
      discreetTitle: 'Règle préalable en cas de reprise partielle',
      summary:
        'Si vous envisagez une reprise progressive ou adaptée, introduisez la demande d’autorisation auprès du médecin-conseil au plus tard le 1er jour ouvrable qui précède la reprise. Neutralisation du salaire garanti étendue à toute la durée de la reprise partielle autorisée depuis le 01/01/2026.',
      sanctionSummary:
        'Reprise non autorisée = examen médical sous 30 jours ouvrables et récupération/réduction possible des indemnités (art. 101).',
      legalBasis: 'AR 03/07/1996, art. 230 & 245decies ; Loi 19/12/2025, art. 40–42',
      actionChecklist: [
        'Ne jamais reprendre même quelques heures sans avoir déposé le formulaire la veille ouvrable au plus tard.',
      ],
    },
    'M-R14-RETURN-APPEAL': {
      title: 'Reprise spontanée (8 jours) & contestation Tribunal du travail (3 mois)',
      discreetTitle: 'Règles de clôture ou de contestation',
      summary:
        'Si vous reprenez le travail spontanément, avertissez votre mutualité par écrit dans les 8 jours calendrier. Si la mutualité/CMI met fin à votre reconnaissance et que vous contestez, vous avez 3 mois pour saisir le Tribunal du travail (tout en vous inscrivant immédiatement au chômage à titre provisoire).',
      sanctionSummary:
        'Forclusion du recours après 3 mois ; perte de revenus provisoires sans inscription immédiate comme demandeur d’emploi.',
      legalBasis: 'Pages officielles INAMI « Reprise spontanée » & « Fin d’incapacité »',
      actionChecklist: [
        'Reprise spontanée : envoyer le formulaire dans les 8 jours calendrier.',
        'Contestation : contacter un syndicat ou un avocat et s’inscrire au chômage immédiatement pour les allocations provisoires.',
      ],
    },
    'M-R15-TRAVEL': {
      title: 'Vacances ou séjour à l’étranger : préavis ou autorisation',
      discreetTitle: 'Formalité préalable avant tout déplacement à l’étranger',
      summary:
        'Dans l’UE, l’EEE ou en Suisse : aucune autorisation du médecin-conseil requise, mais obligation d’avertir le Service des indemnités de votre mutualité. Hors UE/EEE/Suisse : autorisation préalable obligatoire du médecin-conseil avant le départ.',
      sanctionSummary:
        'Risque de convocation manquée pendant un séjour non signalé (suspension / perte à 60 j) ou perte d’indemnités hors EEE sans accord.',
      legalBasis: 'Pages officielles INAMI « Le contrôle médical » & « Vacances EEE/Suisse »',
      actionChecklist: [
        'Communiquer les dates exactes de séjour à la mutualité avant de partir.',
      ],
    },
    'M-R05-DMG': {
      title: 'Vérifier votre Dossier Médical Global (DMG) chez votre généraliste',
      discreetTitle: 'Vérification administrative auprès de votre référent',
      summary:
        'Assurez-vous d’avoir un DMG ouvert auprès de votre médecin généraliste de référence. Gratuit, il améliore le remboursement et prépare l’obligation prévue par ReAT II (qui liera la prescription de certificats à l’accès au DMG).',
      sanctionSummary:
        `Pas de sanction sur les indemnités au ${RULES_VERIFIED_DISPLAY} (droit positif), mais anticipation vivement recommandée avant l’entrée en vigueur de ReAT II.`,
      legalBasis: 'Campagne INAMI DMG du 30/10/2026',
      actionChecklist: [
        'Vérifier sur Masanté.be ou auprès de votre médecin quel généraliste gère votre DMG.',
      ],
    },
    'M-R16-FONDS-REAT': {
      title: 'Fonds Retour au Travail : voucher jusqu’à 1.800 EUR',
      discreetTitle: 'Aide à la réorientation disponible (> 1 an ou fin contrat)',
      summary:
        'En incapacité depuis plus d’1 an (ou après rupture pour force majeure médicale), vous pouvez demander à l’INAMI un voucher unique jusqu’à 1.800 EUR pour un coaching ou accompagnement de carrière auprès d’un prestataire agréé. Attention : depuis le 01/01/2026, ce parcours ne crée plus de présomption automatique d’incapacité.',
      sanctionSummary:
        'Dispositif volontaire d’aide (attention à la fin des présomptions automatiques d’incapacité depuis le 01/01/2026).',
      legalBasis: 'Loi 19/12/2025, art. 8–10 ; page INAMI Fonds ReAT',
      actionChecklist: [
        'Consulter la liste des prestataires agréés sur le site de l’INAMI si vous souhaitez un accompagnement.',
      ],
    },
  },
  reat2: {
    sectionTitle: 'Réforme « ReAT II » (4e vague) — Votée à la Chambre (20/11/2026), en attente du Moniteur belge',
    sectionNotice:
      `Ces mesures ont été adoptées par la Chambre des représentants dans la nuit du 19 au 20 novembre 2026, mais ne sont pas encore publiées au Moniteur belge au ${RULES_VERIFIED_DISPLAY} et dépendent d’arrêtés royaux d’exécution. Elles ne génèrent donc aucune échéance ni alerte de sanction dans votre calendrier v1.`,
    items: [
      {
        id: 'R-FUT-01',
        title: 'Visite et certificat médical annuel obligatoire en invalidité (> 1 an)',
        summary:
          'Consultation obligatoire au moins 1 fois par an pour renouveler le certificat (max 1 an) sous peine de suspension des indemnités, sauf pathologies graves reconnues jusqu’à l’âge de la pension (à fixer par AR).',
      },
      {
        id: 'R-FUT-02',
        title: 'Lien obligatoire avec le Dossier Médical Global (DMG)',
        summary:
          'Un généraliste ne pourra prescrire un certificat destiné au médecin-conseil que s’il a accès au DMG du patient (sauf garde, urgence, cabinet de groupe ou force majeure).',
      },
      {
        id: 'R-FUT-03',
        title: '1er certificat généraliste réduit à 3 semaines maximum',
        summary:
          'Le projet d’arrêté d’exécution prévoit de limiter le premier certificat du généraliste à 3 semaines (au lieu de 3 mois).',
      },
      {
        id: 'R-FUT-04',
        title: 'Données médicales complémentaires à 6 semaines (codes F, M, Z73.0)',
        summary:
          'Pour les troubles mentaux (F), musculosquelettiques (M) et le burn-out (Z73.0), le généraliste devra intégrer après 6 semaines des informations actualisées d’autres prestataires.',
      },
      {
        id: 'R-FUT-05',
        title: 'Réévaluation de ~218.000 dossiers (d’ici 2029), Fit Note (2027) et amendes SECM',
        summary:
          'Convocations progressives par les mutualités d’ici 2029 ; déploiement de la Fit Note en 2027 ; amendes administratives pour certificats frauduleux (3.500 EUR/certificat, plafond 28.000 EUR).',
      },
      {
        id: 'R-FUT-06',
        title: 'Fonds ReAT élargi au 7e mois & prime de reprise employeur à 3.000 EUR',
        summary:
          'Accès au Fonds ReAT dès le 7e mois d’incapacité primaire (cible 2027) et hausse de la prime employeur de 1.725 EUR à 3.000 EUR (effet prévu dès le 01/11/2026).',
      },
    ],
  },
  exports: {
    ics: {
      calendarName: 'Suivi administratif — maladelongueduree.be',
      discreetCalendarName: 'Agenda personnel — Rappels',
      filename: 'suivi-maladelongueduree.ics',
      discreetFilename: 'rappels-personnels.ics',
      discreetDescription:
        'Échéance administrative personnelle. Consultez votre fiche récapitulative imprimée ou enregistrée.',
      sanctionLabel: 'Risque / Sanction',
      legalBasisLabel: 'Base légale',
      actionsLabel: 'Actions',
      sourcesLabel: `Sources officielles (vérifiées ${RULES_VERIFIED_DISPLAY})`,
      alarmDescription: 'Rappel échéance administrative (voir détail dans l’événement)',
      discreetAlarmDescription: 'Rappel échéance personnelle',
    },
    pdf: {
      title: 'Quoi faire et quand — Fiche de suivi administratif',
      subtitle: 'Salariés du secteur privé en incapacité de travail (> 14 j) ou invalidité (> 1 an)',
      roleNoteCaregiver: 'Fiche préparée pour accompagner un proche aidé (sans données nominatives).',
      roleNoteProfessional: 'Fiche remise à titre informatif par un professionnel (médecin ou assistant social) — zéro donnée nominative.',
      caregiverBoxTitle: 'Repères pratiques pour le proche aidant',
      caregiverBoxItems: [
        'eBox Citoyen & procuration mutuelle : vérifiez avec votre proche la réception de l’accusé Mult-eMediatt (eBox) et demandez si besoin une procuration auprès de la mutualité.',
        'Hospitalisation (R-01) : tant que votre proche est hospitalisé, il n’y a pas d’obligation de déclarer à la mutuelle, mais la déclaration doit suivre immédiatement la sortie d’hôpital.',
        'Contrôle médical CMI (R-10) : vous pouvez accompagner votre proche comme personne de confiance (avec son accord exprès, sans entraver le contrôle). En cas de contrôle manqué : contacter le Secrétariat médical du CMI dans les 60 jours calendrier.',
      ],
      filename: 'quoi-faire-et-quand-maladelongueduree.pdf',
      discreetFilename: 'fiche-rappels-personnels.pdf',
      preValidationWarning:
        'AVERTISSEMENT : version en cours de validation terrain (généraliste & assistant social). Vérifiez toujours vos courriers officiels.',
      softExpiryWarning: `AVERTISSEMENT : la base réglementaire date du ${RULES_VERIFIED_DISPLAY} (révision prévue avant le ${RULES_SOFT_REVIEW_BY}). Vérifiez si de nouveaux arrêtés royaux sont parus au Moniteur belge.`,
      missingWorkerCategoryWarning:
        'Attention : catégorie de travailleur (ouvrier ou employé) non précisée — le délai légal initial (14 ou 28 jours) reste en attente de calcul.',
      disclaimerBox:
        'Document informatif généré localement dans votre navigateur (zéro donnée envoyée ou stockée). Ne remplace pas l’avis de votre médecin ni de votre mutualité.',
      consentAttestationStamp: {
        patient:
          'Notice informative ({date}, as_of {verifiedDate}) : fiche générée localement par l’utilisateur après lecture de la clause de non-responsabilité. Outil citoyen informatif sans garantie juridique ; seuls vos courriers officiels et le Moniteur belge font foi.',
        caregiver:
          'Notice remise à un proche aidant ({date}, as_of {verifiedDate}) : le proche aidant a pris connaissance de la clause de non-responsabilité avant génération. Document purement informatif pour le bénéficiaire ; seuls les courriers officiels et le Moniteur belge font foi.',
        professional:
          'Notice remise par un professionnel ({date}, as_of {verifiedDate}) : fiche générée par un médecin ou assistant social après lecture de la clause de non-responsabilité. Document remis à titre purement informatif au patient ; seuls les courriers officiels et le Moniteur belge font foi.',
      },
      profileSectionTitle: 'Situation saisie (anonyme)',
      profileStatusLabel: 'Statut',
      profileCategoryLabel: 'Catégorie',
      profileStageLabel: 'Stade',
      profileContractLabel: 'Contrat',
      profileCompanySizeLabel: 'Taille de l’entreprise',
      profileRegionLabel: 'Région',
      profileStartDateLabel: 'Début d’incapacité',
      profileCmiEndDateLabel: 'Fin de période CMI',
      profileCertEndLabel: 'Fin du certificat en cours',
      profileConvocationLabel: 'Convocation prévue',
      profileAdaptedWorkLabel: 'Début travail adapté',
      profileRegionalReferralLabel: 'Date du renvoi régional',
      datedSectionTitle: '1. Calendrier des démarches datées',
      pendingSectionTitle: '1 bis. Démarches en attente de précision (date ou catégorie manquante)',
      permanentSectionTitle: '2. Règles permanentes et réflexes sur événement',
      reat2SectionTitle: '3. Réforme ReAT II (votée 20/11/2026 — non encore en vigueur au MB)',
      noDatedMilestones: 'Aucune démarche datée calculée pour cette configuration.',
      dateLabel: 'Échéance',
      windowLabel: 'Fenêtre',
      actionsLabel: 'À faire',
      sanctionLabel: 'Sanction / Risque',
      legalBasisLabel: 'Base légale',
      sourcesLabel: 'Sources officielles',
      footerBrand: 'maladelongueduree.be — 100 % local',
      generatedOnLabel: 'Généré le',
      verifiedOnLabel: `État du droit (as_of) : ${RULES_VERIFIED_DISPLAY}`,
      pageLabel: 'Page',
    },
  },
  seo: {
    title: 'maladelongueduree.be — Suivi des délais INAMI, mutualité et ReAT 2026',
    description:
      'Outil citoyen belge gratuit, anonyme et 100 % local pour connaître vos délais officiels en incapacité de travail (> 14 jours) ou invalidité (> 1 an) : export calendrier .ics et fiche PDF.',
    aboutTitle: 'À propos, base documentaire encodée & non-responsabilité — maladelongueduree.be',
    aboutDescription:
      'Sources officielles belges (Moniteur belge / Justel, INAMI, SPF Emploi, Forem, Actiris, VDAB, ADG), méthodologie, zones grises et clause de non-responsabilité.',
    ogLocale: 'fr_BE',
  },
  ui: {
    skipToContent: 'Aller directement au contenu principal',
    privacyBadge:
      'Vos réponses restent 100 % locales : aucune donnée saisie n’est envoyée ni stockée (mémoire vive uniquement)',
    languageSwitcherLabel: 'Choix de la langue',
    resetButton: 'Recommencer',
    stepProgress: 'Étape {current} sur {total}',
    backButton: 'Retour',
    nextButton: 'Continuer',
    finishButton: 'Voir mon récapitulatif et mes exports',
    editAnswersButton: 'Modifier mes réponses',
    statusStep: {
      title: 'Quelle est votre situation au début de l’incapacité de travail ?',
      helper:
        'Cet outil gratuit couvre les salariés du secteur privé en Belgique (incapacité > 14 jours ou invalidité). Choisissez votre statut pour afficher uniquement les démarches qui vous concernent.',
      descriptions: {
        private_employee: 'Ouvrier ou employé sous contrat privé (même si le contrat s’est terminé pendant la maladie).',
        self_employed: 'Indépendant à titre principal, complémentaire ou conjoint aidant.',
        civil_servant_medex: 'Agent statutaire d’une administration publique (fédérale, régionale, communale, enseignement…).',
        unemployed_from_start: 'Vous étiez déjà au chômage complet dès le 1er jour de maladie.',
        work_accident_occupational_disease: 'Incapacité liée à un accident du travail, sur le chemin du travail ou à une maladie professionnelle.',
      },
      outOfScopeHeading: 'Ce statut relève d’un autre régime que la v1',
      outOfScopeSourcesLabel: 'Liens officiels pour votre situation :',
      outOfScopeBackButton: 'Choisir un autre statut',
      externalLinkNote: 'Site officiel — s’ouvre dans un nouvel onglet',
    },
    wizard: {
      stageTitle: 'Depuis combien de temps êtes-vous en incapacité de travail ?',
      stageHelper: 'La 1re année relève de l’incapacité primaire (mutualité). Au-delà d’1 an, vous passez en invalidité (CMI / INAMI).',
      stageDescriptions: {
        primary_year_1: 'Moins d’1 an depuis le début de l’arrêt de travail (délais de déclaration, semaine 10, mois 4, 6, 7, 11).',
        invalidity_over_1y: 'Plus d’1 an depuis le début de l’arrêt (suivi par le Conseil médical de l’invalidité — CMI).',
      },
      workerCategoryTitle: 'Quel est votre statut de travailleur ?',
      workerCategoryHelper: 'Ce choix détermine votre délai légal exact pour la déclaration initiale à la mutualité.',
      workerCategoryDescriptions: {
        blue_collar: 'Délai légal initial : 14 jours civils (1er jour inclus).',
        white_collar: 'Délai légal initial : 28 jours civils (1er jour inclus).',
      },
      contractTitle: 'Votre contrat de travail est-il toujours en cours ?',
      contractHelper: 'Si le contrat a pris fin pendant l’incapacité, les démarches employeur s’arrêtent mais une inscription régionale peut s’appliquer.',
      contractDescriptions: {
        active: 'Vous êtes toujours lié par un contrat de travail avec votre employeur.',
        ended: 'Licenciement, fin de CDD ou rupture pour force majeure médicale pendant l’incapacité.',
      },
      companySizeTitle: 'Taille approximative de votre entreprise (optionnel)',
      companySizeHelper: 'Les employeurs de 20 travailleurs ou plus ont l’obligation légale de lancer un trajet de réintégration au plus tard à 6 mois (arrêts dès le 01/01/2026).',
      regionTitle: 'Votre région ou communauté (optionnel)',
      regionHelper: 'Permet d’afficher directement le lien officiel du service de l’emploi compétent.',
      regionOptionalOption: 'Ne pas préciser (afficher tous les services régionaux)',
      datesPrimaryTitle: 'Quelle est la date de début de votre incapacité de travail ?',
      datesPrimaryHelper: 'Nous calculons vos échéances exactes en tenant compte des week-ends et des 10 jours fériés légaux belges.',
      datesPrimaryLabel: '1er jour d’incapacité de travail',
      datesPrimarySkip: 'Je ne connais pas encore la date exacte (voir le schéma sans dates)',
      datesPrimaryOverYearWarning:
        'Attention : cette date remonte à plus d’1 an. Si votre incapacité est continue depuis plus d’1 an, vous êtes probablement déjà en phase d’invalidité (> 1 an).',
      datesInvalidityTitle: 'Date de fin de votre période d’invalidité CMI (optionnel)',
      datesInvalidityHelper: 'Si votre décision CMI indique une date de fin de période reconnue, nous calculons l’avant-dernier mois de réévaluation.',
      datesInvalidityLabel: 'Date de fin figurant sur la décision CMI',
      datesInvaliditySkip: 'Passer cette date (afficher les règles générales CMI)',
    },
    summary: {
      title: 'Votre suivi personnalisé « Quoi faire et quand »',
      subtitle: 'Cliquez sur n’importe quelle étape pour afficher les actions concrètes, les risques de sanction et les liens officiels.',
      profileSummaryLabel: 'Votre profil saisi (en mémoire vive uniquement)',
      optionalDatesToggle: 'Ajouter des dates complémentaires (certificat en cours, convocation, reprise adaptée…)',
      optionalDatesHelper: 'Ces dates sont entièrement optionnelles et restent uniquement en mémoire vive.',
      currentCertEndLabel: 'Date de fin du certificat médical en cours',
      convocationLabel: 'Date d’une convocation déjà reçue (médecin-conseil, CMI, ReAT…)',
      adaptedWorkLabel: 'Date envisagée de reprise en travail adapté (temps partiel)',
      regionalReferralLabel: 'Date du 1er recommandé de renvoi vers Forem / Actiris / VDAB / ADG (délai ≥ 14 j + 7 j preuve)',
      clearDateButton: 'Effacer',
    },
    timeline: {
      previewTitle: 'Aperçu de votre schéma (en direct)',
      fullTitle: 'Votre frise chronologique et vos obligations',
      mobileDrawerShow: 'Voir mon schéma en direct ({count} points)',
      mobileDrawerHide: 'Masquer l’aperçu du schéma',
      emptyBeforeStage: 'Répondez aux premières questions pour voir apparaître vos démarches et délais personnalisés.',
      clickHint: 'Touchez une carte pour lire les actions, sanctions et sources officielles.',
      datedSection: 'Démarches datées (ordre chronologique)',
      pendingSection: 'Étapes clés (en attente de votre date de début ou catégorie)',
      permanentSection: 'Règles permanentes et réflexes sur événement',
      pendingBadge: 'Date à calculer',
      ongoingBadge: 'Fenêtre en cours',
      windowRange: 'Du {start} au {end}',
      windowFrom: 'À partir du {start}',
    },
    modal: {
      closeButton: 'Fermer',
      checklistTitle: 'Ce qu’il faut faire concrètement',
      sanctionTitle: 'Risque / Sanction en cas d’oubli',
      greyZoneTitle: 'Point de vigilance / Zone grise',
      legalBasisTitle: 'Base légale',
      sourcesTitle: `Sources officielles vérifiées (${RULES_VERIFIED_DISPLAY})`,
      addSingleIcsButton: 'Ajouter cette démarche au calendrier (.ics)',
      singleIcsPastNote: 'Cette échéance est déjà passée : elle n’est pas exportée dans le calendrier .ics.',
      singleIcsConsentLockedNote:
        'Export .ics verrouillé : cochez d’abord l’attestation obligatoire de non-responsabilité dans la section d’export ci-dessous.',
      singleIcsExpiredNote:
        `Export .ics verrouillé : base réglementaire expirée (vérifiée le ${RULES_VERIFIED_DISPLAY}, limite ${RULES_HARD_EXPIRE_AT}).`,
    },
    exportBar: {
      title: 'Emporter votre planning avec vous',
      helper: 'Choisissez le format le plus simple pour vous : un rapport PDF lisible à garder/imprimer, ou un fichier calendrier .ics.',
      consentGate: {
        title: 'Étape obligatoire avant export — Attestation de non-responsabilité',
        lockedBadge: 'Exports verrouillés — case obligatoire à cocher',
        unlockedBadge: 'Attestation confirmée — exports déverrouillés',
        summaryPoints: [
          'Initiative citoyenne bénévole et indépendante (non affiliée à l’INAMI/RIZIV, aux mutualités, au SPF Emploi ni aux services régionaux).',
          'Outil purement informatif : ne constitue ni un avis médical, ni un accompagnement social, ni un conseil juridique.',
          `Primauté absolue des courriers officiels (mutualité, CMI, médecin du travail, Forem/Actiris/VDAB/ADG) et du Moniteur belge (as_of ${RULES_VERIFIED_DISPLAY}).`,
          'Exclusion de responsabilité : dans les limites du droit belge (hors faute intentionnelle ou atteinte à l’intégrité), l’auteur décline toute responsabilité en cas d’erreur, d’omission, de retard, de sanction ou de litige.',
        ],
        readFullClauseLink: `Consulter la clause complète et les ${TOTAL_OFFICIAL_SOURCES} sources officielles`,
        checkboxLabel:
          'J’ai lu et j’accepte expressément la clause de non-responsabilité ci-dessus. Je confirme comprendre que cet outil bénévole est purement informatif, que seuls mes courriers officiels et le Moniteur belge font foi, et que l’auteur décline toute responsabilité dans les limites du droit belge.',
        lockedActionHint:
          'Cochez l’attestation obligatoire ci-dessus pour déverrouiller le PDF, le calendrier .ics et l’impression.',
        printLockedMessage:
          'Impression verrouillée : vous devez d’abord lire et cocher l’attestation obligatoire de non-responsabilité dans l’interface avant d’imprimer cette fiche.',
        printAcceptedStamp: {
          patient:
            `Notice informative imprimée le {date} — attestation de non-responsabilité confirmée par l’utilisateur (outil informatif bénévole — as_of ${RULES_VERIFIED_DISPLAY}).`,
          caregiver:
            `Notice informative pour un proche imprimée le {date} — attestation confirmée par le proche aidant (outil informatif bénévole — as_of ${RULES_VERIFIED_DISPLAY}).`,
          professional:
            `Fiche patient imprimée le {date} par un professionnel — notice informative sans garantie juridique ; seuls les courriers officiels font foi (as_of ${RULES_VERIFIED_DISPLAY}).`,
        },
        printExpiredMessage:
          `Impression verrouillée : la base réglementaire est expirée (vérifiée le ${RULES_VERIFIED_DISPLAY}, limite ${RULES_HARD_EXPIRE_AT}). Mettez l’outil à jour avant toute remise au patient.`,
      },
      expiredLockNotice:
        `Exports et impression verrouillés : la base réglementaire a dépassé sa date limite de validité (${RULES_HARD_EXPIRE_AT}).`,
      pdfButton: 'Télécharger le rapport PDF',
      pdfDescription: 'Document clair « Quoi faire et quand » (idéal à imprimer ou lire au calme).',
      icsButton: 'Télécharger le calendrier .ics ({count})',
      icsDescription: 'Ajoute uniquement les échéances à venir dans Google Agenda, Apple Calendrier ou Outlook.',
      icsDisabledNote: 'Aucune échéance future datée à exporter en .ics pour cette saisie.',
      discreetLabel: 'Mode discret (recommandé sur agenda partagé)',
      discreetHelper: 'Remplace tous les termes médicaux (« maladie », « INAMI », « CMI ») par des libellés neutres dans le fichier .ics et le nom de fichier.',
      printButton: 'Imprimer cette page',
    },
    reat2: {
      toggleShow: 'Afficher le détail des 6 mesures ReAT II',
      toggleHide: 'Masquer le détail ReAT II',
    },
    roleSelector: {
      title: 'Qui remplit ce suivi ?',
      helper: 'Vos réponses restent conservées en mémoire vive si vous changez de mode.',
      options: {
        patient: {
          label: 'Pour moi-même',
          desc: 'Parcours pas à pas calme (1 question par écran).',
        },
        caregiver: {
          label: 'J’aide un proche',
          desc: 'Parcours guidé adapté au proche aidant + repères pratiques.',
        },
        professional: {
          label: 'Médecin / Assistant social',
          desc: 'Saisie rapide 1 écran + fiche PDF à remettre au patient.',
        },
      },
    },
    prepNotice: {
      titlePatient: 'Avant de commencer — Assurez-vous d’avoir ces informations sous la main',
      titleCaregiver: 'Avant de commencer pour votre proche — Vérifiez que vous disposez de ces informations',
      items: [
        'Statut au début de l’arrêt : salarié du secteur privé (ouvrier ou employé), indépendant, fonctionnaire Medex, chômeur ou accident du travail.',
        'Durée et contrat : 1re année (> 14 j) ou invalidité (> 1 an), contrat en cours (taille d’entreprise >= 20 ou < 20) ou terminé (+ Région).',
        'Date clé : 1er jour d’incapacité sur le 1er certificat médical (en 1re année) OU date de fin sur la décision CMI (en invalidité, si connue).',
        'Optionnel (pour rappels précis) : fin du certificat en cours, convocation reçue, reprise adaptée prévue ou renvoi Forem/Actiris/VDAB/ADG.',
      ],
      reassuranceNote:
        'Pas de blocage si une date vous manque : vous pourrez quand même consulter l’aperçu. Aucun nom ni numéro national (NISS) n’est demandé.',
    },
    caregiver: {
      statusTitle: 'Quelle était la situation de la personne aidée au début de l’incapacité ?',
      statusHelper:
        'Cet outil couvre les salariés du secteur privé en Belgique (> 14 jours ou invalidité). Sélectionnez le statut de votre proche pour afficher uniquement ses démarches.',
      stageTitle: 'Depuis combien de temps la personne aidée est-elle en incapacité ?',
      workerCategoryTitle: 'Quel est le statut de travailleur de votre proche ?',
      contractTitle: 'Le contrat de travail de votre proche est-il toujours en cours ?',
      companySizeTitle: 'Taille approximative de l’entreprise de votre proche (optionnel)',
      regionTitle: 'Région ou communauté de votre proche (optionnel)',
      datesPrimaryTitle: 'Quelle est la date de début d’incapacité de votre proche ?',
      datesInvalidityTitle: 'Date de fin de période CMI de votre proche (optionnel)',
      summaryTitle: 'Suivi personnalisé pour la personne que vous aidez',
      summarySubtitle:
        'Cliquez sur chaque étape pour voir les actions, risques de sanction et liens officiels, ou téléchargez la fiche PDF à lui imprimer.',
      pdfButton: 'Télécharger la fiche PDF pour votre proche',
      tipsTitle: '4 repères essentiels pour le proche aidant en Belgique',
      tipsItems: [
        'eBox & accès mutuelle (R-03) : vérifiez avec votre proche s’il a reçu l’accusé Mult-eMediatt dans son eBox Citoyen ou sur papier, et vérifiez l’envoi du certificat papier à l’employeur.',
        'En cas d’hospitalisation (R-01) : pas d’obligation de déclarer pendant le séjour à l’hôpital, mais déclaration à faire immédiatement dès la sortie.',
        'Contrôle médical CMI (R-10) : vous pouvez accompagner votre proche en tant que personne de confiance (avec son accord exprès). En cas de convocation manquée, contactez le Secrétariat médical du CMI sans délai et toujours avant 60 jours calendrier.',
        'Confidentialité : ne notez ni nom ni NISS (registre national). Utilisez le Mode discret ci-dessous si vous ajoutez les rappels dans un agenda partagé.',
      ],
    },
    professional: {
      title: 'Vue rapide Médecin / Assistant social',
      subtitle:
        'Encodez les paramètres anonymes sur un seul écran et remettez immédiatement une fiche PDF « Quoi faire et quand » au patient ou à son proche.',
      gdprBadge: 'RGPD : aucun nom, aucun NISS saisi — calcul 100 % local en mémoire vive',
      resetPatientButton: 'Réinitialiser pour le patient suivant',
      workerCategoryRequiredWarning:
        'Catégorie (ouvrier / employé) requise en 1re année pour calculer le délai légal initial exact (14 ou 28 jours).',
      formSectionCore: '1. Profil administratif (anonyme)',
      formSectionOptional: '2. Dates complémentaires (optionnel)',
      statusLabel: 'Statut au début de l’incapacité',
      stageLabel: 'Stade d’incapacité',
      workerCategoryLabel: 'Catégorie (1re année)',
      contractLabel: 'Contrat de travail',
      companySizeLabel: 'Taille de l’entreprise',
      regionLabel: 'Région / Communauté',
      selectPlaceholder: 'Choisir…',
      pdfHandoutButton: 'Télécharger la fiche PDF pour le patient',
      printHandoutButton: 'Imprimer la fiche patient',
      proNotesToggleShow: `Afficher les repères juridiques Médecin & Assistant social (as_of ${RULES_VERIFIED_DISPLAY})`,
      proNotesToggleHide: 'Masquer les repères professionnels',
      gpNotesTitle: 'Repères Médecin généraliste',
      gpNotes: [
        'Mult-eMediatt obligatoire depuis 01/01/2026 (> 14 j et toute prolongation) sans accord préalable requis ; annulation en principe sous 5 minutes ; le volet employeur privé reste papier.',
        'Plafond de 3 mois par certificat destiné à la mutualité (blocage logiciel > 3 mois) — ne s’applique pas au certificat destiné à l’employeur.',
        'Plateforme TRIO disponible pour échanges médecin traitant / médecin du travail / médecin-conseil ; campagne INAMI DMG (30/10/2026).',
        `ReAT II (voté Chambre 20/11/2026, non publié au MB au ${RULES_VERIFIED_DISPLAY}) : certificat annuel en invalidité, DMG obligatoire pour CIT, 1er CIT à 3 sem. et infos à 6 sem. (F/M/Z73.0) en attente d’AR.`,
      ],
      socialNotesTitle: 'Repères Assistant social de mutualité',
      socialNotes: [
        'Levée possible de la sanction de déclaration tardive (-10 %/j) si perte >= 25 EUR ET force majeure ou ménage à faible revenu (« cas dignes d’intérêt »).',
        'Justifications d’absence acceptées pour motifs médicaux ET non médicaux (Loi 14/07/1994, art. 100 §1/4, al. 4) ; toute sanction est notifiée par recommandé (Charte de l’assuré social).',
        'Contestation fin d’incapacité : recours Tribunal du travail sous 3 mois + inscription immédiate comme demandeur d’emploi pour allocations provisoires.',
        'Contradiction G-01 : le portail citoyen Route A affiche encore 2,5 % alors que la Loi 19/12/2025 & l’AR 23/01/2026 appliquent 10 % (Coordinateur ReAT / services régionaux) et 100 % (médecin-conseil / travail) ; couperet CMI à 60 j calendrier.',
      ],
    },
    about: {
      navLabel: 'À propos & sources',
      footerLinkLabel: 'À propos, base documentaire encodée & clause de non-responsabilité',
      backToToolButton: 'Retour à l’outil',
      title: 'À propos, base documentaire officielle & non-responsabilité',
      subtitle:
        'Transparence complète sur les textes belges encodés dans le moteur, les limites juridiques de l’outil et la clause de non-responsabilité.',
      lastVerifiedBadge: `Règles et URLs officielles vérifiées le ${RULES_VERIFIED_DISPLAY} (as_of : ${RULES_VERIFIED_AT})`,
      asOfCard: {
        title: 'État du droit encodé (As of)',
        asOfLabel: 'Date de référence réglementaire (as_of)',
        softReviewLabel: 'Révision recommandée avant le',
        hardExpireLabel: 'Date limite de validité (verrouillage)',
        versionLabel: 'Version du jeu de règles',
        releaseModeLabel: 'Statut de diffusion',
        releaseModeBetaValue: 'Bêta fermée / pré-validation (noindex)',
        releaseModePublicValue: 'Diffusion publique indexée',
        activeRulesLabel: 'Règles en vigueur encodées',
        pendingRulesLabel: 'Réforme ReAT II (en attente MB)',
        pendingRulesDisabledValue:
          'Désactivée dans le calendrier (ENABLE_REAT_II = false — 6 points informatifs)',
        validationLabel: 'Validation terrain (FR / NL)',
      },
      publisherAndPrivacy: {
        title: 'Éditeur responsable, hébergement & RGPD (art. 13)',
        publisherLabel: 'Éditeur / Responsable de publication',
        publisherValue: '[Éditeur / ASBL porteuse à compléter]',
        contactLabel: 'Contact & signalement d’erreur',
        contactValue: '[contact@maladelongueduree.be]',
        hostingLabel: 'Hébergement statique',
        hostingValue: '[Hébergeur UE ou Cloudflare Pages]',
        gdprTitle: 'Information RGPD (art. 13) — Traitement minimal et zéro base de données',
        gdprPoints: [
          'Données saisies dans l’outil : traitement 100 % local en mémoire vive (RAM) uniquement, sans base de données ni compte, et aucun stockage local persistant dans votre navigateur. Aucune donnée de santé (art. 9 RGPD) n’est transmise ni conservée côté serveur.',
          'Journaux techniques de l’hébergeur : lors de l’accès au site statique, l’hébergeur peut enregistrer brièvement votre adresse IP et des métadonnées HTTP techniques sur la base de l’intérêt légitime de sécurité et de disponibilité (art. 6(1)(f) RGPD).',
          'Vos droits & autorité de contrôle : vous disposez des droits d’accès, de rectification, d’effacement et d’opposition auprès du contact ci-dessus, ainsi que du droit d’introduire une réclamation auprès de l’Autorité de protection des données (APD / GBA — autoriteprotectiondonnees.be).',
        ],
      },
      encoding: {
        title: 'Descriptif de l’encodage des règles et du moteur de calcul',
        intro:
          'Toutes les échéances sont calculées localement par un moteur déterministe en TypeScript pur (computeTimeline dans src/rules/engine.ts), sans aucune intelligence artificielle ni probabilité : les mêmes réponses produisent toujours exactement les mêmes dates.',
        algorithmTitle: 'Règles algorithmiques de calcul des dates',
        algorithmPoints: [
          'Calendrier civil UTC & 10 jours fériés légaux belges : calcul exact des 7 jours fériés fixes + 3 jours fériés mobiles liés à Pâques via l’algorithme de Meeus/Jones/Butcher (Lundi de Pâques, Ascension, Lundi de Pentecôte).',
          'Déclaration initiale (R-01) : 1er jour d’incapacité inclus (début + 13 j civils pour un ouvrier ; début + 27 j civils pour un employé). Si la date brute tombe un samedi, dimanche ou jour férié belge, report automatique au 1er jour ouvrable suivant au sens de la loi du 26/12/2022 (art. 19 du Règlement du 16/04/1997) ; l’envoi postal reste à la date d’oblitération (sans délai fixe de tolérance ajouté arbitrairement).',
          'Mois civils, fenêtres & avant-dernier mois CMI (R-07, R-08, R-11, R-12) : mois calculés de quantième à veille du quantième suivant avec ajustement fin de mois (ex. 10/04 → 09/07 ; 31/01 + 1 mois → 28/02). L’avant-dernier mois CMI est calculé depuis le lendemain de la fin de période (fin + 1 j − 2 mois à fin + 1 j − 1 mois − 1 j).',
          'Travail adapté (R-13) : 1er jour ouvrable belge strictement antérieur à la date de reprise envisagée (reprise − 1 jour ouvrable).',
          'Gardes conditionnels & export .ics : le trajet employeur à 6 mois (M-R12-M6-REINT) n’est déclenché que si le contrat est en cours, l’entreprise occupe ≥ 20 travailleurs (ou taille inconnue) et le début est ≥ 01/01/2026 ; aucun rappel trimestriel automatique en invalidité CMI (G-05) ; les dates passées sont exclues de l’export .ics (les fenêtres en cours ciblent leur date de fin).',
        ],
        tableTitle: `Table des 16 règles encodées (R-01 à R-16) — as_of ${RULES_VERIFIED_DISPLAY}`,
        columns: {
          id: 'Code',
          rule: 'Règle',
          encoding: 'Encodage dans le moteur',
          sanction: 'Sanction / Effet',
          status: 'Statut',
        },
        statusInForce: 'EN VIGUEUR',
        statusPendingMb: 'VOTÉ CHAMBRE — NON ACTIVÉ',
        encodedRules: [
          {
            id: 'R-01',
            rule: 'Déclaration initiale à la mutualité',
            encoding: '1re année : début + 13 j (ouvrier) ou + 27 j (employé) + report jour ouvrable (Loi 26/12/2022) ; exception hospitalisation.',
            sanction: '-10 %/jour jusqu’à déclaration (levée possible ≥ 25 EUR + force majeure/faible revenu).',
          },
          {
            id: 'R-02',
            rule: 'Prolongations & rechutes (salaire garanti 8 sem.)',
            encoding: '1re année : jalon sur événement (délai 7 j civils, rechute ≤ 8 semaines depuis 01/01/2026).',
            sanction: '-10 %/jour ou absence d’indemnisation si non déclaré.',
          },
          {
            id: 'R-03',
            rule: 'Transmission Mult-eMediatt obligatoire (> 14 j)',
            encoding: 'Intégré à M-R01-DECL & G-04 (généraliste obligatoire au 01/01/2026 ; papier employeur conservé).',
            sanction: 'Risque indirect -10 %/jour si panne ou certificat de spécialiste non transmis.',
          },
          {
            id: 'R-04',
            rule: 'Plafond 3 mois par certificat mutuelle',
            encoding: 'Règle récurrente en 1re année + date exacte M-R04-CERT-RENEW si fin de certificat saisie (désactivé en auto-rappel CMI : G-05).',
            sanction: 'Blocage électronique > 3 mois ; -10 %/jour si prolongation tardive.',
          },
          {
            id: 'R-05',
            rule: 'Dossier Médical Global (DMG)',
            encoding: `Règle permanente d’anticipation (M-R05-DMG) sans sanction sur indemnités au ${RULES_VERIFIED_DISPLAY}.`,
            sanction: 'Pas de sanction indemnités en droit positif (prépare ReAT II).',
          },
          {
            id: 'R-06',
            rule: 'Questionnaire « Retour au Travail » (S+10)',
            encoding: '1re année : fenêtre indicative S+10 à S+12 (+70 à +84 j) ; délai légal de 2 semaines dès réception du courrier.',
            sanction: 'Relance Coordinateur ReAT puis convocation physique obligatoire (100 % si absences répétées).',
          },
          {
            id: 'R-07',
            rule: 'Contacts physiques & potentiel de travail (M4, M7, M11)',
            encoding: '1re année : fin 4e mois, fenêtre 7e mois et fenêtre 11e mois depuis début.',
            sanction: '1re absence : recommandé ; 2e/3e absence injustifiée : suppression 100 %.',
          },
          {
            id: 'R-08',
            rule: '1er contact Coordinateur ReAT (M6) & barème 10 % / 100 %',
            encoding: '1re année : échéance fin du 6e mois + note de transparence G-01 (2,5 % vs 10 %).',
            sanction: '2e/3e absence Coordinateur ReAT : -10 %/jour (AR 23/01/2026, e.v. 01/03/2026).',
          },
          {
            id: 'R-09',
            rule: 'Fin de contrat : inscription régionale (≥ 14 j + 7 j preuve)',
            encoding: 'Si contrat terminé : M-R09-REGIONAL (1er recommandé ≥ 14 j + 7 j preuve présomption réfragable) + lien Forem/Actiris/VDAB/ADG.',
            sanction: 'Après 2e recommandé : -10 %/jour uniquement (Loi 22/02/2026 & AR 06/04/2026 §§ 2/2, 2/3 & 4 ; motifs médicaux/non médicaux & maternité).',
          },
          {
            id: 'R-10',
            rule: 'Convocations CMI / contrôle médical INAMI',
            encoding: 'Invalidité : règle permanente M-R10-CMI-CONTROL + date exacte M-R10-CONVOC si convocation saisie.',
            sanction: 'Suspension immédiate par recommandé ; fin définitive après 60 j calendrier sans contact.',
          },
          {
            id: 'R-11',
            rule: 'Passage en invalidité (M12) & avant-dernier mois CMI',
            encoding: '1re année : début + 12 mois ; invalidité : avant-dernier mois avant fin CMI + date fin CMI.',
            sanction: 'Arrêt des paiements à l’échéance CMI sans décision de prolongation.',
          },
          {
            id: 'R-12',
            rule: 'Employeur & médecin du travail (Réintégration 3.0)',
            encoding: 'Contrat en cours : S+8 (début + 56 j), M6 FMM (début + 6 mois) et M6 trajet formel si ≥ 20 trav. et début ≥ 01/01/2026.',
            sanction: '2e/3e absence recommandée chez le médecin du travail : suppression 100 % INAMI.',
          },
          {
            id: 'R-13',
            rule: 'Reprise d’un travail adapté (temps partiel médical)',
            encoding: 'Si date de reprise saisie : 1er jour ouvrable belge précédent ; sinon fiche informative préalable.',
            sanction: 'Travail sans autorisation : examen sous 30 j ouvrables et récupération/réduction (art. 101).',
          },
          {
            id: 'R-14',
            rule: 'Reprise spontanée (8 j) & recours Tribunal du travail (3 mois)',
            encoding: 'Jalon permanent sur événement M-R14-RETURN-APPEAL.',
            sanction: 'Forclusion du recours après 3 mois ; risque de récupération si reprise non signalée.',
          },
          {
            id: 'R-15',
            rule: 'Vacances et séjours à l’étranger',
            encoding: 'Jalon permanent sur événement M-R15-TRAVEL (préavis UE/EEE/Suisse ; accord préalable hors EEE).',
            sanction: 'Risque de convocation manquée ou perte d’indemnités hors EEE sans accord.',
          },
          {
            id: 'R-16',
            rule: 'Fonds Retour au Travail (voucher 1.800 EUR)',
            encoding: 'Affiché en invalidité (> 1 an) ou après fin de contrat (force majeure médicale).',
            sanction: 'Aide volontaire (fin des présomptions automatiques d’incapacité au 01/01/2026).',
          },
        ],
        pendingFooterNote:
          'Les 6 mesures de la réforme ReAT II (R-FUT-01 à R-FUT-06, votées à la Chambre le 20/11/2026) ne sont pas activées dans le moteur d’échéances (ENABLE_REAT_II = false) tant qu’elles ne sont pas publiées au Moniteur belge.',
      },
      disclaimerTitle: 'Clause de non-responsabilité et litiges',
      disclaimerIntro:
        'En consultant ou en utilisant maladelongueduree.be (y compris les fichiers PDF et .ics générés localement), vous reconnaissez avoir pris connaissance des points suivants :',
      disclaimerPoints: [
        'Initiative citoyenne bénévole et indépendante (code source ouvert sous licence MIT) : cet outil n’est ni édité, ni mandaté, ni approuvé par l’INAMI/RIZIV, les mutualités, le SPF Emploi, le Forem, Actiris, le VDAB ou l’ADG.',
        'Caractère strictement informatif : les échéances, synthèses et listes d’actions ne constituent ni un avis médical, ni un accompagnement social, ni une consultation juridique. Elles ne remplacent jamais votre médecin traitant, le médecin-conseil, un assistant social de mutuelle, un syndicat ou un avocat.',
        'Primauté des courriers officiels et du Moniteur belge : en cas de divergence, d’évolution législative ultérieure ou de situation particulière, seuls vos courriers officiels (mutualité, CMI, médecin du travail, service régional de l’emploi) et les textes publiés au Moniteur belge font foi.',
        'Limitation de responsabilité conforme au droit belge (art. 5.89 & art. 6.3 du Code civil) : dans toute la mesure permise par le droit belge, l’auteur et ses éventuels auxiliaires déclinent toute responsabilité pour faute légère ou lourde en cas d’erreur de calcul ou d’interprétation, d’omission, d’obsolescence réglementaire, de retard d’indemnisation ou de litige. Conformément aux dispositions impératives d’ordre public, cette exonération ne s’applique jamais en cas de faute intentionnelle (dol) ni en cas d’atteinte à la vie ou à l’intégrité physique ou psychique. L’utilisateur demeure seul responsable du suivi de ses délais ; toute erreur détectée peut être signalée via [contact@maladelongueduree.be].',
        'Confidentialité et RGPD : l’application fonctionne exclusivement en mémoire vive (RAM) dans votre navigateur, sans compte, sans cookie, sans traceur, sans aucun stockage local persistant dans votre navigateur et sans transfert serveur (connect-src \'none\'). L’auteur n’a accès à aucune donnée personnelle ou de santé.',
      ],
      methodologyTitle: 'Périmètre, méthodologie & zones grises documentées',
      scopeSummary:
        'La v1 couvre exclusivement les travailleurs salariés du secteur privé en Belgique (ouvriers et employés) en incapacité primaire (> 14 jours) ou en invalidité (> 1 an), y compris en cas de fin de contrat pendant l’incapacité. Les indépendants, agents statutaires Medex, accidents du travail/maladies professionnelles (Fedris) et chômeurs complets dès le 1er jour sont orientés dès la Question 1 vers leurs portails officiels.',
      reatDistinction:
        `Distinction juridique stricte au ${RULES_VERIFIED_DISPLAY} : seules les règles publiées et en vigueur (Loi TNW I / ReAT I du 19/12/2025, Loi du 22/02/2026, Loi du 26/12/2022, AR Réintégration 3.0 du 17/12/2025, AR 23/01/2026, AR 06/04/2026, AR 03/09/2026) déclenchent des échéances et rappels .ics. La réforme ReAT II (votée à la Chambre le 20/11/2026, non encore publiée au Moniteur belge) est volontairement isolée dans un bloc informatif séparé.`,
      validationStatusPendingNote:
        'Statut de validation terrain : en cours de relecture par un médecin généraliste et un assistant social de mutualité (voir VALIDATION.md).',
      validationStatusValidatedNote:
        'Statut de validation terrain : relu et validé par un médecin généraliste et un assistant social de mutualité.',
      greyZonesTitle: 'Zones grises et contradictions officielles traitées avec prudence',
      greyZones: [
        {
          code: 'G-01',
          summary:
            'Contradiction sur inami.fgov.be : la page citoyenne Route A affiche encore « 2,5 % », alors que la loi du 19/12/2025 et l’AR du 23/01/2026 appliquent 10 % (Coordinateur ReAT / services régionaux) et 100 % de suppression (médecin-conseil / médecin du travail) depuis le 01/03/2026.',
        },
        {
          code: 'G-04',
          summary:
            'L’obligation Mult-eMediatt au 01/01/2026 vise les médecins généralistes : si un spécialiste ou hôpital remet un certificat papier > 14 jours, il faut le transmettre vous-même à la mutualité.',
        },
        {
          code: 'G-05',
          summary:
            'En invalidité reconnue par le CMI (> 1 an), aucun rappel trimestriel automatique de certificat n’est généré tant que l’articulation pratique du plafond de 3 mois avec les périodes CMI n’est pas confirmée sur le terrain.',
        },
        {
          code: 'G-08',
          summary:
            'La feuille de renseignements indemnités est affichée dès réception sans inventer de délai fixe en jours, celui-ci variant selon les mutualités.',
        },
        {
          code: 'G-11',
          summary:
            'En cas de rechute dans les 8 semaines suivant une reprise (nouveau délai légal depuis le 01/01/2026), l’INAMI recommande de déclarer sous 7 jours civils même pour un arrêt court.',
        },
        {
          code: 'G-12',
          summary:
            'Le délai de preuve postale en cas de déclaration R-01 envoyée par la poste dépend de la date d’oblitération (sans forfait fixe de jours ouvrables ajouté dans le moteur) et l’hospitalisation suspend l’obligation jusqu’à la sortie.',
        },
      ],
      sourcesTitle: `Base documentaire officielle encodée (${TOTAL_OFFICIAL_SOURCES} sources vérifiées)`,
      sourcesIntro:
        `Toutes les URL ci-dessous sont directement issues du registre interne du moteur (src/rules/registry.ts) et ont été vérifiées le ${RULES_VERIFIED_DISPLAY}. Chaque lien s’ouvre dans un nouvel onglet.`,
      verifiedDateLabel: 'Vérifié le',
      sourceGroups: {
        legislation: '1. Législation fédérale (Moniteur belge / Justel)',
        inamiAndEmployment: '2. Guides officiels INAMI, SocialSecurity.be & SPF Emploi',
        regionalServices: '3. Services régionaux de l’emploi',
        outOfScope: '4. Redirections officielles hors périmètre v1',
      },
    },
    footer: {
      privacyReminder:
        'Vos réponses restent 100 % locales : aucune donnée saisie n’est envoyée ni stockée (mémoire vive uniquement).',
    },
  },
};
