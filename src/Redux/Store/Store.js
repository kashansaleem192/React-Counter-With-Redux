import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './Counter/ConterSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
})