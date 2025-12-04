# resume-tailwind-nextjs

This repository is a simple, customizable Resume/CV template built with Next.js (App Router) and Tailwind CSS. It includes a client-side theme toggle (light/dark) using `next-themes`.

## Summary

- Resume/CV starter template built with Next.js.
- Client-side light/dark theme switching with `next-themes`.
- Component-based layout: header, about, work experience, education, contacts.

## Features

- Fast local development (`npm run dev`).
- Theme toggle button fixed at the top-right (switches light/dark).
- Theme-aware styles using CSS variables and a `.dark` class.
- Optimized profile image with `next/image`.

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS
- next-themes

## Quick Start

From the project root:

```
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

Note: `next-themes` applies a `dark` or `light` class on the `html` element on the client. To reduce React hydration warnings caused by client-side class changes, the root `html` element uses `suppressHydrationWarning` in `app/layout.tsx`.

## Scripts

- Development: `npm run dev`
- Build: `npm run build`
- Start (after build): `npm run start`
- Lint: `npm run lint`

## Theme (Light / Dark)

The project uses `next-themes` for theme management:

- `app/components/ThemeProvider.tsx` sets `ThemeProvider attribute="class" defaultTheme="system"`, which toggles the `.dark` class on the `html` element.
- `app/components/ThemeToggle.tsx` is a fixed button that calls `setTheme("dark" | "light")` on click.
- Colors are defined in `app/globals.css` using CSS variables (`--background`, `--foreground`, `--muted`) and change when the `.dark` class is present.

If you prefer Tailwind's `dark:` utilities, add `darkMode: 'class'` to `tailwind.config.js`.

## Important Files

- `app/layout.tsx` — root layout containing the ThemeProvider and the toggle button.
- `app/page.tsx` — main page with CV content.
- `app/globals.css` — global styles and theme variables.
- `app/components/ThemeProvider.tsx` — next-themes provider (client).
- `app/components/ThemeToggle.tsx` — top-right theme toggle button.
- `app/components/ProfileHeader.tsx` — profile header and image.
- `app/components/About.tsx` — About section (data in `app/data/about.json`).
- `app/components/WorkExperience.tsx`, `ExperienceItem.tsx` — work history.
- `app/components/Education.tsx` — education section.
- `app/components/Contacts.tsx`, `ContactsItem.tsx` — contact info.

## Known Notes / Caveats

- Hydration warnings: because `next-themes` modifies the `html` element class on the client, server-rendered HTML may differ from the client. `suppressHydrationWarning` is used to reduce visible warnings. A cleaner alternative is an inline script that applies the correct class server-side before React hydrates.
- Browser extensions (e.g. Dark Reader) can inject inline styles or attributes into the DOM before React hydrates, causing mismatches. In some critical subtrees (e.g. the profile image), `suppressHydrationWarning` is applied.

## Styling & Accessibility

- Colors for dark mode are controlled by `--foreground` and `--muted` variables in `app/globals.css`. Adjust these variables if you need stronger contrast.
- For WCAG-compliant color contrast, consider testing and adjusting the variables accordingly.

## Contributing

1. Fork the repository
2. Create a feature branch (e.g. `feat-branch`)
3. Commit your changes
4. Open a Pull Request
