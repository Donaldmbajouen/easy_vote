# 🗳️ Votechain

**Votechain** est une plateforme SaaS professionnelle et moderne dédiée à la création, la gestion et la monétisation de concours de votes en ligne. Conçue pour offrir une expérience utilisateur fluide et sécurisée, elle s'adapte à tous les types d'événements : concours de beauté, compétitions de talents, élections associatives, etc.

![Votechain Preview](https://images.unsplash.com/photo-1540910419892-f7c748392915?auto=format&fit=crop&q=80&w=1200)

## ✨ Fonctionnalités Clés

- 🚀 **Lancement Rapide** : Créez votre concours en moins de 5 minutes.
- 📱 **Multi-plateforme** : Design responsive optimisé pour mobile (Orange Money, MTN, Wave).
- 💸 **Monétisation Simplifiée** : Commission unique de 10% par vote, sans frais d'abonnement.
- ⚡ **Temps Réel** : Classements et statistiques mis à jour instantanément via WebSocket.
- 🌍 **Couverture Internationale** : Disponible dans plus de 16 pays avec devises locales.
- 🎨 **Personnalisation** : Adaptez le design à votre image de marque (Logo, couleurs, bannières).
- 🛡️ **Anti-fraude** : Systèmes avancés pour garantir l'intégrité de chaque vote.

## 🛠️ Stack Technique

- **Framework** : [React 19](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Langage** : [TypeScript](https://www.typescriptlang.org/)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/)
- **Animations** : [GSAP](https://greensock.com/gsap/) + [ScrollTrigger](https://greensock.com/scrolltrigger/)
- **Composants UI** : [Radix UI](https://www.radix-ui.com/) + [Lucide React](https://lucide.dev/)
- **Routing** : [React Router v7](https://reactrouter.com/)

## 📦 Installation

Suivez ces étapes pour lancer le projet localement :

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/votre-compte/votechain.git
   cd votechain
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

4. **Builder pour la production**
   ```bash
   npm run build
   ```

## 📂 Structure du Projet

```text
votechain/
├── src/
│   ├── components/       # Composants réutilisables (UI & Landing)
│   ├── hooks/            # Hooks personnalisés
│   ├── lib/              # Utilitaires (cn, etc.)
│   ├── pages/            # Pages de l'application (Landing, Concours)
│   ├── App.tsx           # Router et structure globale
│   ├── main.tsx          # Point d'entrée
│   └── index.css         # Styles globaux et variables Tailwind
├── public/               # Assets statiques (images, icons)
├── tailwind.config.ts    # Configuration Tailwind
└── vite.config.ts        # Configuration Vite
```

## 💰 Modèle Économique

- **0€** de frais de création.
- **0€** d'abonnement mensuel.
- **10%** de commission uniquement sur les votes collectés.

---

Développé avec ❤️ pour révolutionner l'organisation des concours en Afrique et dans le monde.
