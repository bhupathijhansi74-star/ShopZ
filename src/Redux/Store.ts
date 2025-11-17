import { configureStore } from '@reduxjs/toolkit';
import  cartSliceReducer  from './SliceReducer/CartSliceReducer';

export const store = configureStore({
  reducer: {
    Cart_Data: cartSliceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
