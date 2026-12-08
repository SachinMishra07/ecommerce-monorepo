export interface ProductVariant {
  id: string;
  label: string;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  category: string;
  variants: ProductVariant[];
}

const catalog: Product[] = [
  {
    id: 'prod-1',
    slug: 'minimal-canvas-backpack',
    title: 'Minimal Canvas Backpack',
    description: 'Water-resistant everyday pack with padded 16-inch laptop sleeve.',
    price: 89.0,
    category: 'Bags',
    variants: [
      { id: 'size-s', label: 'Size S', stock: 12 },
      { id: 'size-m', label: 'Size M', stock: 8 },
      { id: 'size-l', label: 'Size L', stock: 5 }
    ]
  },
  {
    id: 'prod-2',
    slug: 'ergonomic-mechanical-keycap-set',
    title: 'Ergonomic Keycap Set',
    description: 'Double-shot PBT keycaps engineered for crisp tactile feedback.',
    price: 54.0,
    category: 'Desk Gear',
    variants: [
      { id: 'ansi-charcoal', label: 'ANSI Charcoal', stock: 15 },
      { id: 'iso-slate', label: 'ISO Slate', stock: 4 }
    ]
  },
  {
    id: 'prod-3',
    slug: 'insulated-steel-tumbler',
    title: 'Insulated Steel Tumbler',
    description: 'Double-wall vacuum stainless tumbler with leak-proof lid.',
    price: 32.0,
    category: 'Drinkware',
    variants: [
      { id: '12oz-matte', label: '12oz Matte', stock: 20 },
      { id: '16oz-matte', label: '16oz Matte', stock: 0 }
    ]
  }
];

export const productService = {
  listProducts(): Product[] {
    return catalog;
  },

  findBySlug(slug: string): Product | undefined {
    return catalog.find((item) => item.slug === slug);
  }
};
