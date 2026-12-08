'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { apiClient, type Cart, type Product } from '@/lib/apiClient';
import { VariantSelector } from '@/components/VariantSelector';
import { CartDrawer } from '@/components/CartDrawer';

const DEFAULT_CART_ID = 'demo-cart';

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [cart, setCart] = useState<Cart>({ id: DEFAULT_CART_ID, items: [], total: 0 });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  useEffect(() => {
    if (!slug) return;
    Promise.all([apiClient.getProductBySlug(slug), apiClient.getCart(DEFAULT_CART_ID)])
      .then(([prod, currentCart]) => {
        setProduct(prod);
        const firstAvailable = prod.variants.find((v) => v.stock > 0) ?? prod.variants[0];
        if (firstAvailable) {
          setSelectedVariantId(firstAvailable.id);
        }
        setCart(currentCart);
      })
      .catch((err: Error) => setStatusMessage(err.message));
  }, [slug]);

  const handleAddToCart = async () => {
    if (!product || !selectedVariantId) return;
    const updatedCart = await apiClient.addToCart(DEFAULT_CART_ID, {
      productId: product.id,
      variantId: selectedVariantId,
      title: `${product.title} (${selectedVariantId})`,
      price: product.price,
      quantity: 1
    });
    setCart(updatedCart);
    setStatusMessage(`Added ${product.title} to cart.`);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = async (itemId: string, quantity: number) => {
    const updated = await apiClient.updateCartItemQuantity(DEFAULT_CART_ID, itemId, quantity);
    setCart(updated);
  };

  const handleRemoveItem = async (itemId: string) => {
    const updated = await apiClient.removeCartItem(DEFAULT_CART_ID, itemId);
    setCart(updated);
  };

  return (
    <>
      <header className="header">
        <nav aria-label="Breadcrumb navigation">
          <Link href="/" className="btn btn-secondary">
            Back to Catalog
          </Link>
        </nav>
        <button
          type="button"
          className="btn btn-secondary"
          aria-label="Open cart"
          onClick={() => setIsCartOpen(true)}
        >
          Cart ({cart.items.reduce((acc, item) => acc + item.quantity, 0)})
        </button>
      </header>

      <main id="main-content" className="container">
        {!product ? (
          <p>{statusMessage || 'Loading product...'}</p>
        ) : (
          <article>
            <p style={{ color: 'var(--muted)', marginBottom: '0.25rem' }}>{product.category}</p>
            <h1 style={{ marginTop: 0 }}>{product.title}</h1>
            <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>${product.price.toFixed(2)}</p>
            <p>{product.description}</p>

            <VariantSelector
              variants={product.variants}
              selectedVariantId={selectedVariantId}
              onSelect={setSelectedVariantId}
            />

            <button type="button" className="btn" onClick={handleAddToCart}>
              Add to Cart
            </button>

            <p role="status" aria-live="polite" style={{ marginTop: '0.75rem', color: 'var(--muted)' }}>
              {statusMessage}
            </p>
          </article>
        )}
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </>
  );
}
