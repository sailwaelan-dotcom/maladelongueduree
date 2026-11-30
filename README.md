# maladelongueduree

Outil citoyen d'aide au suivi des obligations administratives pour les malades de longue durée en Belgique (réformes « Retour au travail » / ReAT II, INAMI, mutualités).

## Garde-fous non-négociables

### 1. Confidentialité et RGPD (architecture 100 % client-side)
- **Zéro backend** recevant des données patient : tout s'exécute localement dans le navigateur (`local-only`).
- **Zéro compte utilisateur**, zéro collecte d'email ou de numéro de téléphone (pas de rappels par email/SMS).
- **Zéro tracker et zéro cookie tiers** (aucun analytics, aucun outil de suivi externe).
- **Aucun paramètre sensible dans l'URL** (pas d'état médical, de date d'incapacité ou de statut dans les query strings).
- **Rappels locaux** : export de fichier calendrier `.ics` généré côté client (ou fiche récapitulative PDF imprimable).

### 2. Exactitude réglementaire et périmètre
- **Périmètre v1 restreint** : cibler d'abord un régime précis (ex. salariés du secteur privé en incapacité de > 14 jours / invalidité) avant d'étendre aux autres statuts (indépendants, chômeurs, fonctionnaires Medex).
- **Traçabilité des règles** : chaque règle et chaque délai affiché doit être daté et lié à sa source officielle (`inami.fgov.be`, `socialsecurity.be`, arrêtés royaux / circulaires).
- **Avertissement explicite** : disclaimer clair indiquant le caractère informatif de l'outil.
- **Validation terrain obligatoire** : relecture par un médecin généraliste ou un assistant social de mutuelle avant toute mise en ligne publique.
