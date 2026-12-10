# storyboard — the SHOP app's ADMIN console

> Full storefront scope. Read with `mobile/src/screens/AdminScreen.tsx` and
> `mobile/src/config/adminTabs.ts`.

## 0 · Scope (this app)

Rendered tabs (all 9, canonical order): **Dashboard · Orders · Electronic Products ·
3D Products · Projects · Content · Learning · Users · Settings**.
Users-tab sections: **Users · Projects · Messages · Logs**.

## 1 · Tab inventory

| # | Tab | Sub-tabs | Owner of |
|---|-----|----------|----------|
| 1 | Dashboard | Overview · Activity | Counts + low-stock; activity log. |
| 2 | Orders | Orders · Finance | Order list + status; finance lines. |
| 3 | Electronic Products | (none) | `/products` catalog. |
| 4 | 3D Products | Catalog + 8 print sections | `/3d-printing` catalog + print studio. |
| 5 | Projects | (none) | `/projects` bundles + kits. |
| 6 | Content | Services · Journal · Content | Site services, journal, home copy. |
| 7 | Learning | (none) | Training, curriculum, pilot costs. |
| 8 | Users | Users · Projects · Messages · Logs | Accounts/roles; per-user project profiles; messages; logs. |
| 9 | Settings | Details · Contact · Social | Company info. |

## 2 · Residues removed

- Duplicate search bar in `UsersSection` (2026-12-10): removed trailing duplicate; added `style={{ flex: 1 }}` to `FlatList`.
- 3D Products non-Catalog overflow (2026-12-10): `PrintAdminPanel` wrapped in `ScrollView`.
- Projects components hidden by default (2026-12-10): `ComponentLinkerCard` starts expanded.

## 3 · Pins

| Claim | Pinned by |
|-------|-----------|
| 9 canonical tabs + scope | `admin-parity.test.ts` (4 tests) |
| Type safety | `npx tsc --noEmit` (clean) |

_F-61: source/test-level truth; device pass makes it observed truth._
