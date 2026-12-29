# Happycore Marrakech

Le site https://happycore-marrakech.com : React, Vite et Tailwind, en français, anglais et arabe.

## Sur un ordinateur

```sh
npm ci
cp .env.example .env   # puis remplir les valeurs
npm run dev            # le site en développement
npm run build          # la version à publier, dans dist/
```

## Publication

Cloudflare publie le site à chaque changement de la branche `main`. Réglages du projet Cloudflare
`happycoremarrkech` (le même nom que dans `wrangler.jsonc`) :

| Réglage | Valeur |
|---|---|
| Dépôt et branche | `hhhhf1122/happycmarrkec`, `main` |
| Commande de build | `npm run build` |
| Commande de déploiement | `npx wrangler deploy` |
| Variables de build | celles de `.env.example` |

Les variables se mettent dans **Settings > Build > Variables**, pas dans les variables d'exécution : le site les lit
au moment du build. Sans `VITE_APPS_SCRIPT_URL` ou `VITE_WHATSAPP_NUMBER`, le build s'arrête et le site en ligne
ne change pas.

Pour revenir en arrière : Cloudflare > `happycoremarrkech` > Deployments, puis choisir une version précédente.
