import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
    
      state.value += 1
    },
    decrement: (state) => {
      state.value > 0 ? state.value-=1 : state.value=0
    },
    reset: (state, action) => {
      state.value =0
    },
    multiply: (state, action) => {
      state.value *=2
    },
  },
})


export const { increment, decrement, reset, multiply } = counterSlice.actions

export default counterSlice.reducer