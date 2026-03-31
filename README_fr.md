# qbt-bulk-trackers-manager

Langue : [English](README.md) | Français

![Manifest V3](https://img.shields.io/badge/Manifest-V3-2563eb)
![qBittorrent](https://img.shields.io/badge/qBittorrent-WebUI-16a34a)
![License](https://img.shields.io/badge/License-MIT-111827)

Boîte à outils professionnelle de gestion des trackers pour qBittorrent WebUI.

Cette extension injecte une boîte à outils dédiée dans qBittorrent pour gérer les trackers en masse avec un flux de prévisualisation sécurisé, une progression détaillée lot par lot, des presets d'opérations et des journaux exploitables.

## Fonctionnalités

- Opérations en masse : ajouter, supprimer, remplacer, dédupliquer des trackers.
- Ciblage avancé : filtres par catégorie, tag et sous-chaîne de tracker.
- Mise à jour en direct : les changements catégorie/tag/filtre actualisent le périmètre ciblé et la preview en temps réel.
- Mode preview : inspection de l'impact avant toute écriture.
- Panneau de progression batch : suivi détaillé de la preview et de l'exécution.
- Onglet Logs : journaux structurés avec export et nettoyage.
- Presets : sauvegarde et réutilisation de modèles d'opérations.
- Gestion API rétrocompatible pour les anciennes variantes de qBittorrent.

## Prérequis

- qBittorrent WebUI activé et accessible depuis votre navigateur.
- Session authentifiée active dans qBittorrent WebUI.

## Installation

### Navigateurs Chromium (Chrome, Edge, Brave, Vivaldi)

1. Ouvrez la page des extensions du navigateur.
2. Activez le mode développeur.
3. Cliquez sur Charger l'extension non empaquetée.
4. Sélectionnez le dossier du projet qbt-bulk-trackers-manager.
5. Ouvrez qBittorrent WebUI.
6. Allez dans Outils > Trackers Toolbox.

### Navigateurs Gecko (Firefox)

Installation de développement et temporaire :

1. Ouvrez about:debugging.
2. Cliquez sur This Firefox.
3. Cliquez sur Load Temporary Add-on.
4. Sélectionnez manifest.json de ce projet.
5. Ouvrez qBittorrent WebUI.
6. Allez dans Outils > Trackers Toolbox.

Note pour l'installation permanente :

- Pour une installation persistante sur Firefox, empaquetez et signez l'extension selon les politiques Mozilla Add-ons.

## Workflow d'utilisation

1. Ouvrez Outils > Trackers Toolbox dans qBittorrent WebUI.
2. Cliquez sur Refresh catalog.
3. Sélectionnez une opération.
4. Appliquez des filtres optionnels.
5. Renseignez les champs trackers quand nécessaire.
6. Cliquez sur Build preview et inspectez les torrents impactés.
7. Laissez le mode Preview activé pour simuler, ou désactivez-le pour appliquer les changements.
8. Cliquez sur Execute current operation.

## Indicateurs de progression par batch

L'onglet Actions inclut une carte Batch progress dédiée avec deux canaux :

- Preview : affiche la progression des lots d'analyse pendant la préparation des données d'impact.
- Execution : affiche la progression des lots d'écriture pendant les opérations add, remove, replace ou deduplicate.

Pour chaque canal, l'interface affiche :

- Un compteur de lots au format fait/total.
- Une barre de progression visuelle.
- La phase en cours, les éléments traités et le temps écoulé.
- Le résumé du dernier lot traité.

Chaque lot d'exécution est aussi journalisé dans l'onglet Logs avec index global et local pour faciliter le diagnostic.

Les mises à jour de filtres en direct sont aussi répercutées dans ce panneau. Quand des champs trackers requis sont manquants, la preview passe en état d'entrée en attente au lieu d'échouer brutalement.

## Entrées des opérations

- Add : nécessite New trackers.
- Remove : nécessite Old trackers.
- Replace : nécessite Old trackers et New trackers.
- Deduplicate : aucune entrée tracker requise.

Comportement de validation :

- Build preview est tolérant : il met à jour le périmètre ciblé en direct et indique les entrées requises en attente si des champs sont incomplets.
- Execute operation est strict : il s'arrête avec une erreur claire si des champs requis sont manquants.

Schémas d'URL de trackers pris en charge :

- http://
- https://
- udp://
- ws://
- wss://

## Débogage et journaux

- Utilisez l'onglet Logs pour les traces d'opérations en direct.
- Exportez les logs en fichier texte pour l'analyse d'incident.
- Gardez le mode Preview activé lors de la validation de filtres à grande échelle.
- Exploitez les détails de progression batch pour localiser les phases longues ou en échec.

## Notes de sécurité

- Ne désactivez pas le mode Preview sur des filtres inconnus sans vérifier l'impact.
- Évitez de partager des URLs de trackers privés dans les logs exportés.
- Gardez qBittorrent WebUI derrière un accès local de confiance ou un réseau protégé.

## Contribution

Voir [CONTRIBUTING.md](CONTRIBUTING.md) pour le workflow de contribution et les règles qualité.

## Licence

Ce projet est distribué sous licence MIT. Voir [LICENSE](LICENSE).
