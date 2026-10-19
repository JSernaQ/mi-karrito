# Categories + Barcode Scanner Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans.

**Goal:** Add product categories with Lucide icons, barcode registration, and shopping-mode barcode scanner.

**Architecture:** App-side fixed categories (TypeScript constant), barcode column on products table, `@capacitor-community/barcode-scanner` plugin for camera scanning.

**Tech Stack:** Ionic 8 / Angular 20 standalone, Supabase, @lucide/angular, @capacitor-community/barcode-scanner 4.x

---

### Task 1: Create categories constant

**Files:**
- Create: `src/app/core/constants/categories.ts`

- [ ] Create the file with all 12 categories (slug, name, lucideIconName)

```typescript
export interface Category {
  slug: string;
  name: string;
  lucideIconName: string;
}

export const CATEGORIES: Category[] = [
  { slug: 'frutas-verduras', name: 'Frutas y Verduras', lucideIconName: 'lucideApple' },
  { slug: 'carnes-aves', name: 'Carnes y Aves', lucideIconName: 'lucideDrumstick' },
  { slug: 'lacteos-huevos', name: 'Lácteos y Huevos', lucideIconName: 'lucideMilk' },
  { slug: 'pan-cereales', name: 'Pan y Cereales', lucideIconName: 'lucideWheat' },
  { slug: 'bebidas', name: 'Bebidas', lucideIconName: 'lucideBottle' },
  { slug: 'bebidas-alcoholicas', name: 'Bebidas Alcohólicas', lucideIconName: 'lucideWine' },
  { slug: 'limpieza', name: 'Limpieza', lucideIconName: 'lucideSprayCan' },
  { slug: 'higiene', name: 'Higiene Personal', lucideIconName: 'lucideSparkles' },
  { slug: 'mascotas', name: 'Mascotas', lucideIconName: 'lucideDog' },
  { slug: 'congelados', name: 'Congelados', lucideIconName: 'lucideSnowflake' },
  { slug: 'despensa', name: 'Despensa', lucideIconName: 'lucidePackage' },
  { slug: 'otros', name: 'Otros', lucideIconName: 'lucidePackageOpen' },
];

export function getCategoryBySlug(slug: string | null): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
```

### Task 2: Update Product entity

**Files:**
- Modify: `src/app/domain/entities/product.entity.ts`

- [ ] Replace `categoryId: string | null` with `categorySlug: string | null`, add `barcode: string | null`

### Task 3: Update Supabase schema

**Files:**
- Modify: `supabase/schema.sql`

- [ ] Replace `category_id uuid` with `category_slug text`, add `barcode text`

### Task 4: Update Product Repository

**Files:**
- Modify: `src/app/data/repositories/product.repository.ts`

- [ ] Replace `category_id: string | null` with `category_slug: string | null`, add `barcode: string | null` to `createProduct` payload
- [ ] Add `getProductByBarcode` method

### Task 5: Update Product Service

**Files:**
- Modify: `src/app/core/services/product.service.ts`

- [ ] Add `barcode` and `categorySlug` to `createProduct` input and payload
- [ ] Update `mapRow` for new fields
- [ ] Add `getProductByBarcode` method

### Task 6: Install @capacitor-community/barcode-scanner

- [ ] `npm install @capacitor-community/barcode-scanner`
- [ ] `npx cap sync`

### Task 7: Update global.scss

**Files:**
- Modify: `src/global.scss`

- [ ] Add `.scanner-active` body class

### Task 8: Update Products Page (form + scanner)

**Files:**
- Modify: `src/app/features/products/products.page.ts`
- Modify: `src/app/features/products/products.page.html`
- Modify: `src/app/features/products/products.page.scss`

- [ ] Add category selector grid in create modal
- [ ] Add barcode input + scan button in create modal
- [ ] Add scanner logic (permission, scan, fill barcode)
- [ ] Import necessary Lucide category icons
- [ ] Update styles for category grid and barcode scan button

### Task 9: Update List-Detail Page (scanning during shopping)

**Files:**
- Modify: `src/app/features/shopping-lists/list-detail/list-detail.page.ts`
- Modify: `src/app/features/shopping-lists/list-detail/list-detail.page.html`
- Modify: `src/app/features/shopping-lists/list-detail/list-detail.page.scss`

- [ ] Add scan button in toolbar
- [ ] Add scanner logic + product lookup + status update
- [ ] Add "add to list" prompt for products not in list

### Task 10: Build and verify

- [ ] `ng build`
- [ ] Verify no errors
