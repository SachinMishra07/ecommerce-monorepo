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

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {})
    },
    cache: 'no-store'
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`API error (${response.status}): ${message}`);
  }

  return response.json() as Promise<T>;
}

export const apiClient = {
  getProducts(): Promise<Product[]> {
    return request<Product[]>('/products');
  },

  getProductBySlug(slug: string): Promise<Product> {
    return request<Product>(`/products/${encodeURIComponent(slug)}`);
  },

  getCart(cartId: string): Promise<Cart> {
    return request<Cart>(`/cart/${encodeURIComponent(cartId)}`);
  },

  addToCart(
    cartId: string,
    payload: { productId: string; variantId: string; title: string; price: number; quantity: number }
  ): Promise<Cart> {
    return request<Cart>(`/cart/${encodeURIComponent(cartId)}/items`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  updateCartItemQuantity(cartId: string, itemId: string, quantity: number): Promise<Cart> {
    return request<Cart>(`/cart/${encodeURIComponent(cartId)}/items/${encodeURIComponent(itemId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity })
    });
  },

  removeCartItem(cartId: string, itemId: string): Promise<Cart> {
    return request<Cart>(`/cart/${encodeURIComponent(cartId)}/items/${encodeURIComponent(itemId)}`, {
      method: 'DELETE'
    });
  }
};
