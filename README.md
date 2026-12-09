# Agent Origami

Agent Origami is a browser-based guide to how AI agents work. Learners can follow a paper crane fold by fold while building a retrieval agent, explore agent components through origami animals, or use a 3D city to see how components fit together. The app runs as a static React site. The lessons run in a browser.

## Run locally

Use Node.js 22.12 or later and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open the local address Vite prints (normally `http://localhost:5173`). Start at the difficulty selector, or open `/workshop/crane` directly to try the paired folding and agent-building instructions. The frontend reads its lessons from files in the repository. You can start it without a database, API keys or an AI service.

## Explore the lessons

| Open this route | What to try |
| --- | --- |
| `/learn/beginner/slideshow` | Step through the introductory presentation. Use `/learn/beginner/origami` to explore individual components afterward. |
| `/learn/intermediate/3d` | Explore the city-building view of agent architecture. |
| `/workshop/crane` | Work through the physical folds alongside a retrieval exercise using sample notes. For the folding sequence on its own, open `/learn/crane-folds`. |
| `/learn/animals` | Choose a paper model and open its interactive folding activity. |
| `/gallery` | Browse example agents after working through the concepts. |

## Where to make changes

The router in [App.jsx](client/src/App.jsx) maps each URL to a screen in [pages](client/src/pages). Most lesson edits start in [client/src/data](client/src/data). For example, each entry in [craneWorkshopData.js](client/src/data/craneWorkshopData.js) pairs a fold with an agent-building action. After editing an entry, open the same step at `/workshop/crane` and check the paired instructions and folding illustration.

The [components directory](client/src/components) contains shared UI, demonstrations and 3D views. Files served at fixed URLs live in [client/public](client/public). For example, a lesson image at `/attached_assets/images/…` resolves under `client/public/attached_assets/images/`. The separate root [attached_assets](attached_assets) directory holds assets that source modules can import through the `@assets` alias. Asset paths and build output are configured in [vite.config.js](vite.config.js).

## Testing

Run `npm test -- --runInBand` for the Jest suite. Its two starter assertions check the test harness. For changes to navigation, lesson content or rendering, exercise the affected route in a browser as well. Use `npm run lint` for static checks.

The [Playwright suite](e2e) targets port 5000, while a normal Vite session defaults to 5173. To run the desktop Chromium tests locally, start the app in one terminal:

```sh
npm run dev -- --port 5000
```

Then, in a second terminal:

```sh
npx playwright install chromium
npm run test:e2e -- --project=chromium
```

The [Playwright configuration](playwright.config.js) also defines Firefox, WebKit and mobile viewport projects. Run `npx playwright install` to install all configured browsers.

## Build and deploy

```sh
npm run build
npm run preview
```

Open the preview address Vite prints. The production build downloads the fonts referenced by the app and bundles them for serving locally, so allow network access during the build. Publish the contents of `dist/public/` at the site root. Configure your static host to serve real assets directly and fall back to `index.html` for application routes. To verify the fallback, open `/workshop/crane` in a fresh tab and reload it.

## License

Agent Origami's code is distributed under the [MIT License](LICENSE). Dependencies and third-party materials retain their respective licenses.
