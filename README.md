# @maniatramco/ui-kit

The shared look of Maniatramco web apps: colour tokens in a light and a dark theme, React components on
[Base UI](https://base-ui.com), page patterns and a theme switcher. It ships as TypeScript and CSS source that the
app compiles, and is published to GitHub Packages.

## Use it in an app

1. Point the scope at GitHub Packages in the app's `.npmrc` (no token in the file):

   ```
   @maniatramco:registry=https://npm.pkg.github.com
   ```

   Locally, sign in once with a GitHub token that has `read:packages`:
   `npm login --scope=@maniatramco --registry=https://npm.pkg.github.com`.
   In GitHub Actions, give the job `permissions: packages: read` and write
   `//npm.pkg.github.com/:_authToken=${{ secrets.GITHUB_TOKEN }}` into `.npmrc` before `npm ci`. The repo also needs
   read access in this package's settings (Package settings, Manage Actions access).

2. Install, pinned exactly, with the peer dependencies:

   ```
   npm install --save-exact @maniatramco/ui-kit@0.1.0
   npm install @base-ui/react class-variance-authority clsx tailwind-merge sonner lucide-react tailwindcss @tailwindcss/postcss
   ```

3. Compile the kit's source. Next.js: `transpilePackages: ["@maniatramco/ui-kit"]` in `next.config.ts`, and
   `@tailwindcss/postcss` in `postcss.config`. Vite or Rsbuild compile it as they are.

4. Import the styles once, first:

   ```css
   @import "tailwindcss";
   @import "@maniatramco/ui-kit/styles/theme.css";
   @import "@maniatramco/ui-kit/styles/base.css";
   @import "@maniatramco/ui-kit/styles/page.css";
   @source "../node_modules/@maniatramco/ui-kit/src";
   ```

5. Set the theme before paint: copy `src/theme/theme-boot.js` into the app's public folder and load it first in
   `<head>`, then wrap the app in `ThemeProvider`.

6. Use the pieces:

   ```tsx
   import { Button } from "@maniatramco/ui-kit/components/ui/button";
   import { PageHeader, PageState } from "@maniatramco/ui-kit/page/PageHeader";
   import { Panel, Status, Progress } from "@maniatramco/ui-kit/page/patterns";
   import { ThemeProvider } from "@maniatramco/ui-kit/theme/theme";
   ```

Colours in app code come from the tokens: `var(--primary)`, `var(--tone-emerald-fg)`, or utilities such as
`bg-card text-muted-foreground`. `tokens.json` holds the same values for native apps and docs.

## What is in it

| Area | Pieces |
| --- | --- |
| Tokens | Ground and text, surfaces, primary, secondary, accent, destructive, lines and focus, six status tone pairs, five chart colours, shadows, radius, spacing, type scale |
| Components | Button, Badge, Input, Textarea, Label, FieldHint, NativeSelect, Checkbox, Switch, Card, Table, Tabs, Dialog, Sheet, Tooltip, DropdownMenu, Avatar, Skeleton, Separator, Toaster |
| Page patterns | PageHeader, PageState (loading, empty, error, partial), Panel, Status, Progress, Metric, ConfirmDialog |
| Theme and app | ThemeProvider, `useTheme`, `theme-boot.js`, AppErrorBoundary, page titles |

## Work on the kit

```
npm install
npm run gallery        # the component gallery, with a theme picker
npm run check          # kit rules: colours only in theme.css, no !important, neutral names, tokens.json in date
npm run typecheck
npm test
```

Rules: [AGENTS.md](AGENTS.md). Changes: [CHANGELOG.md](CHANGELOG.md).

## Release

Bump `version` in `package.json`, add the entry to `CHANGELOG.md` and merge to `main`. The release workflow publishes
that version to GitHub Packages and tags the commit `v<version>`. A version that is already published is skipped.
Apps then get a Dependabot PR for the new version.
