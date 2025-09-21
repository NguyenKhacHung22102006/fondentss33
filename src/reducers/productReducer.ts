import { products } from "../products";
import type { Product } from "../products";

type ProductAction = { type: "GET_PRODUCTS" };

export const productReducer = (state: Product[] = products, action: ProductAction): Product[] => {
  switch (action.type) {
    case "GET_PRODUCTS":
      return state;
    default:
      return state;
  }
};
