import { type Store } from "@/types/store";
import { create } from "zustand";
import { createUserSlice } from "@/store/user-slice";
import { immer } from "zustand/middleware/immer";
import { createCartSlice } from "./cart-slice";

export const useStore = create<Store>()(
  immer((...arg) => ({
    ...createUserSlice(...arg),
    ...createCartSlice(...arg),
  }))
);
