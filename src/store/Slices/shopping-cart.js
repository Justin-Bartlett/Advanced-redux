import { createSlice } from "@reduxjs/toolkit"

const initialCartState = {
  items: [],
  changed: false,
}

const shoppingCartSlice = createSlice({
  name: "cart",
  initialState: initialCartState,
  reducers: {
    replaceCart(state, action) {
      state.items = action.payload || []
    },

    addItem(state, action) {
      const itemIndex = state.items.findIndex(
        (item) => item.description === action.payload.description,
      )
      state.changed = true

      itemIndex === -1
        ? state.items.push(action.payload)
        : state.items[itemIndex].quantity++
    },

    incrementItem(state, action) {
      const itemIndex = state.items.findIndex(
        (item) => item.description === action.payload.description,
      )
      state.changed = true

      state.items[itemIndex].quantity++
    },

    decrementItem(state, action) {
      const itemIndex = state.items.findIndex(
        (item) => item.description === action.payload.description,
      )
      state.changed = true

      state.items[itemIndex].quantity--
      state.items = state.items.filter((item) => item.quantity !== 0)
    },
  },
})

export const shoppingCartActions = shoppingCartSlice.actions

export default shoppingCartSlice
