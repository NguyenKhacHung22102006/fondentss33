import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./reducers/productSlice";
import cartReducer from "./reducers/cartSlice";
import messageReducer from "./reducers/messageSlice";

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    message: messageReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
