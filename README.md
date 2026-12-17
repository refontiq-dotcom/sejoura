# Séjoura

<p align="center">
  <strong>La plateforme de gestion opérationnelle des résidences et établissements d’hébergement.</strong><br />
  Réservations · Réception · Chambres · Personnel · Ménage · Comptabilité · Distribution
</p>

<p align="center">
  <a href="https://sejoura.refontiq.com">Application Séjoura</a> ·
  <a href="https://github.com/refontiq-dotcom/Sejoura">Dépôt GitHub</a> ·
  <a href="https://portfolio.refontiq.com">Portfolio</a>
</p>

<p align="center">
  <a href="https://github.com/refontiq-dotcom/Sejoura/actions/workflows/ci.yml"><img src="https://github.com/refontiq-dotcom/Sejoura/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase&logoColor=white" alt="Supabase PostgreSQL" />
</p>

---

## Présentation

**Séjoura est une application SaaS de gestion hôtelière et de résidences meublées**, conçue pour centraliser les opérations quotidiennes d’un établissement dans un seul environnement : gestion des hébergements, suivi des réservations, accueil des clients, encaissements, entretien des chambres, organisation du personnel et pilotage de l’activité.

Le produit vise les exploitants qui souhaitent remplacer les suivis dispersés (cahiers, fichiers et outils séparés) par une gestion structurée, traçable et accessible depuis un tableau de bord web.

Séjoura prend également en compte les réalités opérationnelles des établissements africains : paiements par mobile money, gestion en FCFA et en devises, prise en charge de plusieurs pays, et connexion à **TrouveTou** pour la visibilité et la réservation en ligne des hébergements.

> **En une phrase :** Séjoura relie la gestion interne d’un établissement à l’expérience du voyageur et à ses canaux de réservation.

## Le problème auquel Séjoura répond

La gestion d’un établissement d’hébergement implique plusieurs équipes et des informations qui doivent rester cohérentes :

- Les réservations doivent correspondre aux disponibilités réelles des chambres.
- La réception doit connaître les arrivées, les départs, les paiements et les prolongations.
- Les équipes de ménage doivent savoir quelles chambres traiter et dans quel ordre.
- La direction doit suivre les recettes, les dépenses, les écarts et l’activité du personnel.
- Les clients doivent pouvoir accéder aux informations utiles et demander des services sans multiplier les appels.
- Les annonces publiées sur une plateforme externe doivent rester alignées sur l’offre réellement disponible.

Séjoura rassemble ces processus autour d’une même base de données, avec une séparation des établissements et des accès par rôle.

## Fonctionnalités

### 1. Gestion multi-établissements

Séjoura permet à une organisation de gérer plusieurs établissements depuis un même compte.

- Création et modification des établissements.
- Informations de contact, adresse, ville, pays et coordonnées géographiques.
- Paramétrage du pays, de la langue et de la devise.
- Logo et identité visuelle de l’établissement.
- Paramétrage de la taxe touristique.
- Vue consolidée et filtrage par établissement dans les modules qui le prennent en charge.

Chaque établissement possède ses propres types de chambres, chambres, réservations et opérations. Le rattachement à un tenant permet d’isoler les données d’une organisation de celles des autres organisations.

### 2. Catalogue des hébergements et gestion des chambres

Le catalogue distingue les **types d’hébergement** des **chambres physiques**.

- Création de types de chambres avec nom, description, capacité et tarif de base.
- Gestion des équipements et caractéristiques des hébergements.
- Gestion des chambres, numéros et étages.
- Suivi des états opérationnels : disponible, occupée, ménage, maintenance ou alerte.
- Filtrage par établissement, état et recherche.
- Gestion des médias et des galeries associées aux hébergements.
- Prise en charge de contenus panoramiques à 360° destinés à la présentation sur TrouveTou.

Cette séparation permet de publier une catégorie d’hébergement tout en conservant le suivi précis de chaque chambre réellement attribuable à une réservation.

### 3. Réservations et cycle de séjour

Le module Réservations accompagne les opérations de la création jusqu’à la clôture du séjour.

- Création, consultation et modification des réservations.
- Recherche et suivi des clients.
- Choix de l’établissement, du type de chambre et de la chambre.
- Gestion des dates d’arrivée et de départ et calcul du nombre de nuitées.
- Suivi des statuts de réservation et de paiement.
- Check-in et check-out.
- Annulation et contrôle de cohérence de l’état de la chambre.
- Enregistrement des paiements et du prix négocié.
- Historique et chronologie du séjour.
- Détection et traitement des dépassements de séjour.
- Prolongation manuelle ou à la demande du client, selon les règles du parcours concerné.
- Prise en compte des réservations effectuées par des canaux externes.

**Réservations pour un tiers :** le modèle métier distingue le payeur de l’occupant lorsque la personne qui règle la réservation n’est pas celle qui séjourne dans la chambre. Les informations d’identité de l’occupant peuvent ainsi être suivies séparément des coordonnées du payeur utilisées pour la facturation.

Des contrôles côté base de données et des tests de régression protègent notamment l’intégrité des réservations, l’affectation des chambres et les transitions du cycle de séjour.

### 4. Accueil et portail client

Séjoura comprend un portail de séjour accessible au client à partir d’un lien sécurisé.

Le portail propose notamment :

- Consultation des informations du séjour.
- Informations pratiques de l’établissement.
- Accès aux services proposés.
- Demandes de ménage ou de linge.
- Envoi d’une demande particulière à l’équipe.
- Demande de prolongation du séjour.
- Accès à la partie paiement lorsque le parcours est disponible.
- Informations de contact de l’établissement.

Le portail est conçu pour réduire les échanges manuels avec la réception et faciliter les demandes pendant le séjour. Les accès sont associés à un contexte de séjour et ne remplacent pas l’authentification du personnel.

### 5. Ménage et préparation des chambres

Le module Ménage organise le travail des équipes d’entretien à partir des besoins opérationnels des chambres.

- Génération et suivi des tâches de ménage.
- Affectation ou prise en charge d’une tâche par un employé.
- États de progression : en attente, prise en charge, en cours, terminée ou expirée.
- Priorisation des chambres à préparer avant une arrivée.
- Signalement des tâches en retard.
- Réaffectation par un responsable.
- Suivi du temps et des échéances.
- Vue de la charge de travail par établissement.
- Actualisation en temps réel des événements de ménage pris en charge par les fonctionnalités temps réel.

Le moteur d’estimation peut tenir compte de la surface, de la capacité et du type de chambre pour estimer la durée de certaines tâches. Ces estimations sont des aides à l’organisation, pas des mesures chronométriques garanties.

### 6. Gestion des employés, rôles et accès

Le module Employés permet de gérer les comptes opérationnels de l’établissement.

- Création et modification des profils employés.
- Affectation à un établissement.
- Attribution d’un rôle métier.
- Activation ou désactivation d’un accès.
- Gestion des affectations et changements d’établissement lorsque permis.
- Invitation et partage des informations de connexion.
- Connexion employé par PIN.
- Parcours de vérification biométrique/WebAuthn lorsque configuré.
- Réauthentification pour certaines opérations sensibles.

L’interface adapte les possibilités selon le rôle : un membre de l’équipe n’a pas automatiquement les mêmes droits qu’un administrateur ou un responsable. Les permissions sont également contrôlées côté serveur et base de données ; masquer un bouton dans l’interface ne constitue pas à lui seul une mesure de sécurité.

### 7. Ressources humaines

Un module RH distinct des comptes de connexion permet de tenir les dossiers du personnel.

- Informations personnelles et coordonnées.
- Poste occupé et établissement de rattachement.
- Date d’embauche.
- Type de contrat : CDI, CDD, stage, journalier ou prestataire.
- Dates de début et de fin de contrat.
- Salaire de base et informations administratives associées.
- Statut : en poste, en congé ou contrat terminé.
- Notes internes.
- Liaison possible avec un compte employé existant.

Cette séparation permet de conserver un dossier RH même lorsque les informations de connexion et les informations contractuelles ont des cycles de vie différents.

### 8. Caisse et gestion des shifts

Le module **Mon Shift / Caisse** permet de suivre les périodes de prise en charge de la caisse par le personnel.

- Ouverture et clôture d’un shift.
- Consultation des encaissements associés à la période.
- Enregistrement d’opérations manuelles selon les droits.
- Suivi des mouvements et des moyens de paiement.
- Historique des shifts clôturés.
- Consultation des shifts ouverts par les responsables.
- Traçabilité de l’employé responsable de la caisse.
- Actualisation des paiements reçus lorsque les événements temps réel sont disponibles.

Ce fonctionnement facilite les passations de caisse et le rapprochement des opérations entre équipes.

### 9. Comptabilité, paiements et facturation

Le module Comptabilité centralise les informations financières liées à l’exploitation.

- Consultation des paiements et de leur rattachement aux réservations.
- Suivi des statuts de règlement.
- Enregistrement et suivi des dépenses.
- Catégorisation des dépenses.
- Consultation des factures.
- Suivi des factures brouillon, envoyées, payées ou annulées.
- Historique des événements financiers et journal d’audit.
- Rapports et synthèses par période et établissement.
- Prise en compte de plusieurs moyens de paiement et de plusieurs devises.

**Factures PDF :** le serveur génère des documents PDF avec numérotation, informations de l’établissement, détails de la réservation et éléments financiers. Un QR code et un mécanisme de lien de consultation/téléchargement peuvent être associés au document.

**Historique des prolongations :** les prolongations de séjour et certains dépassements sont conservés dans l’historique métier. Les factures brouillon peuvent refléter le détail chronologique des nuitées et prolongations ; les factures déjà envoyées ou payées ne sont pas recalculées rétroactivement.

### 10. Paiements numériques et opérateurs

Le code organise les passerelles de paiement derrière une interface commune : initialisation d’un paiement, vérification de son statut et validation des notifications entrantes.

Les adaptateurs présents dans le projet couvrent :

- **Wave**
- **Orange Money**
- **MTN MoMo**
- **Moov Africa / Flooz**
- **PI-SPI**, via le modèle d’accès d’un établissement bancaire ou partenaire habilité.

La disponibilité effective d’un opérateur dépend de la configuration des identifiants marchands, de l’environnement, des contrats et de la validation technique auprès du fournisseur. En particulier, l’accès PI-SPI nécessite un partenaire autorisé et les paramètres fournis pour cette intégration ; l’adaptateur Moov doit être confirmé avec les spécifications marchandes applicables.

Les webhooks permettent de recevoir les notifications de paiement. Pour Wave, le projet prévoit la vérification de signature avant de traiter l’événement.

**Évolution du modèle commercial :** les anciennes formules et le paiement d’abonnement ont été retirés du parcours produit actuel. Les éléments historiques conservés en base ne signifient pas que les forfaits sont encore proposés dans l’application.

### 11. Distribution et intégration avec TrouveTou

L’intégration avec **TrouveTou** relie la gestion interne de Séjoura à la découverte et à la réservation des hébergements en ligne.

Depuis le tableau de bord, l’établissement peut gérer sa vitrine et les annonces associées :

- Choix des types d’hébergement éligibles à la publication.
- Activation ou désactivation de la visibilité sur TrouveTou.
- Synchronisation des informations de l’établissement et des hébergements.
- Transmission des tarifs, descriptions et médias prévus par le contrat d’API.
- Gestion des annonces et des publicités.
- Suivi des demandes et notifications liées aux annonces.
- Fonctionnalités de mise en avant, dont Boost Express, selon les règles applicables.
- Publication de médias panoramiques compatibles avec la visionneuse TrouveTou.

La synchronisation tient compte de l’éligibilité des hébergements, de leur état de publication et des informations de disponibilité. Le but est de limiter les écarts entre ce que le voyageur voit sur la marketplace et ce que l’établissement gère réellement.

**Réservations externes :** l’API partenaire expose des fonctions de consultation des établissements et disponibilités, de création et de consultation de réservations, ainsi que d’annulation. Des contrôles d’idempotence et de conflits contribuent à éviter les doublons et les doubles réservations.

### 12. Médias et visites panoramiques 360°

Séjoura prend en charge la réception et la publication de médias destinés aux fiches d’hébergement.

Pour les panoramas 360°, le serveur contrôle notamment :

- Le format réel du fichier à partir de son contenu.
- La capacité de décodage de l’image.
- Le ratio panoramique attendu, proche de 2:1.
- Une résolution minimale prévue par la politique média.
- Un indicateur de continuité de jointure.

**Limite importante :** Séjoura ne fabrique pas les panoramas et ne réalise pas l’assemblage des prises de vue. L’établissement fournit une image panoramique déjà produite par une caméra ou un outil externe ; Séjoura vérifie sa compatibilité technique avant son utilisation.

Le stockage média peut utiliser Supabase Storage ou Cloudflare R2 selon la configuration de l’environnement.

### 13. Pilotage, indicateurs et aide à la décision

Le projet intègre plusieurs outils destinés à transformer les données opérationnelles en informations utiles.

**Indicateurs et tendances**
- Taux d’occupation.
- Évolution des réservations.
- Indicateurs de revenus par nuit ou par chambre.
- Moyennes glissantes et tendances sur une période.
- Agrégation de données quotidiennes.

**Suggestions proactives**
- Hébergements disponibles qui pourraient être publiés sur TrouveTou.
- Chambres disponibles à valoriser.
- Retards de ménage.
- Chambres à préparer avant une arrivée.
- Signaux de baisse d’occupation ou de faible occupation prévisionnelle.

**Détection d’anomalies de paiement**
- Paiement inhabituellement élevé par rapport au tarif.
- Paiement potentiellement insuffisant.
- Écart entre prix négocié et montant attendu.
- Multiplicité inhabituelle de paiements.
- Motifs de remboursements à examiner.

Ces moteurs produisent des indicateurs et suggestions d’aide à la décision. Ils ne remplacent pas la validation humaine des opérations comptables ou commerciales.

### 14. Suggestions et amélioration continue

Une boîte à idées permet aux utilisateurs de proposer des évolutions et de suivre leur traitement.

- Dépôt d’une suggestion avec catégorie et description.
- Ajout éventuel d’une pièce jointe.
- Consultation des propositions de la communauté.
- Suivi des statuts : à l’étude, en développement ou livré.
- Votes et visibilité sur les demandes partagées.

Cette fonctionnalité donne un canal structuré pour faire remonter les besoins du terrain.

### 15. Paramètres et expérience utilisateur

Les paramètres permettent d’adapter l’application à l’organisation :

- Informations de l’entreprise et de l’établissement.
- Logo.
- Langue de l’interface (français et anglais dans les parcours traduits).
- Devise et formats d’affichage.
- Thème et couleurs.
- Coordonnées et informations de contact.
- Informations visibles dans le portail client.
- Notifications et paramètres de paiement/intégration selon la configuration.
- Préférences de sécurité.

L’application utilise également des composants de chargement, des retours d’action et des interfaces adaptées aux écrans mobiles et de bureau.

---

## Parcours métier couverts

Voici comment les principaux modules se connectent dans l’utilisation quotidienne :

1. **Configurer l’établissement** : créer les résidences/hôtels, leurs types de chambres, les chambres physiques et les paramètres.
2. **Préparer la commercialisation** : compléter les fiches, ajouter les médias et choisir les hébergements à publier sur TrouveTou.
3. **Recevoir une réservation** : créer la réservation dans Séjoura ou la recevoir par l’intermédiaire d’une intégration externe.
4. **Accueillir le voyageur** : vérifier la réservation, enregistrer l’arrivée et affecter la chambre.
5. **Gérer le séjour** : suivre les paiements, répondre aux demandes du client et traiter les prolongations.
6. **Organiser les équipes** : créer les tâches de ménage, suivre leur progression et gérer les affectations.
7. **Clôturer le séjour** : enregistrer le départ, mettre à jour l’état de la chambre et finaliser les éléments financiers.
8. **Piloter l’activité** : consulter les rapports, les anomalies et les suggestions pour identifier les actions utiles.

## Architecture technique

Séjoura est une application web full-stack construite autour de Next.js et d’une architecture orientée composants et services.

| Couche | Technologies et responsabilités |
|---|---|
| Application web | Next.js 16, React 19, TypeScript |
| Interface | Tailwind CSS 4, composants React, Lucide |
| Backend et API | Route Handlers Next.js, logique métier TypeScript |
| Base de données | PostgreSQL via Supabase |
| Authentification | Supabase Auth, sessions SSR, accès employés |
| Autorisations | Isolation multi-tenant, rôles applicatifs, politiques RLS et contrôles serveur |
| Temps réel | Supabase Realtime pour les flux concernés |
| Paiements | Adaptateurs opérateurs et webhooks |
| Documents | PDFKit et QRCode |
| Médias | Sharp, Supabase Storage et adaptateur Cloudflare R2 |
| Protection des API | Validation des entrées, contrôles d’accès et rate limiting Upstash lorsque configuré |
| Déploiement | Vercel |
| Qualité | ESLint, TypeScript, Vitest et tests de régression base de données |

### Organisation du code

```text
src/
├── app/
│   ├── api/                 # API internes, webhooks, cron et API partenaires
│   ├── auth/                # Parcours d'authentification
│   ├── dashboard/           # Modules de gestion de l'établissement
│   ├── stay/                # Portail du client pendant son séjour
│   └── menage/              # Interface opérationnelle de ménage
├── components/
│   ├── auth/                # Composants d'authentification
│   ├── dashboard/           # Composants métier du tableau de bord
│   ├── home/                # Pages publiques
│   └── ui/                  # Composants d'interface réutilisables
├── contexts/                # Contextes utilisateur et notifications
├── hooks/                   # Hooks métier et d'interface
├── lib/
│   ├── payments/            # Contrats et adaptateurs de paiement
│   ├── media/               # Validation, optimisation et stockage média
│   ├── supabase/            # Clients Supabase
│   ├── trouvetou/           # Règles et synchronisation marketplace
│   └── ...                  # Comptabilité, analytics, sécurité, etc.
└── types/                   # Types TypeScript du domaine

supabase/
├── migrations/              # Historique versionné du schéma et des fonctions SQL
└── schema.sql               # Schéma de référence

tests/                       # Tests unitaires, intégration et régression
docs/                        # Documents techniques et fonctionnels
scripts/                     # Scripts de maintenance et de tests
```

## Sécurité et fiabilité

La sécurité est un enjeu central pour une application qui traite des données de réservation, des identités, des paiements et des informations financières.

Les principes présents dans le code comprennent :

- **Isolation par tenant :** les données métier sont rattachées à une organisation et les accès sont contrôlés en conséquence.
- **Row Level Security (RLS) :** les politiques PostgreSQL/Supabase participent à la séparation des données.
- **Contrôles côté serveur :** les routes sensibles vérifient l’identité, les droits et les paramètres nécessaires.
- **Secrets serveur :** les clés privées de services et de fournisseurs de paiement ne doivent pas être exposées au navigateur.
- **Webhooks vérifiés :** les notifications qui le permettent sont authentifiées avant traitement.
- **Protection contre les abus :** des mécanismes de limitation de fréquence et de contrôle des tentatives sont prévus.
- **Intégrité des réservations :** les contraintes et fonctions SQL protègent les transitions sensibles et les affectations de chambres.
- **Traçabilité :** le journal d’audit conserve des événements métier importants.

La sécurité réelle d’un déploiement dépend aussi de la configuration des politiques Supabase, des secrets, des domaines, des fournisseurs et de l’environnement d’exécution.

## API et intégrations

L’application expose des routes internes pour ses propres interfaces et des endpoints versionnés pour les partenaires.

Parmi les capacités d’intégration présentes dans le dépôt :

- Consultation des établissements et de leurs disponibilités via l’API externe.
- Création, consultation et annulation de réservations externes.
- Gestion de l’authentification des partenaires.
- Traitement idempotent de certaines demandes externes.
- Synchronisation des annonces et médias avec TrouveTou.
- Réception de notifications de paiement via webhooks.
- Tâches planifiées pour certains traitements de maintenance et de notification.

Les contrats et formats précis sont définis dans les Route Handlers et les modules métier correspondants. Les endpoints ne doivent pas être considérés comme publiquement utilisables sans les clés et autorisations prévues.

## Installation et développement local

### Prérequis

- Node.js compatible avec la version utilisée par le projet et Next.js 16.
- npm.
- Un projet Supabase (PostgreSQL et Auth).
- Les accès aux services optionnels que vous souhaitez tester : stockage média, paiement, rate limiting ou intégrations partenaires.

### Installation

```bash
git clone https://github.com/refontiq-dotcom/Sejoura.git
cd Sejoura
npm install
```

Copiez le fichier d’exemple :

```bash
cp .env.example .env.local
```

Renseignez les variables nécessaires à votre environnement dans `.env.local`. Les variables publiques Supabase servent au client et au rendu de l’application ; les clés de service, identifiants de paiement et secrets de webhook doivent rester exclusivement côté serveur.

Démarrez le serveur de développement :

```bash
npm run dev
```

L’application est alors accessible par défaut sur [http://localhost:3000](http://localhost:3000).

### Commandes utiles

| Commande | Utilité |
|---|---|
| `npm run dev` | Démarrer Next.js en développement |
| `npm run build` | Construire l’application pour la production |
| `npm run start` | Démarrer le serveur de production local |
| `npm run lint` | Exécuter ESLint |
| `npm test` | Exécuter les tests Vitest |
| `npm run test:db` | Exécuter les tests de régression de base de données |
| `npm run db:push` | Appliquer les migrations selon la configuration du projet |

> **Attention :** les commandes de base de données peuvent modifier un environnement Supabase. Utilisez une base de développement ou de test et vérifiez la cible configurée avant toute exécution.

## Configuration

Le fichier [`.env.example`](.env.example) documente les variables d’environnement attendues. Selon les fonctionnalités utilisées, la configuration peut inclure :

| Domaine | Variables / paramètres |
|---|---|
| Supabase | `NEXT_PUBLIC_SUPABASE_URL`, clé publique, `SUPABASE_SERVICE_ROLE_KEY` |
| Base de données | `DATABASE_URL` pour les scripts de migration |
| Protection des API | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` |
| Wave | `WAVE_API_KEY`, `WAVE_WEBHOOK_SECRET` |
| TrouveTou | `TROUVETOU_SYNC_URL`, `TROUVETOU_ADS_URL`, `TROUVETOU_API_KEY` |
| Tâches planifiées | `CRON_SECRET` (selon les routes protégées) |
| Accès employés | `PIN_PEPPER` |
| Médias Cloudflare R2 | Identifiants et paramètres du bucket R2, documentés dans le code de stockage |

Ne renseignez jamais de vraies valeurs de secrets dans le dépôt, les issues, les captures d’écran ou les logs partagés.

## Qualité logicielle et tests

Le dépôt contient des tests couvrant plusieurs domaines fonctionnels, notamment :

- Moteur de tarification et calculs de dates.
- Réservations, conflits de chambres et prévention des doubles réservations.
- Réservations externes et idempotence.
- Factures PDF, partage et QR code.
- Comptabilité, rapports et analytics.
- Détection d’anomalies et suggestions.
- Ménage et estimations de charge.
- Médias, stockage et panoramas.
- Authentification des intégrations TrouveTou.
- Régressions métier liées à la base de données.

Pour contribuer, exécutez au minimum les contrôles adaptés aux fichiers modifiés. La réussite d’un test local ne remplace pas la validation des intégrations avec leurs environnements et comptes marchands réels.

## Documentation complémentaire

- [Exigences techniques — réservations de tiers](docs/TRD-third-party-reservations.md)
- [Médias et photos panoramiques 360°](docs/medias-photos-360.md)
- [Intégration Super Admin / Control Center](docs/SUPER_ADMIN_INTEGRATION.md)
- [Variables d’environnement](.env.example)
- [Migrations Supabase](supabase/migrations/)

## Périmètre et transparence

Séjoura est un produit en évolution. La présence d’un adaptateur, d’une route API ou d’un module dans le dépôt ne signifie pas qu’un fournisseur externe est activé sur chaque environnement ni que tous les scénarios ont été validés en production.

Quelques distinctions importantes :

- Les paiements réels nécessitent les comptes marchands, identifiants et webhooks du fournisseur concerné.
- Les fonctionnalités PI-SPI dépendent de l’accès fourni par une banque ou un partenaire habilité.
- Les panoramas 360° doivent être produits en amont ; Séjoura en vérifie la compatibilité.
- Les notifications planifiées nécessitent la configuration des tâches et secrets correspondants.
- Les anciennes données et migrations d’abonnement peuvent subsister pour compatibilité, mais les forfaits ne font plus partie du parcours produit actuel.
- Les fonctions d’analyse et de suggestion assistent les équipes ; les décisions opérationnelles restent sous leur responsabilité.

Cette documentation décrit le périmètre identifiable dans le code du dépôt. Elle ne constitue pas une promesse de disponibilité universelle de chaque intégration.

## Vision produit

Séjoura a vocation à devenir un outil de gestion unifié pour les résidences meublées, hôtels et autres établissements d’hébergement : un système dans lequel les opérations quotidiennes, les équipes, les finances et la distribution en ligne travaillent à partir d’informations cohérentes.

L’intégration avec TrouveTou donne à cette approche une dimension supplémentaire : **ne pas seulement gérer les chambres, mais aussi aider les établissements à présenter et commercialiser leur offre auprès des voyageurs.**

---

<p align="center">
  <strong>Séjoura — Gérer mieux. Accueillir sereinement. Développer son activité.</strong>
</p>

---

## Licence

Séjoura est un logiciel propriétaire. Le code source est publié sur GitHub à des fins de présentation, de consultation et d’évaluation du projet. Cette visibilité ne constitue pas une autorisation de réutiliser le logiciel.

Sauf autorisation écrite préalable du titulaire des droits, toute copie, reproduction, modification, redistribution, publication, mise à disposition ou exploitation commerciale de tout ou partie du code de Séjoura est interdite.

Le projet est distribué **sans licence open source**. Les composants, bibliothèques et ressources de tiers restent soumis à leurs propres licences et conditions. Les marques, logos, noms commerciaux et éléments graphiques ne sont pas concédés par le présent dépôt.

Consultez le fichier [LICENSE](LICENSE) à la racine du dépôt pour connaître les conditions applicables.
