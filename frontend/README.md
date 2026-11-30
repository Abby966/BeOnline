# IT Infrastructure &amp; Cybersecurity Ethiopia | BeOnline ICT

Converted from https://top-trip-833983.framer.app/ with [Deframer](https://deframer.co).

```sh
npm install
npm run dev
```

## Project structure

```
src/
  app/           Next.js routes only: one `page.tsx` per URL (title and description in its `metadata`), the root layout, `not-found.tsx`
  views/         Pages (23): `home.tsx` with its `home.module.css`
  layouts/       Layout templates (1): the navigation and footer around pages
  components/    Components (2), in the folders of the design project
  icons/         Vector graphics (4)
  styles/        Site-wide styles
    tokens.ts    Colour styles as CSS variables (`--token-…`)
    text/        Shared text and link styles (8): `<style>.css` classes, `<style>.ts` exports them
    fonts/       `@font-face` rules, one stylesheet per family
  code/          The site's own code components and overrides (14), in their code folders
  vendor/        Code from outside the project (16): marketplace code components, shared modules; `lib/` holds what only they import
  site/          Site tables: `routes.ts` (routes, locales, page transitions)
  lib/deframer/  The runtime kit (deframer): the runtime APIs this code uses, imported as `@/deframer`
public/          Static files served as they are
```

Every file and folder name is kebab-case. Imports use the `@/` alias for `src/`
(`@/components/header/logo`); `@/deframer` is the kit in `src/lib/deframer` (tsconfig `paths`).

## Where to edit

| To change | Edit |
| --- | --- |
| A page's content and layout | `src/views/<page>.tsx` and its `.module.css` |
| A page's title, description and social image | `metadata` in its `src/app/**/page.tsx` (Next applies it on client navigation too) |
| Something shared by many pages | its component in `src/components/` (navigation and footer: `src/layouts/`) |
| Colours and typography | `src/styles/tokens.ts`, `src/styles/text/` |

## Routes

| URL | Route file |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/about` | `src/app/about/page.tsx` |
| `/services` | `src/app/services/page.tsx` |
| `/our-work` | `src/app/our-work/page.tsx` |
| `/technology-partners` | `src/app/technology-partners/page.tsx` |
| `/become-a-partner` | `src/app/become-a-partner/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` |
| `/privacy` | `src/app/privacy/page.tsx` |
| `/terms` | `src/app/terms/page.tsx` |
| `/services/network-infrastructure` | `src/app/services/network-infrastructure/page.tsx` |
| `/services/cloud-collaboration` | `src/app/services/cloud-collaboration/page.tsx` |
| `/services/cybersecurity` | `src/app/services/cybersecurity/page.tsx` |
| `/services/it-service-management` | `src/app/services/it-service-management/page.tsx` |
| `/services/managed-it-services` | `src/app/services/managed-it-services/page.tsx` |
| `/services/identity-access` | `src/app/services/identity-access/page.tsx` |
| `/services/monitoring-observability` | `src/app/services/monitoring-observability/page.tsx` |
| `/services/data-protection` | `src/app/services/data-protection/page.tsx` |
| `/services/it-consulting` | `src/app/services/it-consulting/page.tsx` |
| `/careers` | `src/app/careers/page.tsx` |
| `/reviews` | `src/app/reviews/page.tsx` |
| `/customer` | `src/app/customer/page.tsx` |
| `/news` | `src/app/news/page.tsx` |
| `/admin` | `src/app/admin/page.tsx` |
