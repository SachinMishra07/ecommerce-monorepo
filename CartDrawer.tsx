'use client';

import { useEffect, useRef } from 'react';
import type { Cart } from '@/lib/apiClient';
import { useKeyboardEscape } from '@/hooks/useKeyboardEscape';

interface CartDrawerProps {
  isOpen: boolean;
  cart: Cart;
  onClose: () => void;
  onUpdateQuantity: (itemId: string, quantity: number) => Promise<void>;
  onRemoveItem: (itemId: string) => Promise<void>;
}

export function CartDrawer({
  isOpen,
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem
}: CartDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useKeyboardEscape(isOpen, onClose);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      closeButtonRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0 }}>Shopping Cart</h2>
            <button
              ref={closeButtonRef}
              type="button"
              className="btn btn-secondary"
              aria-label="Close cart"
              onClick={onClose}
            >
              Close
            </button>
          </div>

          {cart.items.length === 0 ? (
            <p style={{ color: 'var(--muted)', marginTop: '1rem' }}>Your cart is empty.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
              {cart.items.map((item) => (
                <li
                  key={item.id}
                  style={{
                    borderBottom: '1px solid var(--border)',
                    padding: '0.75rem 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem'
                  }}
                >
                  <strong>{item.title}</strong>
                  <span>
                    ${item.price.toFixed(2)} x {item.quantity}
                  </span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      aria-label={`Decrease quantity for ${item.title}`}
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      aria-label={`Increase quantity for ${item.title}`}
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      aria-label={`Remove ${item.title}`}
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
          <p style={{ margin: '0 0 0.75rem', fontWeight: 700 }}>
            Subtotal: ${cart.total.toFixed(2)}
          </p>
          <button
            type="button"
            className="btn"
            style={{ width: '100%' }}
            onClick={onClose}
          >
            Continue Shopping
          </button>
        </div>
      </aside>
    </div>
  );
}
