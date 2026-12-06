# Gema Andhika Hasan — Portfolio

A responsive React single-page portfolio built with Vite. Page sections are separate components and all editable site content is centralized in `src/data.js`.

## Run locally

1. Install [Node.js LTS](https://nodejs.org/).
2. Run `npm install` from this folder.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` to create the production site in `dist/`; use `npm run preview` to review that build locally.
5. Run `npm run format` to format the source files with Prettier.

## Customize the portfolio

Start with `src/data.js`. It contains profile information and links, navigation labels, hero content, bio, focus areas, experience entries, project case studies, skills, education, contact form labels and messages, and footer text. Edit the values and arrays there; the section components read from that data file.

- **Profile/photo:** Replace the sample email and LinkedIn link, update your location and initials, and set `profile.portrait` to an image in `public/` (for example `/gema.jpg`). If the portrait path is empty, the initials placeholder is shown.
- **CV:** Put your PDF in `public/` and set `profile.cv` to its path, such as `/gema-cv.pdf`.
- **Experience and projects:** Replace all sample entries with real roles, dates, contributions, project descriptions, and outcomes. Add or remove entries by editing their arrays.
- **Colors and fonts:** Edit the CSS variables at the top of `src/style.css`. The same tokens are exposed to Tailwind in `tailwind.config.js`.

## Project structure

```text
src/
  components/   Header, footer, each page section, and shared section heading
  data.js       All editable portfolio content and UI copy
  main.jsx      App composition and scroll reveal behavior
  style.css     Responsive styles, theme tokens, dark mode
```

## Deploy

- **Vercel:** Import the repository, use `npm run build` as the build command and `dist` as the output directory.
- **Netlify:** Import the repository, use `npm run build` as the build command and `dist` as the publish directory.

The contact form is front-end only and opens a prefilled email in the visitor’s email app. Dark mode follows the visitor’s system preference initially and remembers their manual choice in local storage.
