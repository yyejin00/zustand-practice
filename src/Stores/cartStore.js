import { nanoid } from 'nanoid';
import React from 'react';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const cartStore = (set, get) => ({
  items: [], //장바구니
  addItem: (product) =>
    set(
      (state) => {
        const exists = state.items.find(
          (item) => item.proudctID === product.id,
        );

        if (exists) {
          return {
            items: state.items.map((item) =>
              item.productId === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          };
        }
        const newItem = {
          carItemId: nanoid(),
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
        };
        return {
          items: [...state.items, newItem],
        };
      },
      undefined,
      'cart/addItem',
    ),

  removeItem: (itemId) => {},

  getTotalCount: () =>
    get().items.reduce((sum, item) => sum + item.quantity, 0),
});

export const useCartStore = create(
  import.meta.env.DEV ? devtools(cartStore, { name: 'cartStore' }) : cartStore,
);
