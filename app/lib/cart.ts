
import { products } from "../data/products";

export type CartItem = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

const CART_KEY = "lovina-cart";

function notifyCartChange() {
  window.dispatchEvent(new Event("lovina-cart-change"));
}

export function getCartItems(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? (JSON.parse(saved) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  notifyCartChange();
}

export function addToCart(
  productId: string,
  size: string,
  color: string,
  quantity: number
) {
  const items = getCartItems();

  const existingItem = items.find(
    (item) =>
      item.productId === productId &&
      item.size === size &&
      item.color === color
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    items.push({ productId, size, color, quantity });
  }

  saveCart(items);
}

export function updateCartItem(
  productId: string,
  size: string,
  color: string,
  quantity: number
) {
  const items = getCartItems();

  const updated = items
    .map((item) =>
      item.productId === productId &&
      item.size === size &&
      item.color === color
        ? { ...item, quantity }
        : item
    )
    .filter((item) => item.quantity > 0);

  saveCart(updated);
}

export function removeFromCart(
  productId: string,
  size: string,
  color: string
) {
  const items = getCartItems();

  const updated = items.filter(
    (item) =>
      !(
        item.productId === productId &&
        item.size === size &&
        item.color === color
      )
  );

  saveCart(updated);
}

export function clearCart() {
  saveCart([]);
}

export function getCartCount(): number {
  return getCartItems().reduce(
    (total, item) => total + item.quantity,
    0
  );
}

export function getCartSubtotal(): number {
  return getCartItems().reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}
