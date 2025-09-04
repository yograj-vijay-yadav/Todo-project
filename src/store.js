import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './slices/todoSlices';
  // ✅ should be the reducer

const store = configureStore({
  reducer: {
    todo: todoReducer,   // ✅ must be reducer, not slice
  },
});

export default store;
