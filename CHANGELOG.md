# Changelog

Every release of `@maniatramco/ui-kit`. Newest first. Versions follow semver: a patch fixes, a minor adds, a major
(from 1.0.0) changes a prop, class or token in a way apps must follow.

## 0.1.0 (29 November 2026)

First release.

- Tokens and two themes (light, the default, and dark) in `src/styles/theme.css`, with Tailwind v4 utilities named
  after the tokens and a generated `tokens.json`. Every text pair reaches WCAG AA 4.5:1 in both themes (tested).
- Components (`src/components/ui`): Button, Badge, Input, Textarea, Label, FieldHint, NativeSelect, Checkbox, Switch,
  Card, Table, Tabs, Dialog, Sheet (side and phone bottom sheet), Tooltip, DropdownMenu, Avatar, Skeleton, Separator,
  Toaster. Built on Base UI.
- Page patterns (`src/page`): PageHeader, PageState (loading, empty, error, partial), Panel, Status with `statusTone`
  and `addStatusTones`, Progress, Metric, ConfirmDialog.
- Theme: ThemeProvider, `useTheme`, `initializeTheme`, and `theme-boot.js` to set the theme before paint.
- App helpers: AppErrorBoundary, page titles.
- Component gallery (`npm run gallery`), kit checks (`npm run check`), CI and the release workflow.
