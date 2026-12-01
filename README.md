# Le Product Engineer — landing

Le site public de [Le Product Engineer](https://leproductengineer.web.app), une formation pour
passer de développeur à Product Engineer.

- **Stack** : Next.js 16 (export statique), React 19, Tailwind 4, TypeScript, Zod
- **Données** : Firebase (Firestore + règles testées sur l'émulateur), Firebase Hosting
- **Monorepo** npm workspaces : `apps/landing`, `packages/ui` (design system), `packages/curriculum`
- **Tests** : Vitest (logique, composants, règles Firestore)

Le contenu des leçons est réservé à la formation : `packages/curriculum` n'en garde que la structure.

```bash
npm install
npm run dev:landing
npm test
```
