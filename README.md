
  # Design UI Concepts for CodeForge

  This is a code bundle for Design UI Concepts for CodeForge. The original project is available at https://www.figma.com/design/mdmafhWNesPAMqkXwPBR0W/Design-UI-Concepts-for-CodeForge.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Tutorial content scripts

  - `npm run gen:html` generates the initial HTML tutorial pages.
  - `npm run rewrite:html` rewrites every file in `public/tutorials/html/` into a complete lesson format (Introduction, Syntax, Example, Explanation, Task, Exercise, Solution).
  - `npm run rewrite:html:gemini` rewrites every file in `public/tutorials/html/` using Gemini (requires `GEMINI_API_KEY`).
  - `npm run rewrite:python` rewrites every file in `public/tutorials/python/` into the same complete lesson format (no API key required).
  - `npm run rewrite:python:gemini` rewrites every file in `public/tutorials/python/` using Gemini (requires `GEMINI_API_KEY`).
  - `npm run rewrite:css:gemini` rewrites every file in `public/tutorials/css/` using Gemini (requires `GEMINI_API_KEY`).
  - `npm run gemini:check` verifies your Gemini key can call the API (use this before large rewrites).
  - `npm run rewrite:subtitles:gemini -- --dir public/tutorials/html` rewrites pages into per-subtitle blocks (each subtitle gets Introduction/Syntax/Example/Explanation/Task/Exercise/Solution).
  - `npm run rewrite:all:gemini` rewrites tutorials across all language folders in small batches and stores progress in `tmp/gemini-rewrite-progress.json` (run multiple times to complete).

  ## Google AI Studio (Gemini) API key

  - Put your key in `.env.local` as `GEMINI_API_KEY=...` (do not commit this file).
  - For Node scripts, read it via `process.env.GEMINI_API_KEY` (or import and call `loadEnv()` from `scripts/load-env.mjs` to load `.env.local` automatically).
   
