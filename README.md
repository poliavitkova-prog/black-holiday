# Black Holiday

Plan your metal festival trip in a couple of minutes. Answer 10 quick questions and Black Holiday suggests festivals that match your taste, then builds a trip plan around the one you pick.

**Live site:** https://black-holiday.vercel.app

## Features

- **10-question quiz:** subgenres, time of year, trip length, budget, starting point, travel radius, travel modes, where to sleep, who's coming and what matters most.
- **Festival recommendations:** real festivals in Europe, the Americas and Asia, matched to your answers. Each name links to the festival's official website.
- **Trip plan for the festival you choose:**
  - **Getting there:** travel options from your starting point. You pick one, and the rest of the plan follows that choice.
  - **Budget per person:** includes the travel option you picked.
  - **Timeline:** what to book and when.
  - **Crew tips:** advice for the people you're going with.
  - **Packing checklist:** includes items for the journey.
- **PDF download:** clickable festival links and tickable checkboxes, so you can keep your plan without an account.
- **Light and dark mode:** dark by default. The sun and moon button in the header switches to a green festival field, with a joke.
- **No answers or plans saved in your browser:** they are gone when you close or reload the page. Only the light or dark choice is remembered.
- **Message form** at the bottom of every page, for private improvement feedback or a testimonial: messages go through [Web3Forms](https://web3forms.com), so there is no database. The access key is in `src/content/feedback.ts`. Without a key, the form is a demo that sends nothing.
- **Testimonials** are added in [Pages CMS](https://app.pagescms.org) (settings in `.pages.yml`), which saves them in `src/content/testimonials.json`.
- **No account, no AI, no tracking:** recommendations come from simple rules in plain TypeScript.
- **Accessible and responsive:** semantic HTML, keyboard friendly, honours reduced motion, and works on mobile.
- **Security headers:** a Content Security Policy and related headers, set in `next.config.ts`.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript
- CSS Modules with shared colour tokens in `globals.css`
- [jsPDF](https://github.com/parallax/jsPDF) for the PDF download, loaded only when you click it
- Deployed on [Vercel](https://vercel.com)

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run lint         # ESLint
npm run check:a11y   # accessibility scan of every page and the quiz, in light and dark mode (build first; needs Google Chrome)
```

## Making changes

The project's rules and the steps for a change are in [AGENTS.md](AGENTS.md). Each pull request starts with an accessibility checklist, and GitHub runs the code check and the accessibility scan on it (`.github/workflows/checks.yml`).

## Project structure

```
src/
  app/              pages: home, how it works, questions, guides, FAQ, about, privacy, disclaimer and quiz (/plan), plus the shared layout and global styles
  components/       header, footer, page sections, breadcrumbs, feedback form, floating buttons
  components/quiz/  quiz flow and plan result
  content/          menu and footer links, page copy, guides, feedback
  lib/              location suggestions for the feedback form
  lib/quiz/         questions, festival data, plan rules, PDF export
```

## Colours

| Role       | Hex       |
|------------|-----------|
| Primary    | `#818CF8` |
| Secondary  | `#34D399` |
| Accent     | `#F472B6` |
| Background | `#0F172A` |
| Text       | `#E2E8F0` |

## Disclaimer

Festival dates, prices and travel costs are estimates. Always check the official festival website before you book.
