# Design Document

## Overview

Cette conception détaille la transformation complète de la page d'accueil du template existant pour créer une vitrine professionnelle adaptée à BIOLYNX & TIC BÉNIN. L'approche consiste à conserver la structure technique du template tout en remplaçant intégralement le contenu, les visuels et les données pour refléter l'identité et les services de l'entreprise médicale béninoise.

## Architecture

### Structure de la page maintenue
La page d'accueil conservera sa structure actuelle avec les sections suivantes, mais avec un contenu entièrement personnalisé :

1. **HeroSection** - Hero principal avec message d'accueil BIOLYNX
2. **ServicesSection** - Les 5 domaines d'activités médicales
3. **AboutSection** - Histoire et mission de l'entreprise
4. **TickerSlider** - Slider avec les certifications et partenaires
5. **ShowcaseSection** - Projets et références hospitalières
6. **TeamSection** - Équipe dirigeante (si applicable)
7. **TestimonialSlider** - Témoignages de clients hospitaliers
8. **VideoSection** - Vidéo de présentation des installations
9. **CountersSection** - Statistiques de l'entreprise
10. **CallToActionSection** - Appel à l'action pour devis médical
11. **LatestPostsSection** - Actualités et réalisations récentes
12. **PartnersSection** - Partenaires internationaux

## Components and Interfaces

### 1. Hero Section Customization
**Fichier cible :** `src/data/sections/hero.json`

```json
{
  "title": "BIOLYNX & TIC BÉNIN",
  "subtitle": "Votre partenaire de confiance pour les équipements médicaux au Bénin",
  "description": "Depuis 2014, nous distribuons des équipements et consommables de qualité aux infrastructures hospitalières sur tout le territoire national et dans toute la sous-région.",
  "button": {
    "label": "Découvrir nos services",
    "link": "/services"
  },
  "image": "/images/hero-medical-equipment.jpg",
  "features": [
    "Distribution d'équipements médicaux",
    "Installation et maintenance",
    "Production d'oxygène médical"
  ]
}
```

### 2. Services Section Customization
**Fichier cible :** `src/data/sections/services.json`

```json
{
  "title": "Nos Domaines d'Activités",
  "subtitle": "Des solutions complètes pour le secteur médical",
  "services": [
    {
      "icon": "/images/serv-icon-medical-devices.png",
      "title": "Dispositifs Médicaux",
      "description": "Importation et distribution de dispositifs médicaux de qualité internationale",
      "link": "/services/dispositifs-medicaux"
    },
    {
      "icon": "/images/serv-icon-installation.png", 
      "title": "Installation & Maintenance",
      "description": "Installation et maintenance professionnelle des dispositifs médicaux",
      "link": "/services/installation-maintenance"
    },
    {
      "icon": "/images/serv-icon-hospital-construction.png",
      "title": "Construction Hospitalière", 
      "description": "Construction et équipement complet des hôpitaux",
      "link": "/services/construction-hospitaliere"
    },
    {
      "icon": "/images/serv-icon-oxygen.png",
      "title": "Oxygène Médical",
      "description": "Production locale d'oxygène médical de haute pureté",
      "link": "/services/oxygene-medical"
    },
    {
      "icon": "/images/serv-icon-medical-fluids.png",
      "title": "Fluides Médicaux",
      "description": "Installation et maintenance des réseaux de fluides médicaux",
      "link": "/services/fluides-medicaux"
    }
  ]
}
```

### 3. About Section Customization
**Fichier cible :** `src/data/sections/about.json`

```json
{
  "title": "Qui Sommes-Nous ?",
  "subtitle": "Une expertise reconnue depuis 2014",
  "description": "BIOLYNX & TIC BENIN est une société à responsabilités limitées installée au Bénin depuis 2014. Elle a pour mission principale de distribuer des équipements et consommables de qualité aux infrastructures hospitalières sur tout le territoire national et dans toute la sous-région.",
  "mission": "Notre leitmotiv est la santé et le développement durable.",
  "vision": "Rendre disponible les meilleures infrastructures et technologies médicales au Bénin et en Afrique de façon durable.",
  "values": [
    "Des partenariats internationaux avec des leaders mondiaux",
    "Des solutions complètes et intégrées de la conception à l'exécution",
    "L'innovation au service de la santé",
    "La proximité et l'écoute des décideurs et patients"
  ],
  "image": "/images/biolynx-about-image.jpg",
  "signature": "/images/signature-biolynx.png"
}
```

### 4. Projects/Showcase Section Customization
**Fichiers cibles :** `src/data/projects/` (nouveaux fichiers MD)

Création de fichiers markdown pour chaque projet majeur :
- `chu-mere-enfant-lagune.md`
- `pediatrie-oncologie-oueme.md` 
- `scanner-borgou-alibori.md`
- `laboratoire-ancq.md`
- `hopital-tanguieta.md`
- `maternite-attitogon.md`

### 5. Counters Section Customization
**Fichier cible :** `src/data/sections/counters.json`

```json
{
  "counters": [
    {
      "number": "10",
      "suffix": "+",
      "title": "Années d'Expérience",
      "description": "Au service de la santé"
    },
    {
      "number": "50",
      "suffix": "+", 
      "title": "Projets Réalisés",
      "description": "Infrastructures hospitalières"
    },
    {
      "number": "15",
      "suffix": "+",
      "title": "Partenaires",
      "description": "Internationaux de confiance"
    },
    {
      "number": "100",
      "suffix": "%",
      "title": "Satisfaction Client",
      "description": "Qualité garantie"
    }
  ]
}
```

### 6. Call to Action Customization
**Fichier cible :** `src/data/sections/call-to-action.json`

```json
{
  "title": "Besoin d'équipements médicaux ?",
  "subtitle": "Contactez-nous pour un devis personnalisé",
  "description": "Notre équipe d'experts vous accompagne dans le choix et l'installation de vos équipements médicaux.",
  "button": {
    "label": "Demander un devis",
    "link": "/contact"
  },
  "background": "/images/cta-medical-bg.jpg"
}
```

## Data Models

### Project Data Structure
Chaque projet dans `src/data/projects/` suivra cette structure :

```markdown
---
title: "Centre Hospitalier Universitaire de la Mère et de l'Enfant Lagune"
category: "Installation de fluides médicaux"
client: "CHU-MEL"
date: "2023"
location: "Cotonou, Bénin"
image: "/images/project-chu-mel.jpg"
gallery: [
  "/images/project-chu-mel-1.jpg",
  "/images/project-chu-mel-2.jpg"
]
---

# Installation de réseau de distribution de fluides médicaux

## Description du projet
Installation complète du réseau de distribution de fluides médicaux pour le Centre Hospitalier Universitaire de la Mère et de l'Enfant Lagune.

## Services fournis
- Conception du réseau de fluides médicaux
- Installation des canalisations
- Mise en service et tests
- Formation du personnel technique

## Résultats
Amélioration significative de la qualité des soins grâce à un approvisionnement fiable en oxygène médical et autres fluides essentiels.
```

### Posts Data Structure
Les actualités dans `src/data/posts/` suivront cette structure :

```markdown
---
title: "Don d'équipements au Ministère de la Santé"
date: "2023-12-15"
category: "Actualités"
author: "BIOLYNX & TIC BÉNIN"
image: "/images/don-ministere-sante.jpg"
excerpt: "BIOLYNX & TIC BENIN a fait un don de 50 bouteilles d'oxygène, de 3500 tests PCR et de 3500 kits de prélèvement au Ministère de la Santé."
---

# Don d'équipements au Ministère de la Santé

BIOLYNX & TIC BENIN a fait un don de 50 bouteilles d'oxygène, de 3500 tests PCR de dépistage COVID et de 3500 kits de prélèvement au Ministère de la Santé dans le cadre de la riposte contre la pandémie du coronavirus.

Cette initiative s'inscrit dans notre engagement pour la santé publique au Bénin...
```

## Error Handling

### Image Fallbacks
- Prévoir des images par défaut pour tous les visuels
- Optimiser les images pour le web (format WebP avec fallback)
- Implémenter le lazy loading pour les performances

### Content Validation
- Vérifier que tous les fichiers JSON sont valides
- S'assurer que tous les liens internes fonctionnent
- Valider que les données markdown sont correctement formatées

## Testing Strategy

### Content Testing
1. **Vérification du contenu** : S'assurer que tout le contenu BIOLYNX est correctement affiché
2. **Test des liens** : Vérifier que tous les liens internes et externes fonctionnent
3. **Test responsive** : Valider l'affichage sur mobile, tablette et desktop
4. **Test de performance** : Mesurer les temps de chargement avec le nouveau contenu

### Visual Testing
1. **Cohérence visuelle** : Vérifier que le thème médical est cohérent
2. **Test des images** : S'assurer que toutes les images se chargent correctement
3. **Test des couleurs** : Valider que les couleurs reflètent l'identité médicale

### Functional Testing
1. **Navigation** : Tester tous les liens de navigation
2. **Formulaires** : Vérifier le fonctionnement du formulaire de contact
3. **Sliders** : Tester le bon fonctionnement des carrousels
4. **Animations** : Valider les animations et transitions

## Implementation Notes

### Priorités d'implémentation
1. **Phase 1** : Contenu textuel (JSON files)
2. **Phase 2** : Images et visuels médicaux
3. **Phase 3** : Projets et actualités (MD files)
4. **Phase 4** : Optimisations et tests finaux

### Considérations techniques
- Conserver la structure technique existante du template
- Utiliser les mêmes composants React existants
- Maintenir la compatibilité avec Next.js
- Préserver les fonctionnalités de performance (SSG, optimisation d'images)

### Assets requis
- Logo BIOLYNX & TIC BÉNIN
- Images d'équipements médicaux
- Photos des projets réalisés
- Icônes adaptées au secteur médical
- Images de fond professionnelles