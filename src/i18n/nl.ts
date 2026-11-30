import {
  RULES_HARD_EXPIRE_AT,
  RULES_SOFT_REVIEW_BY,
  RULES_VERIFIED_AT,
  RULES_VERIFIED_DISPLAY,
  TOTAL_OFFICIAL_SOURCES,
} from '../rules/registry';
import type { Translations } from './types';

export const nl: Translations = {
  meta: {
    siteName: 'maladelongueduree.be',
    tagline:
      'Burgerhulpmiddel voor administratieve termijnen en verplichtingen (werknemers in de privésector in België)',
    verifiedLabel: `Regels geverifieerd op ${RULES_VERIFIED_DISPLAY}`,
    disclaimer:
      'Dit hulpmiddel is louter informatief. Het vervangt geenszins het advies van uw behandelend arts, uw ziekenfonds (adviserend arts of sociaal assistent) of juridisch advies.',
    preValidationBanner:
      'Versie in praktijkvalidatie (huisarts en sociaal assistent ziekenfonds) — controleer steeds uw officiële brieven.',
    softExpiryBanner: `Let op: de laatste regelgevende verificatie dateert van ${RULES_VERIFIED_DISPLAY} (herziening voorzien vóór ${RULES_SOFT_REVIEW_BY}). Controleer of er nieuwe koninklijke besluiten in het Belgisch Staatsblad zijn verschenen.`,
    hardExpiryBanner: `Regelgeving vervallen (laatst geverifieerd op ${RULES_VERIFIED_DISPLAY}, uiterste geldigheidsdatum ${RULES_HARD_EXPIRE_AT} verstreken). Voor uw rechtszekerheid zijn PDF-export, .ics-export en afdrukken vergrendeld tot de regels zijn bijgewerkt.`,
  },
  labels: {
    statuses: {
      private_employee: 'Werknemer in de privésector (arbeider of bediende)',
      self_employed: 'Zelfstandige of meewerkende echtgenoot',
      civil_servant_medex: 'Statutair ambtenaar overheidssector (Medex)',
      unemployed_from_start: 'Werkzoekende in volledige werkloosheid op dag 1',
      work_accident_occupational_disease: 'Arbeidsongeval of beroepsziekte',
    },
    workerCategories: {
      blue_collar: 'Arbeider (eerste aangifte binnen 14 kalenderdagen)',
      white_collar: 'Bediende (eerste aangifte binnen 28 kalenderdagen)',
    },
    stages: {
      primary_year_1: '1e jaar (primaire arbeidsongeschiktheid > 14 dagen)',
      invalidity_over_1y: 'Langer dan 1 jaar (invaliditeit)',
    },
    contractStatuses: {
      active: 'Arbeidsovereenkomst loopt nog',
      ended: 'Arbeidsovereenkomst beëindigd tijdens ongeschiktheid',
    },
    companySizes: {
      under_20: 'Minder dan 20 werknemers',
      '20_or_more': '20 werknemers of meer',
      unknown: 'Bedrijfsgrootte onbekend',
    },
    regions: {
      wallonia: 'Wallonië (Le Forem)',
      brussels: 'Brussels Hoofdstedelijk Gewest (Actiris)',
      flanders: 'Vlaanderen (VDAB)',
      german_community: 'Duitstalige Gemeenschap (ADG)',
    },
    urgencies: {
      critical: 'Kritiek',
      important: 'Belangrijk',
      info: 'Informatie',
    },
    pastBadge: 'Verstreken datum — na te kijken',
    upcomingBadge: 'Komend',
    onEventBadge: 'Afhankelijk van gebeurtenis',
  },
  outOfScope: {
    self_employed: {
      reason:
        'v1 dekt enkel werknemers in de privésector. Zelfstandigen vallen onder een apart stelsel (aangiftetermijn van 7 kalenderdagen, KB van 20/07/1971).',
    },
    civil_servant_medex: {
      reason:
        'v1 dekt enkel werknemers in de privésector. Statutaire ambtenaren vallen onder Medex (elektronische verzending via Mult-eMediatt vanaf dag 1).',
    },
    work_accident_occupational_disease: {
      reason:
        'v1 dekt geen arbeidsongevallen of beroepsziekten; die vallen onder Fedris en de arbeidsongevallenverzekeraar.',
    },
    unemployed_from_start: {
      reason:
        'v1 richt zich op werknemers met een arbeidsovereenkomst bij aanvang. Was u al volledig werkloos op dag 1, dan bedraagt de aangiftetermijn 7 kalenderdagen.',
    },
  },
  milestones: {
    'M-R01-DECL': {
      title: 'Arbeidsongeschiktheid aangeven bij het ziekenfonds (eGAO / Mult-eMediatt)',
      discreetTitle: 'Persoonlijke administratieve termijn — stap 1',
      summary:
        'Een arbeidsongeschiktheid > 14 dagen moet tijdig worden aangegeven bij de adviserend arts van het ziekenfonds (14 kalenderdagen voor een arbeider, 28 kalenderdagen voor een bediende, dag 1 inbegrepen; verschuiving naar de 1e volgende werkdag in de zin van de wet van 26/12/2022 als de datum op een weekend of feestdag valt). Wettelijke uitzondering: tijdens een ziekenhuisopname geldt geen aangifteplicht, maar de aangifte moet onmiddellijk na ontslag volgen. Sinds 01/01/2026 verzendt uw huisarts het getuigschrift verplicht elektronisch via Mult-eMediatt.',
      sanctionSummary:
        'Vermindering met 10 % per dag uitkering tot en met de dag van aangifte (zondagen niet inbegrepen). Kwijtschelding mogelijk bij totaal verlies >= 25 EUR EN overmacht of laag gezinsinkomen (“behartigenswaardige gevallen”).',
      legalBasis:
        'Gecoörd. wet 14/07/1994, art. 86 & 100; Verordening 16/04/1997, art. 2 & 19 (werkdagverschuiving); Wet 26/12/2022 (werkdagen sociale zekerheid)',
      actionChecklist: [
        'Controleer de ontvangstbevestiging van Mult-eMediatt (eBox Burger of op papier).',
        'Bij ziekenhuisopname: doe de aangifte onmiddellijk na ontslag uit het ziekenhuis.',
        'Bij technische storing of een attest van een specialist: bezorg zelf tijdig het papieren getuigschrift.',
        'Bezorg steeds het aparte papieren attest aan uw werkgever (Mult-eMediatt verstuurt dat niet naar privéwerkgevers).',
      ],
      greyZoneNote:
        'Grijze zone G-04: de Mult-eMediatt-plicht vanaf 01/01/2026 geldt voor huisartsen; krijgt u een papieren attest van een specialist, dien het dan zelf in.',
    },
    'M-G08-INFO-SHEET': {
      title: 'Inlichtingenblad uitkeringen terugbezorgen aan het ziekenfonds',
      discreetTitle: 'Persoonlijke administratieve termijn — dossier vervolledigen',
      summary:
        'Zodra u het bericht of de brief van uw ziekenfonds ontvangt, vult u het inlichtingenblad in (rekeningnummer, gezinssituatie, werkgever). Zonder dit document start de uitbetaling niet.',
      sanctionSummary:
        'Volledige blokkering of vertraging van de uitbetaling zolang het administratieve dossier onvolledig is.',
      legalBasis: 'Administratieve procedure van de verzekeringsinstellingen (Gecoörd. wet 14/07/1994)',
      actionChecklist: [
        'Vul het formulier onmiddellijk na ontvangst in (op papier of via het online loket van uw ziekenfonds).',
        'Bewaar een kopie of bevestiging van verzending.',
      ],
      greyZoneNote:
        'Grijze zone G-08: de praktische terugzendtermijn verschilt per ziekenfonds; reageer zodra u de brief ontvangt.',
    },
    'M-R04-CERT-CAP': {
      title: 'Wettelijk plafond: maximaal 3 maanden per ziekenfondsattest',
      discreetTitle: 'Periodieke opvolging inplannen — verlenging',
      summary:
        'Sinds 01/01/2026 is elk getuigschrift van arbeidsongeschiktheid bestemd voor het ziekenfonds beperkt tot maximaal 3 maanden, ongeacht de ernst van de aandoening. Verlengbaar in schijven van maximaal 3 maanden.',
      sanctionSummary:
        'Technische blokkering bij elektronische verzending indien > 3 maanden. Bij vergeten verlenging vóór einddatum: risico op laattijdige aangifte (-10 %/dag).',
      legalBasis: 'RIZIV-maatregel van kracht sinds 01/01/2026 (persbericht 25/11/2025)',
      actionChecklist: [
        'Maak tijdig een afspraak bij uw arts vóór de einddatum van uw huidige attest.',
        'Controleer of de duur voor het ziekenfonds niet langer is dan 3 maanden.',
      ],
    },
    'M-R04-CERT-RENEW': {
      title: 'Einddatum van uw huidige medische attest (verlenging)',
      discreetTitle: 'Opvolgingsafspraak inplannen vóór vervaldatum',
      summary:
        'Uw huidige attest loopt op deze datum af. Raadpleeg uw behandelend arts vooraf indien verlenging nodig is (maximaal 3 maanden per schijf via Mult-eMediatt) om onderbreking van uitkeringen te vermijden.',
      sanctionSummary:
        'Bij laattijdige aangifte van een verlenging (> 7 kalenderdagen): vermindering met 10 % per dag voor de vertraagde periode.',
      legalBasis: 'RIZIV-maatregel 01/01/2026 (max. 3 maanden); Verordening 16/04/1997, art. 2',
      actionChecklist: [
        'Plan uw consultatie 7 tot 14 dagen vóór de einddatum van het attest.',
        'Controleer de elektronische verzending via Mult-eMediatt (of bezorg papier bij storing/specialist).',
        'Bezorg het nieuwe papieren attest aan uw werkgever indien het contract nog loopt.',
      ],
    },
    'M-R02-RELAPSE': {
      title: 'Herval: nieuwe termijn gewaarborgd loon van 8 weken',
      discreetTitle: 'Belangrijke informatie bij werkhervatting gevolgd door nieuwe afwezigheid',
      summary:
        'Sinds 01/01/2026 is de werkgever bij herval voor dezelfde aandoening binnen 8 weken na een eerdere periode met gewaarborgd loon (vroeger 14 dagen) geen nieuw gewaarborgd loon meer verschuldigd. Het RIZIV raadt aan om binnen 7 kalenderdagen opnieuw aangifte te doen bij het ziekenfonds, ook bij een korte periode.',
      sanctionSummary:
        'Geen uitkering of -10 % per dag bij laattijdige aangifte aan het ziekenfonds.',
      legalBasis: 'Wet 03/07/1978, art. 52 §2 & 73 §1 gewijzigd bij Wet 19/12/2025, art. 37–39',
      actionChecklist: [
        'Vraag bij herval binnen 8 weken aan uw arts om binnen 7 dagen aangifte te doen bij het ziekenfonds.',
      ],
      greyZoneNote:
        'Grijze zone G-11: vraag uw ziekenfonds of de huisarts bij een kort herval <= 14 dagen verplicht Mult-eMediatt gebruikt.',
    },
    'M-R12-W8-POTENTIAL': {
      title: 'Week 8: inschatting van het arbeidspotentieel (arbeidsgeneeskunde)',
      discreetTitle: 'Administratieve stap — extern contactpunt',
      summary:
        'Na 8 weken ongeschiktheid moet de werkgever uw “arbeidspotentieel” laten inschatten door de preventieadviseur-arbeidsarts (of diens verpleegkundige).',
      sanctionSummary:
        'Uitnodigingen van de arbeidsarts voor een re-integratiebeoordeling gebeuren per aangetekende brief: 2e/3e ongewettigde afwezigheid = volledige stopzetting (100 %) van de RIZIV-uitkeringen.',
      legalBasis: 'KB 17/12/2025 (Re-integratie 3.0 / RIT 3.0); Wet 19/12/2025, art. 2',
      actionChecklist: [
        'Volg aangetekende brieven van de externe preventiedienst nauwgezet op.',
        'Bij verhindering: verwittig onmiddellijk en bezorg een medisch of niet-medisch attest.',
      ],
    },
    'M-R06-W10-QUEST': {
      title: 'Week 10: vragenlijst “Terug Naar Werk” terugsturen',
      discreetTitle: 'Formulier invullen en terugsturen binnen 2 weken',
      summary:
        'Indicatief rond week 10 (venster W+10 tot W+12) stuurt de adviserend arts een vragenlijst (tenzij vrijstelling: ernstige pathologie, lopend re-integratietraject of Route B, toegelaten werk of nabij pensioen). De wettelijke termijn van 2 weken loopt vanaf de effectieve ontvangst van de brief.',
      sanctionSummary:
        'Zonder antwoord binnen 2 weken na ontvangst neemt de Terug Naar Werk-coördinator contact op en kan een verplicht fysiek contact volgen (herhaalde ongewettigde afwezigheid = 100 % stopzetting).',
      legalBasis: 'KB 03/07/1996, art. 215decies (gewijzigd bij KB 03/09/2026)',
      actionChecklist: [
        'Vul de vragenlijst in en stuur ze terug binnen 2 weken na effectieve ontvangst van de brief.',
        'Vraag zo nodig ondersteuning aan de Terug Naar Werk-coördinator of een sociaal assistent.',
      ],
    },
    'M-R07-M4-EVAL': {
      title: 'Einde 4e maand: fysiek contact & 1e inschatting arbeidspotentieel',
      discreetTitle: 'Periodieke opvolgingsafspraak inplannen',
      summary:
        'Uiterlijk op de laatste dag van de 4e maand vindt een fysiek contact plaats met de adviserend arts of een medewerker van het multidisciplinair team (tenzij vrijstelling) voor evaluatie en indeling van het arbeidspotentieel in 4 categorieën.',
      sanctionSummary:
        'Bij uitnodiging voor dit fysiek contact: 1e ongewettigde afwezigheid = aangetekende waarschuwing; 2e/3e ongewettigde afwezigheid = volledige stopzetting (100 %) van de uitkeringen.',
      legalBasis: 'KB 03/07/1996, art. 215decies/1 & 215decies/2; art. 215octiesdecies',
      actionChecklist: [
        'Verzamel recente medische verslagen met uw behandelend arts.',
        'Ga naar de afspraak of rechtvaardig een eventuele afwezigheid zo snel mogelijk.',
      ],
    },
    'M-R08-M6-COORD': {
      title: 'Uiterlijk in de 6e maand: 1e contact Terug Naar Werk-coördinator',
      discreetTitle: 'Oriëntatiegesprek na te leven',
      summary:
        'Bij indeling in categorie 4 (hervatting mogelijk na aanpassing/begeleiding) vindt het eerste contactmoment met de Terug Naar Werk-coördinator van uw ziekenfonds uiterlijk plaats tijdens de 6e maand.',
      sanctionSummary:
        '1e ongewettigde afwezigheid = aangetekende brief + nieuwe datum binnen 1 maand; 2e/3e ongewettigde afwezigheid = vermindering met 10 % van de daguitkering (sinds 01/03/2026).',
      legalBasis: 'Wet 19/12/2025, art. 2 & 7; KB 23/01/2026, art. 7 & 12; KB 03/07/1996, art. 215undecies & 215octiesdecies',
      actionChecklist: [
        'Bied u aan op het eerste contactmoment of vraag vooraf schriftelijk en gemotiveerd uitstel aan.',
      ],
      greyZoneNote:
        'Grijze zone G-01: de burgerpagina van het RIZIV vermeldt nog 2,5 %, maar de wet van 19/12/2025 en het KB van 23/01/2026 passen sinds 01/03/2026 10 % toe.',
    },
    'M-R12-M6-REINT': {
      title: 'Uiterlijk na 6 maanden: formeel re-integratietraject werkgever',
      discreetTitle: 'Opvolgingstermijn werkgever — op te volgen',
      summary:
        'Als uw werkgever minstens 20 werknemers tewerkstelt en de arbeidsarts arbeidspotentieel vaststelt, moet de werkgever uiterlijk 6 maanden na het begin van de ongeschiktheid een formeel re-integratietraject opstarten (voor periodes vanaf 01/01/2026).',
      sanctionSummary:
        'Bij aangetekende uitnodiging door de arbeidsarts: 2e/3e ongewettigde afwezigheid = volledige stopzetting (100 %) van de RIZIV-uitkeringen.',
      legalBasis: 'Wet 19/12/2025, art. 44 (Sociaal Strafwetboek, art. 127/1); KB 17/12/2025',
      actionChecklist: [
        'Reageer steeds op aangetekende uitnodigingen van de arbeidsarts.',
        'Laat u bijstaan door een vakbondsafgevaardigde of sociaal assistent indien een traject start.',
      ],
    },
    'M-R12-M6-FMM': {
      title: 'Vanaf 6 ononderbroken maanden: drempel “medische overmacht”',
      discreetTitle: 'Contractuele mijlpaal (6 maanden)',
      summary:
        'Sinds 01/01/2026 is de wachttijd van ononderbroken arbeidsongeschiktheid voor de bijzondere procedure van medische overmacht verlaagd van 9 maanden naar 6 maanden.',
      sanctionSummary:
        'Mogelijk einde van de arbeidsovereenkomst zonder opzegging of verbrekingsvergoeding na vaststelling van definitieve ongeschiktheid; toegang tot het Terug Naar Werk-Fonds (voucher 1.800 EUR) en inschrijvingsplicht bij voldoende arbeidspotentieel.',
      legalBasis: 'Wet 03/07/1978, art. 34 gewijzigd bij Wet 19/12/2025, art. 35–36; KB 17/12/2025, art. 14',
      actionChecklist: [
        'Onderteken geen document tot beëindiging van het contract zonder vakbonds- of juridisch advies.',
        'Controleer bij medische overmacht uw recht op de voucher van het Terug Naar Werk-Fonds (1.800 EUR).',
      ],
    },
    'M-R07-M7-EVAL': {
      title: '7e maand: herevaluatie & bevoegdheid van de GRI',
      discreetTitle: 'Periodieke opvolgingsstap (7e maand)',
      summary:
        'In de loop van de 7e maand volgt een fysiek contact ter evaluatie (tenzij vrijstelling: lopend TNW-traject, toegelaten werk, ernstige pathologie). Vanaf de 7e maand kan ook de Geneeskundige raad voor invaliditeit (GRI) van het RIZIV beslissen.',
      sanctionSummary:
        'Ongewettigde afwezigheid op medische oproepingen leidt tot schorsing en definitief verlies na 60 kalenderdagen zonder contact met de GRI.',
      legalBasis: 'KB 03/07/1996, art. 215decies/3; RIZIV-pagina medische controle',
      actionChecklist: [
        'Breng recente verslagen van uw specialisten mee.',
        'Spontaan contact met de gewestelijke tewerkstellingsdienst (Route C) is mogelijk vanaf dag 1 van de 7e maand.',
      ],
    },
    'M-R07-M11-INV-PREP': {
      title: '11e maand: voorbereidende evaluatie voor overgang naar invaliditeit',
      discreetTitle: 'Periodieke opvolgingsstap (11e maand)',
      summary:
        'In de loop van de 11e maand vindt een fysiek contact met de adviserend arts of het multidisciplinair team plaats ter voorbereiding van het voorstel tot invaliditeit aan de GRI.',
      sanctionSummary:
        'Ongewettigde afwezigheid: schorsing of stopzetting van de uitkeringen.',
      legalBasis: 'KB 03/07/1996, art. 215decies/4',
      actionChecklist: [
        'Bespreek de evolutie met uw behandelend arts vóór het gesprek in de 11e maand.',
        'Controleer of uw gezinssituatie correct is doorgegeven aan het ziekenfonds (bepaalt het invaliditeitspercentage).',
      ],
    },
    'M-R11-M12-INV-START': {
      title: 'Einde 12e maand: overgang naar invaliditeit (> 1 jaar)',
      discreetTitle: 'Overgang naar nieuwe administratieve fase (12 maanden)',
      summary:
        'Na 1 jaar primaire ongeschiktheid (60 % van het begrensde brutoloon) gaat u over naar invaliditeit op beslissing van de GRI (RIZIV). Het percentage hangt af van uw gezinssituatie: 65 % (gezinslast), 55 % (alleenstaande) of 40 % (samenwonende).',
      sanctionSummary:
        'Niet-gemelde wijzigingen in gezinssituatie of gezinsinkomen kunnen leiden tot verlaging of terugvordering van uitkeringen.',
      legalBasis: 'Gecoörd. wet 14/07/1994, art. 93; KB 03/07/1996, art. 212–215',
      actionChecklist: [
        'Meld elke wijziging in gezinssamenstelling of inkomsten onmiddellijk aan uw ziekenfonds.',
      ],
    },
    'M-G05-INV-CERT': {
      title: 'Medische attesten tijdens invaliditeit: na te vragen bij uw arts',
      discreetTitle: 'Periodieke opvolging — punt om na te vragen',
      summary:
        'Wanneer uw invaliditeit al door de GRI is erkend voor een bepaalde periode, geldt sinds 01/01/2026 het plafond van maximaal 3 maanden voor attesten aan het ziekenfonds. Voorzichtigheidshalve maakt deze tool tijdens erkende invaliditeit geen automatische kwartaalherinneringen aan zolang de afstemming met de GRI-beslissingen niet bevestigd is.',
      sanctionSummary:
        'Vraag bij uw huisarts of ziekenfonds na of tussentijdse attesten van 3 maanden verwacht worden tijdens de lopende GRI-periode.',
      legalBasis: 'RIZIV-maatregel 01/01/2026; KB 03/07/1996, art. 215decies/5',
      actionChecklist: [
        'Bevestig met uw huisarts of ziekenfonds of een tussentijds attest vereist is vóór uw volgende GRI-einddatum.',
      ],
      greyZoneNote:
        'Grijze zone G-05: wacht op praktijkbevestiging door een huisarts.',
    },
    'M-R11-CMI-RENEW': {
      title: 'Voorlaatste maand van de GRI-periode: verplicht fysiek contact',
      discreetTitle: 'Periodieke opvolgingsafspraak (venster)',
      summary:
        'In de voorlaatste maand vóór het verstrijken van elke door de GRI erkende invaliditeitsperiode vindt een verplicht fysiek contact plaats voor een eventuele verlenging.',
      sanctionSummary:
        'Ongewettigde afwezigheid: schorsing van uitkeringen en definitieve stopzetting na 60 dagen zonder contact.',
      legalBasis: 'KB 03/07/1996, art. 215decies/5',
      actionChecklist: [
        'Stel vóór deze periode een actueel medisch dossier samen met uw huisarts en specialisten.',
      ],
    },
    'M-R11-CMI-END': {
      title: 'Einde van de door de GRI erkende invaliditeitsperiode',
      discreetTitle: 'Belangrijke administratieve vervaldatum',
      summary:
        'Einddatum van uw huidige erkenning door de Geneeskundige raad voor invaliditeit (GRI). Vóór deze datum moet een verlengingsbeslissing genomen zijn.',
      sanctionSummary:
        'Stopzetting van de uitbetaling indien de erkenning niet wordt verlengd.',
      legalBasis: 'KB 03/07/1996, art. 189–192 & 215decies/5',
      actionChecklist: [
        'Controleer de ontvangst van de nieuwe GRI-beslissing vóór deze datum.',
        'Bij betwisting van een eindebeslissing: dien binnen 3 maanden beroep in (zie R-14).',
      ],
    },
    'M-R11-CMI-GENERAL': {
      title: 'Periodieke herbeoordeling invaliditeit (GRI / adviserend arts)',
      discreetTitle: 'Periodieke opvolging anticiperen',
      summary:
        'Zonder ingevulde GRI-einddatum geldt als vaste regel dat er in de voorlaatste maand vóór het einde van elke GRI-periode een fysiek contact plaatsvindt, en dat het arbeidspotentieel op elk moment opnieuw kan worden geëvalueerd (KB 03/09/2026).',
      sanctionSummary:
        'Ongewettigde afwezigheid op oproepingen: schorsing, en definitieve beëindiging na 60 kalenderdagen zonder contact met de GRI.',
      legalBasis: 'KB 03/07/1996, art. 215decies/5 & 215decies/6',
      actionChecklist: [
        'Zoek de exacte einddatum van uw erkende periode op uw GRI-beslissing op.',
        'Houd uw medisch dossier en gezinssituatie actueel.',
      ],
    },
    'M-R10-CMI-CONTROL': {
      title: 'Verplichte oproepingen voor medische controle (GRI / RIZIV)',
      discreetTitle: 'Aanwezigheidsregel bij officiële afspraken',
      summary:
        'Aanwezigheid op de medische controle van het RIZIV in een regionaal onderzoekscentrum is verplicht. Bent u verhinderd, neem dan zo snel mogelijk contact op met het Medisch Secretariaat van de GRI (nummer op de oproeping) met een attest.',
      sanctionSummary:
        'Ongewettigde afwezigheid = onmiddellijke schorsing van uitkeringen per aangetekende brief. Neemt u niet binnen 60 kalenderdagen na de gemiste controle contact op met de GRI, dan beëindigt de GRI uw invaliditeit definitief.',
      legalBasis: 'Officiële RIZIV-pagina “Medische controle”',
      actionChecklist: [
        'Breng uw identiteitskaart en alle nuttige medische verslagen mee.',
        'Bij gemiste controle: bel het Medisch Secretariaat van de GRI onmiddellijk, zeker binnen 60 kalenderdagen.',
      ],
    },
    'M-R10-CONVOC': {
      title: 'Geplande medische of re-integratie-oproeping',
      discreetTitle: 'Verplichte officiële afspraak',
      summary:
        'U hebt een oproeping op deze datum ingevoerd. Bied u aan met uw identiteitskaart en recente medische verslagen, of verwittig en motiveer elke verhindering onmiddellijk schriftelijk.',
      sanctionSummary:
        'Naargelang de oproepende instantie: vermindering met 10 % (TNW-coördinator / gewestelijke dienst), volledige stopzetting 100 % (adviserend arts / arbeidsarts na waarschuwing), of schorsing + definitief verlies na 60 dagen (GRI).',
      legalBasis: 'Wet 14/07/1994, art. 100 §1/4; KB 03/07/1996, art. 215octiesdecies; RIZIV GRI',
      actionChecklist: [
        'Controleer op de uitnodiging welke instantie u oproept (GRI, adviserend arts, TNW-coördinator, arbeidsarts of gewestelijke dienst).',
        'Bezorg bij medische of niet-medische verhindering vóór de afspraak een schriftelijk bewijs.',
      ],
    },
    'M-R09-REGIONAL': {
      title: 'Contract beëindigd: verplichte inschrijving gewestelijke dienst',
      discreetTitle: 'Verplichte inschrijvingsstap (termijn 14 dagen)',
      summary:
        'Wanneer uw arbeidsovereenkomst beëindigd is en de adviserend arts uw arbeidspotentieel voldoende acht, ontvangt u een aangetekende doorverwijzingsbrief. U moet zich inschrijven bij de bevoegde gewestelijke dienst (VDAB, Actiris, Forem of ADG) binnen de in die brief meegedeelde termijn van minstens 14 kalenderdagen, en binnen +7 kalenderdagen het inschrijvingsbewijs aan uw ziekenfonds bezorgen (weerlegbaar vermoeden van niet-inschrijving bij gebrek aan bewijs).',
      sanctionSummary:
        'Bij gebrek aan tijdige inschrijving of bewijs volgt een 2e aangetekende brief (nieuwe termijn). Blijft inschrijving of medewerking uit zonder geldige reden (medische en niet-medische rechtvaardigingen aanvaard; specifieke bescherming bij moederschapsrust): uitsluitend vermindering met 10 % van de daguitkering (geen 100 % stopzetting op deze grond) tot de effectieve inschrijving of het contact.',
      legalBasis:
        'Gecoörd. wet 14/07/1994, art. 100 §1/4 (gewijzigd bij Wet 22/02/2026); KB 06/04/2026, §§ 2/2, 2/3 & 4 (BS 15/04/2026, van kracht 01/06/2026)',
      actionChecklist: [
        'Schrijf u in bij de bevoegde gewestelijke dienst binnen de in de 1e aangetekende brief vermelde termijn (minstens 14 dagen).',
        'Bezorg het inschrijvingsbewijs binnen +7 kalenderdagen aan uw ziekenfonds.',
        'Bezorg bij verhindering (medische reden, niet-medische reden of moederschapsrust) onmiddellijk een schriftelijk bewijs.',
      ],
    },
    'M-R13-ADAPTED-DEADLINE': {
      title: 'Uiterste datum aanvraag aangepast werk (gedeeltelijke hervatting)',
      discreetTitle: 'Verplichte voorafgaande termijn',
      summary:
        'De aangifte en aanvraag tot toelating bij de adviserend arts moeten uw ziekenfonds bereiken uiterlijk op de 1e werkdag die onmiddellijk voorafgaat aan de hervatting (berekend rekening houdend met Belgische feestdagen).',
      sanctionSummary:
        'Werken zonder voorafgaande toelating leidt tot een medisch onderzoek binnen 30 werkdagen en mogelijke terugvordering of vermindering van uitkeringen (art. 101).',
      legalBasis: 'KB 03/07/1996, art. 230 & 245decies; RIZIV-pagina aangepast werk',
      actionChecklist: [
        'Bezorg het formulier aangepast werk tegen ontvangstbewijs uiterlijk op deze datum.',
        'Invloed op uitkering: geen vermindering tot 20 % (1/5 tijd); daarboven vermindering met het percentage boven 20 %.',
      ],
    },
    'M-R13-ADAPTED-INFO': {
      title: 'Aangepast werk hervatten: voorafgaande toelating verplicht',
      discreetTitle: 'Voorafgaande regel bij gedeeltelijke hervatting',
      summary:
        'Overweegt u een progressieve of aangepaste hervatting, dien dan de aanvraag in bij uw ziekenfonds uiterlijk op de 1e werkdag vóór de start. Sinds 01/01/2026 is de neutralisatie van het gewaarborgd loon uitgebreid tot de volledige duur van de toegelaten gedeeltelijke hervatting.',
      sanctionSummary:
        'Ongeoorloofde werkhervatting = medisch onderzoek binnen 30 werkdagen en mogelijke terugvordering/vermindering (art. 101).',
      legalBasis: 'KB 03/07/1996, art. 230 & 245decies; Wet 19/12/2025, art. 40–42',
      actionChecklist: [
        'Hervat nooit — zelfs niet enkele uren — zonder het formulier uiterlijk de voorgaande werkdag in te dienen.',
      ],
    },
    'M-R14-RETURN-APPEAL': {
      title: 'Spontane hervatting (8 dagen) & beroep Arbeidsrechtbank (3 maanden)',
      discreetTitle: 'Regels bij afsluiting of betwisting',
      summary:
        'Hervat u spontaan het werk, verwittig dan uw ziekenfonds schriftelijk binnen 8 kalenderdagen. Beëindigt het ziekenfonds of de GRI uw erkenning en gaat u niet akkoord, dan hebt u 3 maanden om beroep in te stellen bij de Arbeidsrechtbank (en schrijft u zich meteen in als werkzoekende voor voorlopige werkloosheidsuitkeringen).',
      sanctionSummary:
        'Verval van beroep na 3 maanden; verlies van voorlopige inkomsten zonder onmiddellijke inschrijving als werkzoekende.',
      legalBasis: 'Officiële RIZIV-pagina’s “Spontane hervatting” & “Einde van uw arbeidsongeschiktheid”',
      actionChecklist: [
        'Spontane hervatting: bezorg het formulier binnen 8 kalenderdagen.',
        'Betwisting: contacteer vakbond of advocaat en schrijf u meteen in voor voorlopige werkloosheidsuitkeringen.',
      ],
    },
    'M-R15-TRAVEL': {
      title: 'Vakantie of verblijf in het buitenland: melden of toelating vragen',
      discreetTitle: 'Voorafgaande formaliteit vóór elk verblijf in het buitenland',
      summary:
        'Binnen de EU, EER of Zwitserland: geen voorafgaande toelating van de adviserend arts nodig, maar u moet de Dienst Uitkeringen van uw ziekenfonds vooraf verwittigen. Buiten de EU/EER/Zwitserland: voorafgaande toelating van de adviserend arts verplicht.',
      sanctionSummary:
        'Risico op gemiste controle tijdens niet-gemeld verblijf (schorsing / verlies na 60 dagen) of verlies van uitkeringen buiten de EER zonder akkoord.',
      legalBasis: 'Officiële RIZIV-pagina’s “Medische controle” & “Vakantie in de EER of Zwitserland”',
      actionChecklist: [
        'Geef uw exacte verblijfsdata vóór vertrek door aan uw ziekenfonds.',
      ],
    },
    'M-R05-DMG': {
      title: 'Controleer uw Globaal Medisch Dossier (GMD) bij uw huisarts',
      discreetTitle: 'Administratieve controle bij uw vaste contactpersoon',
      summary:
        'Ga na of uw GMD geopend is bij uw vaste huisarts. Dat is gratis, verbetert de terugbetaling en bereidt de verplichting uit TNW II voor (die attesten koppelt aan toegang tot het GMD).',
      sanctionSummary:
        `Geen sanctie op uitkeringen op ${RULES_VERIFIED_DISPLAY} (geldend recht), maar sterk aanbevolen ter voorbereiding op TNW II.`,
      legalBasis: 'RIZIV-campagne GMD van 30/10/2026',
      actionChecklist: [
        'Controleer via MijnGezondheid.be of bij uw arts welke huisarts uw GMD beheert.',
      ],
    },
    'M-R16-FONDS-REAT': {
      title: 'Terug Naar Werk-Fonds: voucher tot 1.800 EUR',
      discreetTitle: 'Beschikbare ondersteuning voor heroriëntering (> 1 jaar of einde contract)',
      summary:
        'Bij meer dan 1 jaar arbeidsongeschiktheid (of na ontslag wegens medische overmacht) kunt u bij het RIZIV een eenmalige voucher tot 1.800 EUR aanvragen voor gespecialiseerde loopbaanbegeleiding of coaching. Let op: sinds 01/01/2026 geldt hiervoor geen automatisch wettelijk vermoeden van arbeidsongeschiktheid meer.',
      sanctionSummary:
        'Vrijwillige ondersteuning (let op de opheffing van automatische wettelijke vermoedens sinds 01/01/2026).',
      legalBasis: 'Wet 19/12/2025, art. 8–10; RIZIV-pagina Terug Naar Werk-Fonds',
      actionChecklist: [
        'Raadpleeg de lijst van erkende dienstverleners op de website van het RIZIV indien u begeleiding wenst.',
      ],
    },
  },
  reat2: {
    sectionTitle: 'Hervorming “TNW II” (4e golf) — Goedgekeurd in de Kamer (20/11/2026), wacht op Belgisch Staatsblad',
    sectionNotice:
      `Deze maatregelen zijn door de Kamer goedgekeurd in de nacht van 19 op 20 november 2026, maar zijn op ${RULES_VERIFIED_DISPLAY} nog niet gepubliceerd in het Belgisch Staatsblad en vereisen nog uitvoeringsbesluiten. Ze genereren dus nog geen termijnen of sanctiemeldingen in uw v1-kalender.`,
    items: [
      {
        id: 'R-FUT-01',
        title: 'Jaarlijks medisch bezoek en nieuw attest verplicht bij invaliditeit (> 1 jaar)',
        summary:
          'Minstens 1 keer per jaar langsgaan bij de behandelend arts voor een nieuw attest (max. 1 jaar) op straffe van schorsing, behalve voor specifieke ernstige aandoeningen tot aan het pensioen (nog vast te leggen bij KB).',
      },
      {
        id: 'R-FUT-02',
        title: 'Verplichte koppeling met het Globaal Medisch Dossier (GMD)',
        summary:
          'Een huisarts zal in principe enkel nog een attest voor de adviserend arts mogen afleveren bij toegang tot het GMD (behalve wachtdienst, spoed, groepspraktijk of overmacht).',
      },
      {
        id: 'R-FUT-03',
        title: 'Eerste huisartsattest beperkt tot maximaal 3 weken',
        summary:
          'Het ontwerp van uitvoeringsbesluit beperkt het eerste attest van de huisarts tot 3 weken (in plaats van 3 maanden).',
      },
      {
        id: 'R-FUT-04',
        title: 'Aanvullende medische gegevens na 6 weken (codes F, M, Z73.0)',
        summary:
          'Voor psychische stoornissen (F), musculoskeletale aandoeningen (M) en burn-out (Z73.0) moet de huisarts na 6 weken bijgewerkte informatie van andere zorgverleners toevoegen.',
      },
      {
        id: 'R-FUT-05',
        title: 'Herbeoordeling van ~218.000 dossiers (tegen 2029), Fit Note (2027) & DGEC-boetes',
        summary:
          'Stelselmatige oproeping door de ziekenfondsen tegen 2029; Fit Note gepland voor 2027; administratieve geldboetes bij frauduleuze attesten (3.500 EUR/attest, plafond 28.000 EUR).',
      },
      {
        id: 'R-FUT-06',
        title: 'TNW-Fonds vanaf 7e maand & werkhervattingspremie naar 3.000 EUR',
        summary:
          'Toegang tot het TNW-Fonds vanaf de 7e maand primaire ongeschiktheid (streefdatum 2027) en verhoging van de werkgeverspremie van 1.725 EUR naar 3.000 EUR (voorzien vanaf 01/11/2026).',
      },
    ],
  },
  exports: {
    ics: {
      calendarName: 'Administratieve opvolging — maladelongueduree.be',
      discreetCalendarName: 'Persoonlijke agenda — Herinneringen',
      filename: 'opvolging-maladelongueduree.ics',
      discreetFilename: 'persoonlijke-herinneringen.ics',
      discreetDescription:
        'Persoonlijke administratieve termijn. Raadpleeg uw afgedrukte of bewaarde overzichtsfiche.',
      sanctionLabel: 'Risico / Sanctie',
      legalBasisLabel: 'Wettelijke basis',
      actionsLabel: 'Acties',
      sourcesLabel: `Officiële bronnen (geverifieerd ${RULES_VERIFIED_DISPLAY})`,
      alarmDescription: 'Herinnering administratieve termijn (zie details in afspraak)',
      discreetAlarmDescription: 'Herinnering persoonlijke termijn',
    },
    pdf: {
      title: 'Wat te doen en wanneer — Overzichtsfiche',
      subtitle: 'Werknemers in de privésector bij arbeidsongeschiktheid (> 14 d) of invaliditeit (> 1 jaar)',
      roleNoteCaregiver: 'Fiche opgesteld om een naaste te begeleiden (zonder naam of rijksregisternummer).',
      roleNoteProfessional: 'Informatieve patiëntenfiche overhandigd door een zorgverlener of sociaal assistent — zonder persoonsgegevens.',
      caregiverBoxTitle: 'Praktische aandachtspunten voor de mantelzorger / naaste',
      caregiverBoxItems: [
        'eBox Burger & volmacht ziekenfonds: controleer samen de ontvangstbevestiging van Mult-eMediatt (eBox) en vraag indien nodig een volmacht aan bij het ziekenfonds.',
        'Ziekenhuisopname (R-01): tijdens een opname geldt geen aangifteplicht bij het ziekenfonds, maar de aangifte moet onmiddellijk na ontslag gebeuren.',
        'Medische controle GRI (R-10): u mag uw naaste begeleiden als vertrouwenspersoon (met uitdrukkelijk akkoord, zonder de controle te hinderen). Bij gemiste controle: binnen 60 kalenderdagen contact opnemen met het Medisch Secretariaat van de GRI.',
      ],
      filename: 'wat-te-doen-en-wanneer-maladelongueduree.pdf',
      discreetFilename: 'persoonlijke-herinneringen.pdf',
      preValidationWarning:
        'WAARSCHUWING: versie in praktijkvalidatie (huisarts & sociaal assistent). Controleer altijd uw officiële brieven.',
      softExpiryWarning: `WAARSCHUWING: de regelgevende basis dateert van ${RULES_VERIFIED_DISPLAY} (herziening voorzien vóór ${RULES_SOFT_REVIEW_BY}). Controleer of er nieuwe koninklijke besluiten in het Belgisch Staatsblad zijn verschenen.`,
      missingWorkerCategoryWarning:
        'Let op: werknemerscategorie (arbeider of bediende) niet opgegeven — de wettelijke eerste aangiftetermijn (14 of 28 dagen) wordt nog berekend.',
      disclaimerBox:
        'Informatief document lokaal aangemaakt in uw browser (geen gegevens verzonden of opgeslagen). Vervangt geen medisch advies of advies van uw ziekenfonds.',
      consentAttestationStamp: {
        patient:
          'Informatieve kennisgeving ({date}, as_of {verifiedDate}): fiche lokaal gegenereerd door de gebruiker na lezing van de vrijwaringsclausule. Louter informatieve burgertool zonder juridische garantie; enkel uw officiële brieven en het Belgisch Staatsblad zijn rechtsgeldig.',
        caregiver:
          'Kennisgeving voor een naaste ({date}, as_of {verifiedDate}): de mantelzorger/naaste heeft vóór het aanmaken kennisgenomen van de vrijwaringsclausule. Louter informatief document voor de betrokkene; enkel officiële brieven en het Belgisch Staatsblad zijn rechtsgeldig.',
        professional:
          'Kennisgeving overhandigd door een zorgverlener of sociaal assistent ({date}, as_of {verifiedDate}): fiche aangemaakt door een professional na lezing van de vrijwaringsclausule. Louter informatief document voor de patiënt; enkel officiële brieven en het Belgisch Staatsblad zijn rechtsgeldig.',
      },
      profileSectionTitle: 'Ingevoerde situatie (anoniem)',
      profileStatusLabel: 'Statuut',
      profileCategoryLabel: 'Categorie',
      profileStageLabel: 'Fase',
      profileContractLabel: 'Contract',
      profileCompanySizeLabel: 'Bedrijfsgrootte',
      profileRegionLabel: 'Gewest / Gemeenschap',
      profileStartDateLabel: 'Startdatum ongeschiktheid',
      profileCmiEndDateLabel: 'Einddatum GRI-periode',
      profileCertEndLabel: 'Einddatum huidig attest',
      profileConvocationLabel: 'Geplande oproeping',
      profileAdaptedWorkLabel: 'Start aangepast werk',
      profileRegionalReferralLabel: 'Datum doorverwijzing gewest',
      datedSectionTitle: '1. Kalender met gedateerde stappen',
      pendingSectionTitle: '1 bis. Stappen in afwachting van verduidelijking (datum of categorie ontbreekt)',
      permanentSectionTitle: '2. Vaste regels en aandachtspunten bij gebeurtenissen',
      reat2SectionTitle: '3. Hervorming TNW II (gestemd 20/11/2026 — nog niet in het Staatsblad)',
      noDatedMilestones: 'Geen gedateerde stappen berekend voor deze configuratie.',
      dateLabel: 'Termijn',
      windowLabel: 'Periode',
      actionsLabel: 'Te doen',
      sanctionLabel: 'Sanctie / Risico',
      legalBasisLabel: 'Wettelijke basis',
      sourcesLabel: 'Officiële bronnen',
      footerBrand: 'maladelongueduree.be — 100 % lokaal',
      generatedOnLabel: 'Aangemaakt op',
      verifiedOnLabel: `Stand regelgeving (as_of): ${RULES_VERIFIED_DISPLAY}`,
      pageLabel: 'Pagina',
    },
  },
  seo: {
    title: 'maladelongueduree.be — Overzicht RIZIV-termijnen, ziekenfonds en TNW 2026',
    description:
      'Gratis, anoniem en 100 % lokaal Belgisch burgerhulpmiddel voor uw officiële termijnen bij arbeidsongeschiktheid (> 14 dagen) of invaliditeit (> 1 jaar): .ics-kalender en PDF-overzicht.',
    aboutTitle: 'Over deze tool, gecodeerde bronnen & vrijwaring — maladelongueduree.be',
    aboutDescription:
      'Officiële Belgische bronnen (Belgisch Staatsblad / Justel, RIZIV, FOD WASO, VDAB, Actiris, Forem, ADG), methodologie, grijze zones en vrijwaringsclausule.',
    ogLocale: 'nl_BE',
  },
  ui: {
    skipToContent: 'Ga direct naar de hoofdinhoud',
    privacyBadge:
      'Uw antwoorden blijven 100 % lokaal: er worden geen gegevens verzonden of opgeslagen (enkel werkgeheugen)',
    languageSwitcherLabel: 'Taalkeuze',
    resetButton: 'Opnieuw beginnen',
    stepProgress: 'Stap {current} van {total}',
    backButton: 'Terug',
    nextButton: 'Volgende',
    finishButton: 'Bekijk mijn overzicht en exports',
    editAnswersButton: 'Mijn antwoorden wijzigen',
    statusStep: {
      title: 'Wat was uw statuut bij de start van de arbeidsongeschiktheid?',
      helper:
        'Dit gratis hulpmiddel is gemaakt voor werknemers in de privésector in België (ongeschiktheid > 14 dagen of invaliditeit). Kies uw statuut om enkel de stappen te zien die voor u gelden.',
      descriptions: {
        private_employee: 'Arbeider of bediende met een privécontract (ook als het contract tijdens de ziekte eindigde).',
        self_employed: 'Zelfstandige in hoofdberoep, bijberoep of meewerkende echtgenoot.',
        civil_servant_medex: 'Statutair ambtenaar bij een overheidsdienst (federaal, gewestelijk, gemeentelijk, onderwijs…).',
        unemployed_from_start: 'U was al volledig werkloos op de 1e dag van uw ziekte.',
        work_accident_occupational_disease: 'Ongeschiktheid door een arbeidsongeval, ongeval op weg naar het werk of beroepsziekte.',
      },
      outOfScopeHeading: 'Dit statuut valt buiten de v1-doelgroep',
      outOfScopeSourcesLabel: 'Officiële links voor uw situatie:',
      outOfScopeBackButton: 'Een ander statuut kiezen',
      externalLinkNote: 'Officiële website — opent in een nieuw tabblad',
    },
    wizard: {
      stageTitle: 'Hoe lang bent u al arbeidsongeschikt?',
      stageHelper: 'Het 1e jaar valt onder primaire ongeschiktheid (ziekenfonds). Na 1 jaar gaat u over naar invaliditeit (GRI / RIZIV).',
      stageDescriptions: {
        primary_year_1: 'Minder dan 1 jaar sinds de start (aangiftetermijn, week 10, maand 4, 6, 7, 11).',
        invalidity_over_1y: 'Langer dan 1 jaar sinds de start (opvolging door de Geneeskundige raad voor invaliditeit — GRI).',
      },
      workerCategoryTitle: 'Wat is uw werknemersstatuut?',
      workerCategoryHelper: 'Dit bepaalt uw exacte wettelijke aangiftetermijn bij het ziekenfonds.',
      workerCategoryDescriptions: {
        blue_collar: 'Eerste aangiftetermijn: 14 kalenderdagen (dag 1 inbegrepen).',
        white_collar: 'Eerste aangiftetermijn: 28 kalenderdagen (dag 1 inbegrepen).',
      },
      contractTitle: 'Loopt uw arbeidsovereenkomst nog?',
      contractHelper: 'Als uw contract tijdens de ziekte eindigde, stoppen de werkgeversstappen maar kan een gewestelijke inschrijving verplicht zijn.',
      contractDescriptions: {
        active: 'U hebt nog een lopend arbeidscontract met uw werkgever.',
        ended: 'Ontslag, einde contract bepaalde duur of medische overmacht tijdens de ziekte.',
      },
      companySizeTitle: 'Ongeveer hoeveel werknemers telt uw bedrijf? (optioneel)',
      companySizeHelper: 'Werkgevers met 20 werknemers of meer moeten uiterlijk na 6 maanden een formeel re-integratietraject opstarten (periodes vanaf 01/01/2026).',
      regionTitle: 'Uw gewest of gemeenschap (optioneel)',
      regionHelper: 'Toont meteen de juiste officiële link naar uw gewestelijke tewerkstellingsdienst.',
      regionOptionalOption: 'Niet opgeven (alle gewestelijke diensten tonen)',
      datesPrimaryTitle: 'Wat is de startdatum van uw arbeidsongeschiktheid?',
      datesPrimaryHelper: 'Wij berekenen uw exacte termijnen rekening houdend met weekends en de 10 Belgische wettelijke feestdagen.',
      datesPrimaryLabel: '1e dag van arbeidsongeschiktheid',
      datesPrimarySkip: 'Ik ken de exacte datum nog niet (schema zonder data bekijken)',
      datesPrimaryOverYearWarning:
        'Let op: deze datum ligt meer dan 1 jaar terug. Bent u onafgebroken langer dan 1 jaar arbeidsongeschikt, dan zit u wellicht al in invaliditeit (> 1 jaar).',
      datesInvalidityTitle: 'Einddatum van uw erkende GRI-periode (optioneel)',
      datesInvalidityHelper: 'Staat er een einddatum op uw GRI-beslissing, dan berekenen wij de voorlaatste maand voor de verplichte herbeoordeling.',
      datesInvalidityLabel: 'Einddatum op de GRI-beslissing',
      datesInvaliditySkip: 'Deze datum overslaan (algemene GRI-regels tonen)',
    },
    summary: {
      title: 'Uw persoonlijk overzicht “Wat te doen en wanneer”',
      subtitle: 'Klik op elke stap voor concrete acties, sanctierisico’s en officiële links.',
      profileSummaryLabel: 'Uw ingevoerde situatie (enkel in het werkgeheugen)',
      optionalDatesToggle: 'Extra data toevoegen (huidig attest, oproeping, aangepast werk…)',
      optionalDatesHelper: 'Deze data zijn volledig optioneel en blijven enkel lokaal in het werkgeheugen.',
      currentCertEndLabel: 'Einddatum van uw huidige medische attest',
      convocationLabel: 'Datum van een reeds ontvangen oproeping (adviserend arts, GRI, TNW…)',
      adaptedWorkLabel: 'Geplande startdatum aangepast werk (gedeeltelijke hervatting)',
      regionalReferralLabel: 'Datum van de 1e aangetekende doorverwijzingsbrief naar VDAB / Actiris / Forem / ADG (termijn ≥ 14 d + 7 d bewijs)',
      clearDateButton: 'Wissen',
    },
    timeline: {
      previewTitle: 'Live voorbeeld van uw schema',
      fullTitle: 'Uw tijdlijn en verplichtingen',
      mobileDrawerShow: 'Bekijk mijn live schema ({count} punten)',
      mobileDrawerHide: 'Schema verbergen',
      emptyBeforeStage: 'Beantwoord de eerste vragen om uw persoonlijke stappen en termijnen te zien verschijnen.',
      clickHint: 'Tik op een kaart voor acties, sancties en officiële bronnen.',
      datedSection: 'Gedateerde stappen (chronologisch)',
      pendingSection: 'Belangrijke stappen (wachten op uw startdatum of categorie)',
      permanentSection: 'Vaste regels en reflexen bij gebeurtenissen',
      pendingBadge: 'Datum te berekenen',
      ongoingBadge: 'Lopende periode',
      windowRange: 'Van {start} tot {end}',
      windowFrom: 'Vanaf {start}',
    },
    modal: {
      closeButton: 'Sluiten',
      checklistTitle: 'Wat u concreet moet doen',
      sanctionTitle: 'Risico / Sanctie bij vergeten',
      greyZoneTitle: 'Aandachtspunt / Grijze zone',
      legalBasisTitle: 'Wettelijke basis',
      sourcesTitle: `Geverifieerde officiële bronnen (${RULES_VERIFIED_DISPLAY})`,
      addSingleIcsButton: 'Deze stap toevoegen aan agenda (.ics)',
      singleIcsPastNote: 'Deze datum is al voorbij en wordt niet opgenomen in een .ics-agenda.',
      singleIcsConsentLockedNote:
        '.ics-export vergrendeld: vink eerst de verplichte vrijwaringsverklaring aan in het exportgedeelte hieronder.',
      singleIcsExpiredNote:
        `.ics-export vergrendeld: regelgeving vervallen (geverifieerd op ${RULES_VERIFIED_DISPLAY}, limiet ${RULES_HARD_EXPIRE_AT}).`,
    },
    exportBar: {
      title: 'Neem uw overzicht mee',
      helper: 'Kies het formaat dat voor u het makkelijkst is: een heldere PDF om te bewaren/afdrukken, of een .ics-agendabestand.',
      consentGate: {
        title: 'Verplichte stap vóór export — Bevestiging vrijwaringsclausule',
        lockedBadge: 'Exports vergrendeld — verplicht aan te vinken',
        unlockedBadge: 'Bevestiging gegeven — exports ontgrendeld',
        summaryPoints: [
          'Vrijwillig en onafhankelijk burgerinitiatief (niet verbonden aan RIZIV/INAMI, ziekenfondsen, FOD WASO of gewestelijke diensten).',
          'Louter informatief hulpmiddel: vormt geen medisch, sociaal of juridisch advies.',
          `Absolute voorrang van officiële brieven (ziekenfonds, GRI, arbeidsarts, VDAB/Actiris/Forem/ADG) en het Belgisch Staatsblad (as_of ${RULES_VERIFIED_DISPLAY}).`,
          'Uitsluiting van aansprakelijkheid: binnen de grenzen van het Belgisch recht (behoudens opzet of aantasting van de integriteit) wijst de auteur elke aansprakelijkheid af bij fouten, weglatingen, vertragingen, sancties of geschillen.',
        ],
        readFullClauseLink: `Volledige vrijwaringsclausule en ${TOTAL_OFFICIAL_SOURCES} officiële bronnen lezen`,
        checkboxLabel:
          'Ik heb de bovenstaande vrijwaringsclausule gelezen en aanvaard deze uitdrukkelijk. Ik begrijp dat deze vrijwillige tool louter informatief is, dat uitsluitend officiële brieven en het Belgisch Staatsblad rechtsgeldig zijn, en dat de auteur elke aansprakelijkheid afwijst binnen de grenzen van het Belgisch recht.',
        lockedActionHint:
          'Vink eerst de verplichte verklaring hierboven aan om PDF, .ics-kalender en afdrukken te ontgrendelen.',
        printLockedMessage:
          'Afdrukken vergrendeld: lees en vink eerst de verplichte vrijwaringsverklaring in de applicatie aan voordat u deze fiche afdrukt.',
        printAcceptedStamp: {
          patient:
            `Informatieve fiche afgedrukt op {date} — vrijwaringsverklaring door de gebruiker bevestigd (vrijwillige informatieve tool — as_of ${RULES_VERIFIED_DISPLAY}).`,
          caregiver:
            `Informatieve fiche voor een naaste afgedrukt op {date} — vrijwaringsverklaring bevestigd door de mantelzorger/naaste (vrijwillige informatieve tool — as_of ${RULES_VERIFIED_DISPLAY}).`,
          professional:
            `Patiëntenfiche afgedrukt op {date} door een zorgverlener of sociaal assistent — louter informatief document zonder juridische garantie; enkel officiële brieven zijn rechtsgeldig (as_of ${RULES_VERIFIED_DISPLAY}).`,
        },
        printExpiredMessage:
          `Afdrukken vergrendeld: de regelgevende basis is vervallen (geverifieerd op ${RULES_VERIFIED_DISPLAY}, limiet ${RULES_HARD_EXPIRE_AT}). Werk de tool bij voordat u deze aan de patiënt overhandigt.`,
      },
      expiredLockNotice:
        `Exports en afdrukken vergrendeld: de regelgevende basis heeft haar uiterste geldigheidsdatum (${RULES_HARD_EXPIRE_AT}) overschreden.`,
      pdfButton: 'PDF-overzicht downloaden',
      pdfDescription: 'Duidelijk document “Wat te doen en wanneer” (ideaal om af te drukken of rustig te lezen).',
      icsButton: 'Agendabestand .ics downloaden ({count})',
      icsDescription: 'Voegt enkel toekomstige termijnen toe aan Google Agenda, Apple Agenda of Outlook.',
      icsDisabledNote: 'Geen toekomstige gedateerde termijnen beschikbaar voor .ics-export bij deze invoer.',
      discreetLabel: 'Discrete modus (aanbevolen bij gedeelde agenda)',
      discreetHelper: 'Vervangt alle medische termen (“ziekte”, “RIZIV”, “GRI”) door neutrale labels in het .ics-bestand en de bestandsnaam.',
      printButton: 'Deze pagina afdrukken',
    },
    reat2: {
      toggleShow: 'Details van de 6 TNW II-maatregelen tonen',
      toggleHide: 'Details TNW II verbergen',
    },
    roleSelector: {
      title: 'Wie vult dit overzicht in?',
      helper: 'Uw antwoorden blijven bewaard in het werkgeheugen als u van modus wisselt.',
      options: {
        patient: {
          label: 'Voor mezelf',
          desc: 'Rustig stappenplan (1 vraag per scherm).',
        },
        caregiver: {
          label: 'Ik help een naaste',
          desc: 'Begeleide vragen voor mantelzorger/familie + praktische tips.',
        },
        professional: {
          label: 'Arts / Sociaal assistent',
          desc: 'Snelle invoer op 1 scherm + PDF-fiche voor de patiënt.',
        },
      },
    },
    prepNotice: {
      titlePatient: 'Voor u begint — Zorg dat u deze gegevens bij de hand hebt',
      titleCaregiver: 'Voor u begint voor uw naaste — Controleer of u deze gegevens bij de hand hebt',
      items: [
        'Statuut bij start van de ziekte: werknemer in de privésector (arbeider of bediende), zelfstandige, ambtenaar Medex, werkloze of arbeidsongeval.',
        'Duur en contract: 1e jaar (> 14 d) of invaliditeit (> 1 jaar), lopend contract (bedrijfsgrootte >= 20 of < 20) of beëindigd (+ Gewest).',
        'Sleuteldatum: 1e dag arbeidsongeschiktheid op het eerste medisch attest (1e jaar) OF einddatum op de GRI-beslissing (invaliditeit, indien gekend).',
        'Optioneel (voor extra herinneringen): einddatum huidig attest, ontvangen oproeping, gepland aangepast werk of doorverwijzing VDAB/Actiris/Forem/ADG.',
      ],
      reassuranceNote:
        'Geen blokkering als u een datum nog niet kent: u kunt het overzicht toch bekijken. Er wordt nooit om een naam of rijksregisternummer (INSZ) gevraagd.',
    },
    caregiver: {
      statusTitle: 'Wat was het statuut van de persoon die u helpt bij aanvang van de ziekte?',
      statusHelper:
        'Deze tool dekt werknemers in de privésector in België (> 14 dagen of invaliditeit). Kies het statuut van uw naaste om enkel de relevante stappen te zien.',
      stageTitle: 'Hoe lang is de persoon die u helpt al arbeidsongeschikt?',
      workerCategoryTitle: 'Wat is het werknemersstatuut van uw naaste?',
      contractTitle: 'Loopt de arbeidsovereenkomst van uw naaste nog?',
      companySizeTitle: 'Ongeveer hoeveel werknemers telt het bedrijf van uw naaste? (optioneel)',
      regionTitle: 'Gewest of gemeenschap van uw naaste (optioneel)',
      datesPrimaryTitle: 'Wat is de startdatum van arbeidsongeschiktheid van uw naaste?',
      datesInvalidityTitle: 'Einddatum van de GRI-periode van uw naaste (optioneel)',
      summaryTitle: 'Persoonlijk overzicht voor de persoon die u helpt',
      summarySubtitle:
        'Klik op elke stap voor concrete acties, sanctierisico’s en officiële links, of download de PDF om af te drukken.',
      pdfButton: 'PDF-fiche voor uw naaste downloaden',
      tipsTitle: '4 essentiële aandachtspunten voor naasten / mantelzorgers in België',
      tipsItems: [
        'eBox & toegang ziekenfonds (R-03): controleer samen de ontvangstbevestiging van Mult-eMediatt (eBox Burger of papier) en ga na of het papieren attest aan de werkgever is bezorgd.',
        'Bij ziekenhuisopname (R-01): geen aangifteplicht tijdens de opname, maar wel onmiddellijk aangifte doen na ontslag uit het ziekenhuis.',
        'Medische controle GRI (R-10): u kunt meegaan als vertrouwenspersoon (met uitdrukkelijk akkoord). Bij een gemiste oproeping: neem meteen en zeker binnen 60 kalenderdagen contact op met het Medisch Secretariaat van de GRI.',
        'Privacy: noteer geen naam of rijksregisternummer (INSZ). Gebruik de Discrete modus hieronder bij het toevoegen aan een gedeelde agenda.',
      ],
    },
    professional: {
      title: 'Snelle weergave Arts / Sociaal assistent',
      subtitle:
        'Vul de anonieme gegevens op één scherm in en bezorg de patiënt of naaste meteen een overzichtelijke PDF-fiche “Wat te doen en wanneer”.',
      gdprBadge: 'AVG/GDPR: geen naam, geen INSZ — 100 % lokaal berekend in het werkgeheugen',
      resetPatientButton: 'Opnieuw instellen voor volgende patiënt',
      workerCategoryRequiredWarning:
        'Categorie (arbeider / bediende) vereist in het 1e jaar om de exacte wettelijke eerste aangiftetermijn (14 of 28 dagen) te berekenen.',
      formSectionCore: '1. Administratief profiel (anoniem)',
      formSectionOptional: '2. Aanvullende data (optioneel)',
      statusLabel: 'Statuut bij start arbeidsongeschiktheid',
      stageLabel: 'Fase',
      workerCategoryLabel: 'Categorie (1e jaar)',
      contractLabel: 'Arbeidsovereenkomst',
      companySizeLabel: 'Bedrijfsgrootte',
      regionLabel: 'Gewest / Gemeenschap',
      selectPlaceholder: 'Kiezen…',
      pdfHandoutButton: 'Patiëntenfiche (PDF) downloaden',
      printHandoutButton: 'Patiëntenfiche afdrukken',
      proNotesToggleShow: `Juridische aandachtspunten Arts & Sociaal assistent tonen (as_of ${RULES_VERIFIED_DISPLAY})`,
      proNotesToggleHide: 'Professionele aandachtspunten verbergen',
      gpNotesTitle: 'Aandachtspunten Huisarts',
      gpNotes: [
        'Mult-eMediatt verplicht sinds 01/01/2026 (> 14 d en elke verlenging) zonder voorafgaand akkoord; annulatie in principe binnen 5 minuten; werkgeversattest blijft op papier.',
        'Plafond van 3 maanden per ziekenfondsattest (softwareblokkering > 3 maanden) — geldt niet voor werkgeversattesten.',
        'TRIO-platform beschikbaar voor overleg behandelend arts / arbeidsarts / adviserend arts; RIZIV-campagne GMD (30/10/2026).',
        `TNW II (gestemd Kamer 20/11/2026, nog niet in BS op ${RULES_VERIFIED_DISPLAY}): jaarlijks attest invaliditeit, GMD-koppeling, 1e attest max. 3 weken en info na 6 weken (F/M/Z73.0) wachten op KB.`,
      ],
      socialNotesTitle: 'Aandachtspunten Sociaal assistent ziekenfonds',
      socialNotes: [
        'Kwijtschelding sanctie laattijdige aangifte (-10 %/dag) mogelijk bij verlies >= 25 EUR EN overmacht of laag gezinsinkomen (“behartigenswaardige gevallen”).',
        'Afwezigheden kunnen worden gerechtvaardigd met medische EN niet-medische redenen (Wet 14/07/1994, art. 100 §1/4, lid 4); elke sanctie volgt per aangetekende brief (Handvest sociaal verzekerde).',
        'Betwisting einde erkenning: beroep Arbeidsrechtbank binnen 3 maanden + onmiddellijke inschrijving als werkzoekende voor voorlopige uitkeringen.',
        'Tegenstrijdigheid G-01: RIZIV-pagina Route A vermeldt nog 2,5 %, maar Wet 19/12/2025 & KB 23/01/2026 passen 10 % (TNW-coördinator / gewestelijke diensten) en 100 % (adviserend arts / arbeidsarts) toe; vervaltermijn GRI = 60 kalenderdagen.',
      ],
    },
    about: {
      navLabel: 'Over & bronnen',
      footerLinkLabel: 'Over deze tool, gecodeerde bronnen & vrijwaringsclausule',
      backToToolButton: 'Terug naar de tool',
      title: 'Over deze tool, officiële documentatie & vrijwaringsclausule',
      subtitle:
        'Volledige transparantie over de Belgische wetgeving en officiële bronnen in de engine, de grenzen van de tool en de uitsluiting van aansprakelijkheid.',
      lastVerifiedBadge: `Regels en officiële URL’s geverifieerd op ${RULES_VERIFIED_DISPLAY} (as_of: ${RULES_VERIFIED_AT})`,
      asOfCard: {
        title: 'Stand van de gecodeerde regelgeving (As of)',
        asOfLabel: 'Wettelijke referentiedatum (as_of)',
        softReviewLabel: 'Aanbevolen herziening vóór',
        hardExpireLabel: 'Uiterste geldigheidsdatum (vergrendeling)',
        versionLabel: 'Versie regelset',
        releaseModeLabel: 'Publicatiestatus',
        releaseModeBetaValue: 'Gesloten bèta / voor-validatie (noindex)',
        releaseModePublicValue: 'Publieke geïndexeerde versie',
        activeRulesLabel: 'Gecodeerde geldende regels',
        pendingRulesLabel: 'Hervorming TNW II (wacht op BS)',
        pendingRulesDisabledValue:
          'Uitgeschakeld in de kalender (ENABLE_REAT_II = false — 6 informatiepunten)',
        validationLabel: 'Praktijkvalidatie (FR / NL)',
      },
      publisherAndPrivacy: {
        title: 'Verantwoordelijke uitgever, hosting & AVG/GDPR (art. 13)',
        publisherLabel: 'Uitgever / Verantwoordelijke voor publicatie',
        publisherValue: '[Uitgever / vzw nog aan te vullen]',
        contactLabel: 'Contact & foutmelding',
        contactValue: '[contact@maladelongueduree.be]',
        hostingLabel: 'Statische hosting',
        hostingValue: '[EU-hoster of Cloudflare Pages]',
        gdprTitle: 'AVG/GDPR-informatie (art. 13) — Minimale verwerking en geen databank',
        gdprPoints: [
          'Ingevoerde gegevens in de tool: 100 % lokale verwerking uitsluitend in het werkgeheugen (RAM), zonder databank of account, en geen blijvende lokale opslag in uw browser. Er worden geen gezondheidsgegevens (art. 9 AVG) verzonden of bewaard op een server.',
          'Technische logboeken van de hoster: bij toegang tot de statische website kan de hoster kortstondig uw IP-adres en technische HTTP-metadata registreren op basis van het gerechtvaardigd belang van beveiliging en beschikbaarheid (art. 6(1)(f) AVG).',
          'Uw rechten & toezichthoudende autoriteit: u hebt recht op inzage, rectificatie, wissing en bezwaar via bovenstaand contactadres, en het recht om een klacht in te dienen bij de Gegevensbeschermingsautoriteit (GBA — gegevensbeschermingsautoriteit.be).',
        ],
      },
      encoding: {
        title: 'Beschrijving van de regelcodering en rekenmotor',
        intro:
          'Alle termijnen worden lokaal berekend door een deterministische motor in zuivere TypeScript (computeTimeline in src/rules/engine.ts), zonder artificiële intelligentie of schattingen: dezelfde invoer levert altijd exact dezelfde data op.',
        algorithmTitle: 'Algoritmische regels voor datumberekening',
        algorithmPoints: [
          'UTC-kalender & 10 Belgische wettelijke feestdagen: exacte berekening van de 7 vaste feestdagen + 3 variabele paasfeestdagen via het algoritme van Meeus/Jones/Butcher (Paasmaandag, O.L.H. Hemelvaart, Pinkstermaandag).',
          'Eerste aangifte (R-01): 1e dag inbegrepen (start + 13 kalenderdagen voor arbeider; start + 27 kalenderdagen voor bediende). Valt de ruwe datum op een zaterdag, zondag of Belgische feestdag, dan schuift de termijn automatisch naar de 1e volgende werkdag in de zin van de wet van 26/12/2022 (art. 19 Verordening 16/04/1997); bij verzending per post geldt de datum van de poststempel (zonder willekeurig toegevoegde vaste respijttermijn).',
          'Kalendermaanden, periodes & voorlaatste maand GRI (R-07, R-08, R-11, R-12): maanden van dag tot de dag vóór dezelfde dag in de doelmaand met maandafsluiting (bv. 10/04 → 09/07; 31/01 + 1 maand → 28/02). De voorlaatste maand vóór het einde van de GRI-periode wordt berekend vanaf de dag na het einde (einde + 1 d − 2 maanden tot einde + 1 d − 1 maand − 1 d).',
          'Aangepast werk (R-13): 1e Belgische werkdag strikt vóór de geplande hervatting (hervatting − 1 werkdag).',
          'Voorwaardelijke regels & .ics-export: het formele re-integratietraject na 6 maanden (M-R12-M6-REINT) wordt enkel getoond bij lopend contract, ≥ 20 werknemers (of onbekend) en startdatum ≥ 01/01/2026; geen automatische kwartaalherinneringen bij GRI-invaliditeit (G-05); verstreken data worden uit .ics weggelaten (lopende periodes gebruiken hun einddatum).',
        ],
        tableTitle: `Overzicht van de 16 gecodeerde regels (R-01 t.e.m. R-16) — as_of ${RULES_VERIFIED_DISPLAY}`,
        columns: {
          id: 'Code',
          rule: 'Regel',
          encoding: 'Codering in de motor',
          sanction: 'Sanctie / Gevolg',
          status: 'Status',
        },
        statusInForce: 'VAN KRACHT',
        statusPendingMb: 'GESTEMD KAMER — NIET ACTIEF',
        encodedRules: [
          {
            id: 'R-01',
            rule: 'Eerste aangifte bij het ziekenfonds',
            encoding: '1e jaar: start + 13 d (arbeider) of + 27 d (bediende) + werkdagverschuiving (Wet 26/12/2022); uitzondering ziekenhuisopname.',
            sanction: '-10 %/dag tot en met aangifte (kwijtschelding mogelijk ≥ 25 EUR + overmacht/laag inkomen).',
          },
          {
            id: 'R-02',
            rule: 'Verlengingen & herval (8 weken gewaarborgd loon)',
            encoding: '1e jaar: stap bij gebeurtenis (termijn 7 kalenderdagen, herval ≤ 8 weken sinds 01/01/2026).',
            sanction: '-10 %/dag of geen uitkering bij niet-aangifte.',
          },
          {
            id: 'R-03',
            rule: 'Verplichte elektronische verzending Mult-eMediatt (> 14 d)',
            encoding: 'Geïntegreerd in M-R01-DECL & G-04 (huisarts verplicht sinds 01/01/2026; papieren attest werkgever blijft nodig).',
            sanction: 'Indirect risico -10 %/dag bij storing of attest van specialist niet ingediend.',
          },
          {
            id: 'R-04',
            rule: 'Plafond 3 maanden per ziekenfondsattest',
            encoding: 'Vaste regel in 1e jaar + exacte datum M-R04-CERT-RENEW indien einddatum attest ingevuld (geen auto-herinnering GRI: G-05).',
            sanction: 'Elektronische blokkering > 3 maanden; -10 %/dag bij laattijdige verlenging.',
          },
          {
            id: 'R-05',
            rule: 'Globaal Medisch Dossier (GMD)',
            encoding: `Vaste aanbevelingsregel (M-R05-DMG) zonder sanctie op uitkeringen op ${RULES_VERIFIED_DISPLAY}.`,
            sanction: 'Geen sanctie op uitkeringen in geldend recht (bereidt TNW II voor).',
          },
          {
            id: 'R-06',
            rule: 'Vragenlijst “Terug Naar Werk” (week 10)',
            encoding: '1e jaar: indicatief venster W+10 tot W+12 (+70 tot +84 d); wettelijke termijn van 2 weken vanaf ontvangst brief.',
            sanction: 'Opvolging TNW-coördinator en daarna verplicht fysiek contact (100 % bij herhaalde afwezigheid).',
          },
          {
            id: 'R-07',
            rule: 'Fysieke contacten & arbeidspotentieel (M4, M7, M11)',
            encoding: '1e jaar: einde 4e maand, periode 7e maand en periode 11e maand vanaf startdatum.',
            sanction: '1e afwezigheid: aangetekende waarschuwing; 2e/3e ongewettigde afwezigheid: 100 % stopzetting.',
          },
          {
            id: 'R-08',
            rule: '1e contact TNW-coördinator (M6) & schaal 10 % / 100 %',
            encoding: '1e jaar: uiterlijk einde 6e maand + transparantienota G-01 (2,5 % vs 10 %).',
            sanction: '2e/3e afwezigheid TNW-coördinator: -10 %/dag (KB 23/01/2026, van kracht 01/03/2026).',
          },
          {
            id: 'R-09',
            rule: 'Einde contract: gewestelijke inschrijving (≥ 14 d + 7 d bewijs)',
            encoding: 'Bij beëindigd contract: M-R09-REGIONAL (1e aangetekend ≥ 14 d + 7 d bewijs weerlegbaar vermoeden) + link VDAB/Actiris/Forem/ADG.',
            sanction: 'Na 2e aangetekend schrijven: uitsluitend -10 %/dag (Wet 22/02/2026 & KB 06/04/2026 §§ 2/2, 2/3 & 4; medische/niet-medische redenen & moederschapsrust).',
          },
          {
            id: 'R-10',
            rule: 'Oproepingen GRI / medische controle RIZIV',
            encoding: 'Invaliditeit: vaste regel M-R10-CMI-CONTROL + exacte datum M-R10-CONVOC indien oproeping ingevuld.',
            sanction: 'Onmiddellijke schorsing per aangetekende brief; definitief verlies na 60 kalenderdagen zonder contact.',
          },
          {
            id: 'R-11',
            rule: 'Overgang naar invaliditeit (M12) & voorlaatste maand GRI',
            encoding: '1e jaar: start + 12 maanden; invaliditeit: voorlaatste maand vóór einde GRI + einddatum GRI.',
            sanction: 'Stopzetting betaling op GRI-einddatum zonder verlengingsbeslissing.',
          },
          {
            id: 'R-12',
            rule: 'Werkgever & arbeidsarts (Re-integratie 3.0)',
            encoding: 'Lopend contract: W8 (start + 56 d), M6 medische overmacht (start + 6 m) en M6 formeel traject indien ≥ 20 wn. en start ≥ 01/01/2026.',
            sanction: '2e/3e ongewettigde afwezigheid bij arbeidsarts: 100 % stopzetting RIZIV-uitkering.',
          },
          {
            id: 'R-13',
            rule: 'Hervatting aangepast werk (gedeeltelijke werkhervatting)',
            encoding: 'Indien hervattingsdatum ingevuld: 1e voorgaande Belgische werkdag; anders informatiekaart.',
            sanction: 'Werken zonder toelating: onderzoek binnen 30 werkdagen en terugvordering/vermindering (art. 101).',
          },
          {
            id: 'R-14',
            rule: 'Spontane hervatting (8 d) & beroep Arbeidsrechtbank (3 m)',
            encoding: 'Vaste stap bij gebeurtenis M-R14-RETURN-APPEAL.',
            sanction: 'Verval beroep na 3 maanden; risico op terugvordering bij niet-gemelde hervatting.',
          },
          {
            id: 'R-15',
            rule: 'Vakantie en verblijf in het buitenland',
            encoding: 'Vaste stap bij gebeurtenis M-R15-TRAVEL (melding EU/EER/Zwitserland; voorafgaand akkoord buiten EER).',
            sanction: 'Risico op gemiste controle of verlies uitkeringen buiten EER zonder toelating.',
          },
          {
            id: 'R-16',
            rule: 'Terug Naar Werk-Fonds (voucher 1.800 EUR)',
            encoding: 'Getoond bij invaliditeit (> 1 jaar) of na einde contract (medische overmacht).',
            sanction: 'Vrijwillige steun (einde automatische wettelijke vermoedens sinds 01/01/2026).',
          },
        ],
        pendingFooterNote:
          'De 6 maatregelen van TNW II (R-FUT-01 t.e.m. R-FUT-06, goedgekeurd in de Kamer op 20/11/2026) zijn uitgeschakeld in de termijnenmotor (ENABLE_REAT_II = false) zolang ze niet in het Belgisch Staatsblad zijn gepubliceerd.',
      },
      disclaimerTitle: 'Vrijwaringsclausule en uitsluiting van aansprakelijkheid bij geschillen',
      disclaimerIntro:
        'Door maladelongueduree.be te raadplegen of te gebruiken (inclusief lokaal aangemaakte PDF- en .ics-bestanden), erkent u uitdrukkelijk kennis te hebben genomen van het volgende:',
      disclaimerPoints: [
        'Vrijwillig en onafhankelijk burgerinitiatief (open source onder MIT-licentie): deze tool wordt niet uitgegeven, gemandateerd of goedgekeurd door het RIZIV/INAMI, de ziekenfondsen, de FOD WASO, VDAB, Actiris, Le Forem of ADG.',
        'Louter informatief karakter: de berekende termijnen, samenvattingen en actielijsten vormen geen medisch advies, geen maatschappelijke begeleiding en geen juridisch advies. Zij vervangen nooit uw behandelend arts, de adviserend arts, een sociaal assistent van het ziekenfonds, een vakbond of een advocaat.',
        'Voorrang van officiële brieven en het Belgisch Staatsblad: bij tegenstrijdigheid, latere wetswijziging of een specifieke situatie zijn uitsluitend uw officiële brieven (ziekenfonds, GRI, arbeidsarts, gewestelijke dienst) en de teksten in het Belgisch Staatsblad rechtsgeldig.',
        'Beperking van aansprakelijkheid conform het Belgisch recht (art. 5.89 & art. 6.3 Burgerlijk Wetboek): voor zover wettelijk toegestaan naar Belgisch recht wijzen de auteur en eventuele hulppersonen elke aansprakelijkheid voor lichte of zware fout af bij reken- of interpretatiefouten, weglatingen, verouderde regelgeving, vertraging van uitkeringen of geschillen. Overeenkomstig de bepalingen van openbare orde geldt deze uitsluiting nooit bij opzet (bedrog) of bij aantasting van het leven of de fysieke of psychische integriteit. De gebruiker blijft zelf verantwoordelijk voor de opvolging van zijn termijnen; eventuele fouten kunnen worden gemeld via [contact@maladelongueduree.be].',
        'Privacy en AVG (GDPR): de applicatie werkt uitsluitend in het werkgeheugen (RAM) van uw browser, zonder account, zonder cookies, zonder trackers, zonder blijvende lokale opslag in uw browser en zonder serververzending (connect-src \'none\'). De auteur heeft geen toegang tot enige persoons- of gezondheidsgegevens.',
      ],
      methodologyTitle: 'Toepassingsgebied, methodologie & gedocumenteerde grijze zones',
      scopeSummary:
        'v1 dekt uitsluitend werknemers in de privésector in België (arbeiders en bedienden) in primaire arbeidsongeschiktheid (> 14 dagen) of invaliditeit (> 1 jaar), ook wanneer de arbeidsovereenkomst eindigt tijdens de ziekte. Zelfstandigen, statutaire ambtenaren (Medex), arbeidsongevallen/beroepsziekten (Fedris) en volledig werklozen vanaf dag 1 worden bij Stap 1 doorverwezen naar hun officiële kanalen.',
      reatDistinction:
        `Strikte juridische scheiding op ${RULES_VERIFIED_DISPLAY}: enkel gepubliceerde en geldende regels (Wet TNW I van 19/12/2025, Wet van 22/02/2026, Wet van 26/12/2022, KB Re-integratie 3.0 van 17/12/2025, KB 23/01/2026, KB 06/04/2026, KB 03/09/2026) genereren termijnen en .ics-herinneringen. Hervorming TNW II (gestemd in de Kamer op 20/11/2026, nog niet in het Belgisch Staatsblad) wordt bewust afzonderlijk getoond.`,
      validationStatusPendingNote:
        'Status praktijkvalidatie: in voorbereiding/nalezing door een huisarts en een sociaal assistent van een ziekenfonds (zie VALIDATION.md).',
      validationStatusValidatedNote:
        'Status praktijkvalidatie: nagelezen en gevalideerd door een huisarts en een sociaal assistent van een ziekenfonds.',
      greyZonesTitle: 'Grijze zones en officiële tegenstrijdigheden die voorzichtig behandeld worden',
      greyZones: [
        {
          code: 'G-01',
          summary:
            'Tegenstrijdigheid op riziv.fgov.be: de burgerpagina Route A vermeldt nog “2,5 %”, terwijl de wet van 19/12/2025 en het KB van 23/01/2026 sinds 01/03/2026 10 % (TNW-coördinator / gewestelijke diensten) en 100 % stopzetting (adviserend arts / arbeidsarts) toepassen.',
        },
        {
          code: 'G-04',
          summary:
            'De Mult-eMediatt-plicht vanaf 01/01/2026 geldt voor huisartsen: krijgt u van een specialist of ziekenhuis een papieren attest > 14 dagen, bezorg het dan zelf aan uw ziekenfonds.',
        },
        {
          code: 'G-05',
          summary:
            'Tijdens een door de GRI erkende invaliditeit (> 1 jaar) worden geen automatische kwartaalherinneringen aangemaakt zolang de afstemming van het plafond van 3 maanden met de GRI-beslissingen niet in de praktijk bevestigd is.',
        },
        {
          code: 'G-08',
          summary:
            'Het inlichtingenblad uitkeringen wordt getoond bij ontvangst zonder een vaste dagentermijn te verzinnen, omdat die verschilt per ziekenfonds.',
        },
        {
          code: 'G-11',
          summary:
            'Bij herval binnen 8 weken na werkhervatting (nieuwe termijn sinds 01/01/2026) raadt het RIZIV aan om binnen 7 kalenderdagen opnieuw aangifte te doen, ook bij een korte afwezigheid.',
        },
        {
          code: 'G-12',
          summary:
            'De bewijskracht bij aangifte R-01 per post hangt af van de datum van de poststempel (zonder vast aantal toegevoegde werkdagen in de motor) en ziekenhuisopname schorst de aangifteplicht tot bij ontslag.',
        },
      ],
      sourcesTitle: `Gecodeerde officiële documentatiebasis (${TOTAL_OFFICIAL_SOURCES} geverifieerde bronnen)`,
      sourcesIntro:
        `Alle onderstaande URL’s komen rechtstreeks uit het interne register van de engine (src/rules/registry.ts) en zijn geverifieerd op ${RULES_VERIFIED_DISPLAY}. Elke link opent in een nieuw tabblad.`,
      verifiedDateLabel: 'Geverifieerd op',
      sourceGroups: {
        legislation: '1. Federale wetgeving (Belgisch Staatsblad / Justel)',
        inamiAndEmployment: '2. Officiële gidsen RIZIV, SocialSecurity.be & FOD WASO',
        regionalServices: '3. Gewestelijke tewerkstellingsdiensten',
        outOfScope: '4. Officiële doorverwijzingen buiten v1-doelgroep',
      },
    },
    footer: {
      privacyReminder:
        'Uw antwoorden blijven 100 % lokaal: er worden geen gegevens verzonden of opgeslagen (enkel werkgeheugen).',
    },
  },
};
