import { configureStore } from "@reduxjs/toolkit"

import shoppingCart from "./Slices/shopping-cart"
import uiSlice from "./Slices/ui-slice"

const store = configureStore({
  reducer: {
    shoppingCart: shoppingCart.reducer,
    ui: uiSlice.reducer,
  },
})

export default store
