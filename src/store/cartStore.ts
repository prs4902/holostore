import { atom, computed } from 'nanostores';
import { persistentAtom } from '@nanostores/persistent';

export type CartItem = {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
};

// Persistent cart state
export const $cartItems = persistentAtom<Record<string, CartItem>>('cart', {}, {
  encode: JSON.stringify,
  decode: JSON.parse,
});

export function addItem(item: Omit<CartItem, 'quantity'>) {
  const currentItems = $cartItems.get();
  const existingItem = currentItems[item.id];
  
  if (existingItem) {
    $cartItems.set({
      ...currentItems,
      [item.id]: {
        ...existingItem,
        quantity: existingItem.quantity + 1,
      },
    });
  } else {
    $cartItems.set({
      ...currentItems,
      [item.id]: { ...item, quantity: 1 },
    });
  }
}

export function removeItem(itemId: string) {
  const currentItems = { ...$cartItems.get() };
  delete currentItems[itemId];
  $cartItems.set(currentItems);
}

export function updateQuantity(itemId: string, delta: number) {
  const currentItems = $cartItems.get();
  const item = currentItems[itemId];
  if (!item) return;

  const newQuantity = Math.max(0, item.quantity + delta);
  if (newQuantity === 0) {
    removeItem(itemId);
  } else {
    $cartItems.set({
      ...currentItems,
      [itemId]: { ...item, quantity: newQuantity },
    });
  }
}

export const $totalItems = computed($cartItems, (items) => 
  Object.values(items).reduce((acc, item) => acc + item.quantity, 0)
);

export const $totalPrice = computed($cartItems, (items) => 
  Object.values(items).reduce((acc, item) => acc + item.price * item.quantity, 0)
);

export const $isCartOpen = atom(false);

