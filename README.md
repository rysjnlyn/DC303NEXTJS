# Lab 1: Personal Site with Next.js

My personal site built with Next.js. Pages: Home, About, Projects, and a page for each project (`/projects/[slug]`).

Run it with `npm run dev` and open http://localhost:3000.

Try these URLs:

- `/projects` shows the list of my projects
- `/projects/cleartrack` shows one project (after a 2-second demo delay so the loading screen can be seen)
- `/projects/broken` triggers the error screen
- `/projects/anything-else` shows the not-found screen

## Answers

**1. Why do we `await params` in Next.js 16?**

In Next.js 16, `params` is a Promise, not a plain object. Next.js may not know the route values yet when it starts rendering the page, so the page has to wait for them with `await` before it can use `slug`.

**2. When does `loading.tsx` show, and when does `error.tsx` show?**

`loading.tsx` shows while the page is still waiting to finish, like in my project during the 2-second delay. When the page is ready, it replaces the loading screen. `error.tsx` shows when something throws an error while the page is rendering, like visiting `/projects/broken`. It replaces the page with the error message and the Try again button.

**3. Why must `error.tsx` start with `"use client"`?**

An error boundary needs to keep track of the error and react to what the user does. The Try again button uses `onClick` and `retry`, and only Client Components can do that. Server Components cannot handle clicks.
