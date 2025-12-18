## Strongman Challenge (mock-only)

New Year fitness challenge site for a friend group — **strength, sweat, and beer**.

### Stack

- Next.js (Node runtime)
- TypeScript
- Tailwind CSS

### What’s mocked

- Auth: “Continue with Google” stores a fake session in `localStorage`
- Data: challenges, check-ins, leaderboard are static mocks in `src/lib/mocks.ts`

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Pages

- `/`: landing
- `/login`: mocked Google login
- `/dashboard`: app home (protected)
- `/challenges`: list (protected)
- `/leaderboard`: scores (protected)
- `/profile`: session display (protected)

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
