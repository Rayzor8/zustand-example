import type { CartProduct } from "@/types/cart-product";
import type { Store } from "@/types/store";
import type { StateCreator } from "zustand";

type CartState = {
  products: CartProduct[];
  total: number;
};

type CartActions = {
  addProduct: (product: CartProduct) => void;
  removeProduct: (productId: string) => void;
  incrementQty: (productId: string) => void;
  decrementQty: (productId: string) => void;
  getProductById: (productId: string) => CartProduct | undefined;
  setTotal: (total: number) => void;
  resetCart: () => void;
};

export type CartSlice = CartState & CartActions;

const initialState: CartState = {
  products: [],
  total: 0,
};

export const createCartSlice: StateCreator<
  Store,
  [["zustand/immer", never]],
  [],
  CartSlice
> = (set, get) => ({
  ...initialState,
  addProduct: (product) => {
    set((state) => {
      const existingProduct = state.products.find((p) => p.id === product.id);
      if (existingProduct) {
        existingProduct.qty += product.qty;
      } else {
        state.products.push(product);
      }
    });
  },
  removeProduct: (productId) => {
    set((state) => {
      state.products = state.products.filter((p) => p.id !== productId);
    });
  },
  incrementQty: (productId) =>
    set((state) => {
      const product = state.products.find(
        (product) => product.id === productId
      );
      if (product) {
        product.qty += 1;
      }
    }),

  decrementQty: (productId) =>
    set((state) => {
      const index = state.products.findIndex((p) => p.id === productId);

      if (index !== -1) {
        const item = state.products[index];

        if (item.qty === 1) {
          state.products.splice(index, 1);
        } else {
          item.qty--;
        }
      }
    }),

  getProductById: (productId) => {
    return get().products.find((p) => p.id === productId);
  },
  setTotal: (total) => {
    set((state) => {
      state.total = total;
    });
  },
  resetCart: () => {
    set(() => initialState);
  },
});
