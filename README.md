## Usage

Use Node.js 22.22.1 or newer and npm. In the project directory, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The default is [http://localhost:5173](http://localhost:5173).

## Available scripts

| Command                             | Purpose                                                                |
| ----------------------------------- | ---------------------------------------------------------------------- |
| `npm run check`                     | Check formatting, lint rules, and TypeScript for the app and tooling.  |
| `npm run fmt:check` / `npm run fmt` | Check formatting or write fixes with Oxfmt.                            |
| `npm run lint` / `npm run lint:fix` | Check code with Oxlint and the Solid 2 rules or apply available fixes. |
| `npm run typecheck`                 | Check TypeScript without emitting JavaScript.                          |
| `npm run build`                     | Run the type check and build the production site in `dist/`.           |
| `npm run preview`                   | Serve the production build locally after running `npm run build`.      |

## Git hooks

`npm ci` runs `prepare` to install the Husky hooks. On commit, lint-staged checks and formats staged files, then commitlint validates the commit message (for example, `fix: correct the post title`). On push, Husky runs `npm run typecheck`.

## Deployment

The production output is a static site. [Vite deployment guide](https://vite.dev/guide/static-deploy.html) · [Solid website](https://solidjs.com) · [Solid Discord](https://discord.com/invite/solidjs)
