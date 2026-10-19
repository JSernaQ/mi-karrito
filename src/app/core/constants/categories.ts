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
  { slug: 'bebidas', name: 'Bebidas', lucideIconName: 'lucideCupSoda' },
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
