# Pressing Saint Pio — Web

Frontend Next.js (App Router) — site vitrine + interfaces gérant / zone / livreur.

## Installation

```bash
npm install
cp .env.local.example .env.local
# NEXT_PUBLIC_API_URL pointe déjà vers l'API Railway en production

npm run dev
```

Ouvre http://localhost:3000 — la page d'accueil teste en direct la connexion
à l'API (`GET /zones`) et affiche si ça répond.

## Structure

```
app/
  page.tsx         → site vitrine (public), teste la connexion API
  gerant/page.tsx   → interface gérant (à construire)
  zone/page.tsx     → interface équipe de zone (à construire)
  livreur/page.tsx  → interface livreur (à construire)
lib/
  api.ts           → client API (fetch vers NEXT_PUBLIC_API_URL)
```

## Isolation des comptes

Comme pour l'API, ce projet utilise des comptes GitHub / Vercel dédiés,
séparés de NFAKO / CK Dress ERP. Voir le README de `pressing-saint-pio-api`
pour la méthode (clé SSH dédiée, tokens scopés).

## Prochaines étapes

- Construire l'interface Gérant (tableau de bord, zones, commandes)
- Construire l'interface Agent de zone (kanban)
- Construire l'interface Livreur (collectes/livraisons)
- Ajouter l'authentification (connexion via l'API `/auth/login`)
- Construire le vrai formulaire de commande client
