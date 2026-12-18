# Détours
Site d’agence de voyage au Togo : Next.js (`web`) et NestJS (`api`). Node 22.13 ou plus.

## Lancement local
1. Configurez les variables d’environnement :
   - Dans `api/`, créez un fichier `.env` (copiez `.env.example`).
   - Dans `web/`, créez un fichier `.env.local` (copiez `.env.local.example`).

2. Lancez les serveurs :
   - API : `cd api && npm install && npm run dev`
   - Web : `cd web && npm install && npm run dev`

Site : http://localhost:3000. Panel Admin : http://localhost:3000/admin.
Le mot de passe par défaut est celui défini dans `ADMIN_TOKEN`.

## Avant la mise en ligne
- Remplacer les photos de `web/public/img` (ce sont celles du modèle). Les destinations gérées dans l'admin acceptent des noms de fichiers (ex: `ma_photo.jpg`) ou des URLs complètes.
- Choisir le nom et les prix (`web/lib/data.ts`), inventés pour l’instant ; remplacer la vidéo (`web/public/video`), faire valider les textes des destinations, ajouter les vrais contacts.
- Sauvegarder régulièrement le fichier SQLite.

Design d’origine : Bedimcode.

## Paiement
Simulé : aucun argent ne circule. Ne pas définir `PAIEMENT_SIMULE` en production. Placer les logos officiels dans `web/public/paiement/mixx.png` et `flooz.png`.
