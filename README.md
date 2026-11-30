# Ghana Wildlife Division website

A modern website for the Ghana Wildlife Division (Forestry Commission of Ghana), built with Next.js 16, React 19 and Tailwind CSS 4. The design follows the Figma redesign "Ghana Wildlife Division – Website Redesign".

## What's in it

| Page | What it does |
| --- | --- |
| `/` | Home: hero, key figures, featured park (Mole), parks, wildlife, visit steps, mandate, latest news, hotline banner |
| `/parks` | All 7 national parks, filterable by landscape (savanna or rainforest) |
| `/parks/<park>` | A page for each park, with visitor information and related parks |
| `/visit` | Visit steps and a **visit enquiry form**. `/visit?park=mole` pre-selects a park |
| `/report` | **Wildlife crime report form**, with an anonymous option |
| `/news` and `/news/<post>` | News list and articles, written as Markdown files |

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check a production build: `npm run build`, then `npm start`.

## Where to edit things

- **Contact details, hotline, fees, hours**: `src/lib/site.ts`. Replace every `[BRACKETED]` value.
- **Parks**: `src/lib/parks.ts`. Each park's text, highlights, wildlife, activities and directions.
- **Photos**: put images in `public/images/parks/` and set `image: "/images/parks/mole.jpg"` on the park in `src/lib/parks.ts`. Until a photo is set, a labelled placeholder shows.
- **News**: add a Markdown file to `content/news/`. Copy `_template.md` to get started (files starting with `_` are ignored).
- **Colours and fonts**: `src/app/globals.css` (they match the "Brand" variables in the Figma file).

## How the forms deliver submissions

Both forms validate on the server, block simple spam bots, and give the visitor a reference number.

- **With email set up**: copy `.env.example` to `.env.local` and fill in the SMTP settings from your email provider. Enquiries go to `ENQUIRY_TO`, reports go to `REPORT_TO`.
- **Without email set up**: submissions are saved to `data/submissions/visit-enquiry.jsonl` and `data/submissions/wildlife-report.jsonl`. This is for local testing only. Most hosts don't keep these files, so set up email before going live.

Anonymous wildlife reports never include the reporter's name or contact details.

## Deploying

The easiest option is [Vercel](https://vercel.com) (free tier): push this folder to a GitHub repository, import it into Vercel, and add the environment variables from `.env.example` in the project settings. Any host that runs Node.js also works (`npm run build && npm start`).

## Before launch

- [ ] Replace all `[BRACKETED]` placeholders (search the project for `[`)
- [ ] Add real photos, with photo credits
- [ ] Confirm park facts, fees, hours and directions with the Division
- [ ] Set up email for the forms and send a test of each
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain
