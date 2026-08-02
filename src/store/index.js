import { configureStore } from "@reduxjs/toolkit"

import shoppingCartReducer from "./shopping-cart"

const store = configureStore({
  reducer: {
    shoppingCartReducer,
  },
})

export default store
