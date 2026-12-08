import Link from 'next/link';
import type { Product } from '@/lib/apiClient';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="card">
      <div>
        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)' }}>
          {product.category}
        </p>
        <h2 style={{ margin: '0.25rem 0', fontSize: '1.15rem' }}>{product.title}</h2>
        <p style={{ margin: 0, fontWeight: 600 }}>${product.price.toFixed(2)}</p>
      </div>

      <div>
        <Link
          href={`/products/${product.slug}`}
          className="btn"
          aria-label={`View product ${product.title}`}
        >
          View Product
        </Link>
      </div>
    </article>
  );
}
