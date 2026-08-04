import { createSlice } from "@reduxjs/toolkit"

import { uiActions } from "./ui-slice"

const initialCartState = {
  items: [],
}

const shoppingCartSlice = createSlice({
  name: "cart",
  initialState: initialCartState,
  reducers: {
    addItem(state, action) {
      const itemIndex = state.items.findIndex(
        (item) => item.description === action.payload.description,
      )
      itemIndex === -1
        ? state.items.push(action.payload)
        : state.items[itemIndex].quantity++
    },

    incrementItem(state, action) {
      const itemIndex = state.items.findIndex(
        (item) => item.description === action.payload.description,
      )
      state.items[itemIndex].quantity++
    },

    decrementItem(state, action) {
      const itemIndex = state.items.findIndex(
        (item) => item.description === action.payload.description,
      )
      state.items[itemIndex].quantity--
      state.items = state.items.filter((item) => item.quantity !== 0)
    },
  },
})

export const sendCartData = (cart) => {
  return async (dispatch) => {
    dispatch(
      uiActions.showNotification({
        status: "pending",
        title: "Sending...",
        message: "Sending cart data!",
      }),
    )

    const sendRequest = async () => {
      const response = await fetch(
        "https://react-demo-cc8b9-default-rtdb.europe-west1.firebasedatabase.app/cart.json",
        {
          method: "PUT",
          body: JSON.stringify(cart),
        },
      )

      if (!response.ok) {
        throw new Error("Sending cart data failed")
      }
    }

    try {
      await sendRequest()

      dispatch(
        uiActions.showNotification({
          status: "success",
          title: "Success",
          message: "Sent cart data successfully!",
        }),
      )
    } catch (error) {
      dispatch(
        uiActions.showNotification({
          status: "error",
          title: "Error",
          message: "Error sending cart data!",
        }),
      )
    }
  }
}

export const shoppingCartActions = shoppingCartSlice.actions

export default shoppingCartSlice
