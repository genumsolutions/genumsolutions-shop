# GENUM Solutions — Shop app

Native Android app for the **storefront** half of GENUM Solutions: the electronic
and 3D-printed catalogue, projects and kits, cart, checkout, orders, services,
journal and the shop-side admin console.

This repository was split out of `genumsolutions-app` on 2026-12-06. The control
half lives in [`genumsolutions-remote`](https://github.com/genumsolutions/genumsolutions-remote).
Both apps are independent natively-installed APKs that share **one** Supabase
project — they never call each other directly.

| | |
| --- | --- |
| App name | GENUM Solutions Shop |
| Expo slug / EAS scheme | `genum-solutions-shop` / `genumsolutionsshop://` |
| Android package | `com.genumsolutions.shop` |
| Repo layout | `mobile/` (Expo app) + `.github/workflows/release.yml` |
| Backend | shared Supabase project `jxgmbodzkmxanuwfaqxo` (same schema as the website) |
| Release artefacts | `app-releases/genum-solutions-shop-latest.apk`, `genum-solutions-shop-<version>.apk`, `release-shop.json` |

## What lives here

```
mobile/
  App.tsx                     app shell, deep links (shop scheme), analytics
  src/navigation/             MainTabPager (Home / 3D Products / Electronic Products / Menu),
                              RootNavigator (shop stack only), types
  src/screens/                Home, Shop, Printing, ProductDetail, Cart, Checkout,
                              OrderSuccess, Projects, Services, Journal, About, Contact,
                              Legal, Menu, Account, Admin, OpenTools, Update
  src/services/               product, cart, order, service, project, project pricing,
                              print, journal, newsletter, catalog filters + shared spine
  src/config/                 company, catalog, site, socials, admin scope, update, push
  src/components/             shared UI (cards, header, sign-in, pagination) + admin/AdminSubTabs
```

Shop-only admin scope is declared in `mobile/src/config/adminScope.ts`
(all eight tabs; Users sections = Users, Projects, Messages, Logs). The admin
console itself (`AdminScreen.tsx`, `adminService.ts`) is a whole-file copy shared
with the original app and the remote app — only the scope config differs.

## Run

```bash
cd mobile
npm install
npm run android      # or: npx expo start
npm run typecheck
npm test
```

`mobile/.env.local` (gitignored) supplies `EXPO_PUBLIC_SUPABASE_URL`,
`EXPO_PUBLIC_SUPABASE_ANON_KEY` and the Google client ids for local runs.
CI reads the same values from repository secrets.

## Release

Pushing to `main` with native-affecting changes (`app.json`, `package.json`,
`plugins/**`) runs `.github/workflows/release.yml`: prebuild → signed
`assembleRelease` → upload APK + manifest to Supabase. All repository secrets
are already configured (`SUPABASE_*`, `ANDROID_KEYSTORE_B64`, `STORE_PASSWORD`,
`KEY_ALIAS`, `KEY_PASSWORD`, `EXPO_PUBLIC_*`, `EXPO_TOKEN`).

## Not configured yet

- **Google sign-in client ids** — the secrets currently hold the original app's
  client ids. Create a dedicated Android + Web OAuth client for
  `com.genumsolutions.shop` and replace `EXPO_PUBLIC_GOOGLE_*` (and the
  `androidClientId` in `app.json`) before a public release.
- **OTA / EAS** — `expo-updates` is still a dependency and APK self-updates work
  through the manifest above, but the EAS project was intentionally left out of
  `app.json`. Run `npx eas init` in `mobile/` and paste the returned `projectId`,
  `updates.url` and `runtimeVersion` back in to enable OTA hot-patches.

See [`docs/SPLIT-2026-12-06.md`](docs/SPLIT-2026-12-06.md) for the full split map
and merge-back rules.
