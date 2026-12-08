import crypto from 'node:crypto';

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  title: string;
  price: number;
  quantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  total: number;
}

const carts = new Map<string, CartItem[]>();

const calculateTotal = (items: CartItem[]): number =>
  Number(items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2));

export const cartService = {
  getCart(cartId: string): Cart {
    const items = carts.get(cartId) ?? [];
    return { id: cartId, items, total: calculateTotal(items) };
  },

  addItem(cartId: string, newItem: Omit<CartItem, 'id'>): Cart {
    const items = carts.get(cartId) ?? [];
    const existingIndex = items.findIndex(
      (i) => i.productId === newItem.productId && i.variantId === newItem.variantId
    );

    if (existingIndex > -1) {
      items[existingIndex].quantity += newItem.quantity;
    } else {
      items.push({ ...newItem, id: crypto.randomUUID() });
    }

    carts.set(cartId, items);
    return { id: cartId, items, total: calculateTotal(items) };
  },

  updateQuantity(cartId: string, itemId: string, quantity: number): Cart {
    const items = carts.get(cartId) ?? [];
    const updated = items
      .map((item) => (item.id === itemId ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0);

    carts.set(cartId, updated);
    return { id: cartId, items: updated, total: calculateTotal(updated) };
  },

  removeItem(cartId: string, itemId: string): Cart {
    const items = (carts.get(cartId) ?? []).filter((item) => item.id !== itemId);
    carts.set(cartId, items);
    return { id: cartId, items, total: calculateTotal(items) };
  }
};
