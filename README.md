This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


1. Why do we await params in Next.js 16?
- In Next.js 16, params is a Promise instead of a plain object. The route values may not be known yet when rendering starts, so Next.js lets the page start working and wait for them only when needed. That's why the page is async and reads const { slug } = await params.
2. When does loading.tsx show, and when does error.tsx show?
- loading.tsx shows while the page is still waiting on something slow, such as our 2-second delay or a data fetch, and it is replaced when the page is ready. error.tsx shows when something throws an error while the page renders, like /projects/broken, and it replaces the page with a message and a Try again button.
3. Why must error.tsx start with "use client"?
- An error boundary has to react to errors and handle user actions like clicking Try again. That needs client-side React features (state, event handlers) that Server Components don't have, so the file must be a Client Component.

1. Which of your files are Client Components, and why?
- `app/projects/project-search.tsx` is a Client Component because it uses `useState` and an `onChange` event handler to update the search query and filter projects in the browser.
- `app/projects/[slug]/favorite-button.tsx` is also a Client Component because it uses state and a click handler to toggle the Favorite button.

2. Why is your `/projects` page not a Client Component?
- `/projects` reads and provides the local `projects` data, so it stays a Server Component and passes that data to `ProjectSearch` as a prop. Only the interactive search UI needs to run as a Client Component.

3. How does the list get from the server page to the search box?
- The Server Component in `app/projects/page.tsx` passes the `projects` array to `ProjectSearch`. `ProjectSearch` stores the current query in client state and filters the received array before rendering matching links.