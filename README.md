# Rahul Ojha's portfolio

Built with Vue 3, Vite and SCSS. The app uses TypeScript and the Composition API in the root component and data loader. Existing JavaScript components can be migrated individually.

## Run locally

Install [Node.js](https://nodejs.org/) with npm. These steps were tested with Node.js 24 and npm 11.

From the project root (the folder containing `package.json`), install the dependencies and start the Vue development server.

```sh
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. If port 5173 is busy, use the **Local** URL printed in the terminal.

The page reloads as you edit Vue components. To change the portfolio content, edit [public/data.json](public/data.json) and refresh the page.

Press `Ctrl+C` to stop the server. To start it again, rerun just the `npm run dev` command.

## Show or hide sections

Edit `sectionVisibility` at the top of [public/data.json](public/data.json). For example, set `"articles": false` to hide Articles. Set it back to `true` to show it again. Missing settings default to visible.

The switches control the page, navigation, footer links, search results and related buttons. Hiding About also hides skills. Hiding Contact removes the floating contact button.

Refresh the page after saving. The development server uses [src/assets/data.json](src/assets/data.json) if the request fails. Keep that fallback in sync.

Hidden content remains in the downloadable JSON. Keep private information out of both files.

## Search visibility and deployment

`npm run build` renders the enabled sections and profile structured data into `dist/index.html` using [public/data.json](public/data.json). Deploy the complete `dist/` directory or rebuild the Docker image. The server only needs to serve static files.

After the page opens, Vue checks the served `data.json` for edits. If the request fails, the built page stays visible. **Rebuild after content or visibility changes** to update what crawlers and visitors without JavaScript receive. Direct edits to a deployed JSON file only update the interactive page.

Keep the title, description and social previews in [index.html](index.html) aligned with the profile. Each article's `link` should point to its own post. A link to the Medium profile is shown once for the section. The portfolio has one page, so the sitemap only lists the homepage.

## Optional contact form setup

The site runs without an environment file. By default, the contact form shows a success message without sending email.

To send email, create `.env.local` in the project root with your EmailJS values, then restart the development server.

```dotenv
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Use your EmailJS **public key** for `VITE_EMAILJS_PUBLIC_KEY`. Vite includes these values in the browser bundle at build time. If migrating from Vue CLI, rename the old `VUE_APP_SERVICE_ID`, `VUE_APP_TEMPLATE_ID` and `VUE_APP_USER_ID` settings to the names above before rebuilding.

## Other commands

- `npm run type-check` checks TypeScript and Vue types.
- `npm run lint` checks the code with ESLint. Add `-- --fix` to apply automatic fixes.
- `npm run build` checks types and replaces the contents of `dist/` with a production build.
- `npm run check:seo` checks the built HTML, metadata, section visibility, anchor links and local assets. It also runs during the production build.
- `npm run preview` serves the production build locally at [http://localhost:4173](http://localhost:4173).

## Illustrations

The portfolio bundles three SVGs by Katerina Limpitsouni from unDraw in [src/assets/undraw](src/assets/undraw). The introduction uses [Programming](https://undraw.co/illustration/programming_j1zw), About uses [Software engineer](https://undraw.co/illustration/software-engineer_ljie), and Contact uses [Contact us](https://undraw.co/illustration/contact-us_s4jn). The illustrations are covered by the [unDraw license](https://undraw.co/license).
