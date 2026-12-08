'use client';

import type { ProductVariant } from '@/lib/apiClient';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariantId: string;
  onSelect: (variantId: string) => void;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onSelect
}: VariantSelectorProps) {
  return (
    <fieldset style={{ border: 'none', padding: 0, margin: '1rem 0' }}>
      <legend style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Select Variant</legend>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          const isOutOfStock = variant.stock <= 0;

          return (
            <button
              key={variant.id}
              type="button"
              disabled={isOutOfStock}
              aria-pressed={isSelected}
              aria-label={`${variant.label}${isOutOfStock ? ' (out of stock)' : ''}`}
              className="btn btn-secondary"
              onClick={() => onSelect(variant.id)}
            >
              {variant.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
