# Categories + Barcode Scanner Design

> **Goal:** Add product categories with representative icons, barcode registration, and a shopping-mode barcode scanner.

## Architecture

**Categories** — app-side predefined list stored as a TypeScript constant. Each category has a slug, display name in Spanish, and a Lucide icon name. The slug is stored in a new `category_slug` column on the `products` table (replaces unused `category_id uuid`). No new DB table needed.

**Barcode** — new `barcode` column (text, nullable) added to the `products` table. New field on the `Product` entity. Repository and service updated to support create/search by barcode.

**Scanner** — `@capacitor-community/barcode-scanner` plugin for camera-based scanning. Two entry points: product registration (barcode input in form) and shopping mode (scan items to mark as `in_cart`).

---

## Categories

12 predefined categories stored in `src/app/core/constants/categories.ts`:

| Slug | Name | Lucide Icon |
|------|------|-------------|
| frutas-verduras | Frutas y Verduras | lucideApple |
| carnes-aves | Carnes y Aves | lucideDrumstick |
| lacteos-huevos | Lácteos y Huevos | lucideMilk |
| pan-cereales | Pan y Cereales | lucideWheat |
| bebidas | Bebidas | lucideBottle |
| bebidas-alcoholicas | Bebidas Alcohólicas | lucideWine |
| limpieza | Limpieza | lucideSprayCan |
| higiene | Higiene Personal | lucideSparkles |
| mascotas | Mascotas | lucideDog |
| congelados | Congelados | lucideSnowflake |
| despensa | Despensa | lucidePackage |
| otros | Otros | lucidePackageOpen |

Categories are displayed as a visual grid of icon cards in the product form (create/edit). Each product displays its category icon in product list items.

---

## Barcode Field

- **Entity:** `Product.barcode: string | null`, `Product.categorySlug: string | null` (replaces `categoryId`)
- **DB:** `products.barcode text null` (no unique constraint), `products.category_slug text null` (replaces `category_id uuid`)
- **Repository:** `createProduct` payload includes `barcode` + `category_slug`, new method `getProductByBarcode(barcode: string, userId: string)` returns first match
- **Service:** `createProduct` accepts barcode + categorySlug, `getProductByBarcode` delegates to repo

---

## Scanner Integration

### Product Registration
Scan button next to barcode input in create/edit product form. On scan result, fills the barcode input field.

### Shopping Mode (list-detail)
"Scan" button in the toolbar header. On press:
1. Check camera permission
2. Hide webview background (`.scanner-active` class on body)
3. Start scan
4. On result: lookup product by barcode
5. If product found + item in list → change status to `in_cart`
6. If product found + NOT in list → show alert "¿Agregar este producto a la lista?"
7. If product not found → toast "Producto no encontrado"
8. Stop scan, restore background

### Permission Handling
- Check permission before scanning
- If denied first time: show confirm dialog explaining why
- If permanently denied: offer to open app settings
- If granted: proceed with scan

---

## Scanner-Active CSS

Global style to make webview background transparent during scanning:
```scss
body.scanner-active {
  --background: transparent;
  --ion-background-color: transparent;
}
```

Applied/removed via `document.body.classList.add/remove('scanner-active')`.

---

## Files Changed

### Modified
- `supabase/schema.sql` — add `barcode text`, change `category_id uuid` → `category_slug text`
- `src/app/domain/entities/product.entity.ts` — add `barcode`, replace `categoryId` with `categorySlug`
- `src/app/core/services/product.service.ts` — add barcode + categorySlug to create + lookup
- `src/app/data/repositories/product.repository.ts` — add barcode + category_slug to payload + search method
- `src/app/features/products/products.page.ts` — category selector + barcode scan
- `src/app/features/products/products.page.html` — category grid + barcode input
- `src/app/features/products/products.page.scss` — category grid styles
- `src/app/features/shopping-lists/list-detail/list-detail.page.ts` — scanner logic
- `src/app/features/shopping-lists/list-detail/list-detail.page.html` — scan button
- `src/global.scss` — scanner-active class
- `package.json` — add dependency

### Created
- `src/app/core/constants/categories.ts` — category definitions
- `docs/superpowers/specs/2026-06-09-categories-barcode-scanner-design.md` — this file
