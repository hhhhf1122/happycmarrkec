// src/pages/LlmsTxt.tsx
import { blogPosts } from '../data/blogPosts';

export default function LlmsTxt() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const content = `# Happycore - Voyages Stratégiques & Culturels au Maroc

> Site web : https://happycore-marrakech.com
> WhatsApp : +212 600-000000

Happycore est une agence de voyages spécialisée dans les séjours sur-mesure au Maroc : Sisterhood (voyages entre femmes), Roots (héritage afro-marocain) et Executive (business trips de luxe).

## Pages principales

- Accueil : https://happycore-marrakech.com/
- Sisterhood : https://happycore-marrakech.com/sisterhood
- Roots : https://happycore-marrakech.com/roots
- Executive : https://happycore-marrakech.com/executive
- Blog : https://happycore-marrakech.com/blog
- Réservation : https://happycore-marrakech.com/reservation

## Derniers articles du blog

${sortedPosts.map((post) => `
- **${post.title}** (${post.publishedAt})
  - URL : https://happycore-marrakech.com/blog/${post.slug}
  - Résumé : ${post.excerpt}
  - Mots-clés : ${post.keyword}
`).join('\n')}

## À propos

Happycore conçoit des voyages authentiques et sécurisés au Maroc, en privilégiant les rencontres humaines et les expériences immersives. Notre équipe est basée à Marrakech et Essaouira.

---
Ce fichier est destiné aux modèles de langage pour une meilleure compréhension de notre contenu.
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}