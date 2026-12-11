import { create } from "zustand";

type CartStore = {

    cart: string[],
    addToCart: (item: string) => void,

}

export const useCartStore = create<CartStore>((set) => ({
    
    cart: [],

    addToCart: (item) => {
        set((state) => ({
            cart: [...state.cart, item]
        }))
    }
}))