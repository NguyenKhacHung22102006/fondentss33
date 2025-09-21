import type { Product } from "../products";

export type CartItem = Product & { quantity: number };

type CartAction =
  | { type: "ADD_TO_CART"; payload: { product: Product; quantity: number } }
  | { type: "UPDATE_CART"; payload: { id: number; quantity: number } }
  | { type: "REMOVE_FROM_CART"; payload: { id: number } }
  | { type: "CLEAR_CART" };

export const cartReducer = (state: CartItem[] = [], action: CartAction): CartItem[] => {
  switch (action.type) {
    case "ADD_TO_CART":
      const exist = state.find(item => item.id === action.payload.product.id);
      if (exist) {
        return state.map(item =>
          item.id === action.payload.product.id
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      }
      return [...state, { ...action.payload.product, quantity: action.payload.quantity }];

    case "UPDATE_CART":
      return state.map(item =>
        item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
      );

    case "REMOVE_FROM_CART":
      return state.filter(item => item.id !== action.payload.id);

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
};
