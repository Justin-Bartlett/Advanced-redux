import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"

import Cart from "./components/Cart/Cart"
import Layout from "./components/Layout/Layout"
import Products from "./components/Shop/Products"
import Notification from "./components/UI/Notification"
import { sendCartData } from "./store/Slices/shopping-cart"

let isInitial = true

function App() {
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.shoppingCart.items)
  const notification = useSelector((state) => state.ui.notification)

  useEffect(() => {
    if (isInitial) {
      isInitial = false
      return
    }

    dispatch(sendCartData(cart))
  }, [cart, dispatch])

  return (
    <>
      {notification && (
        <Notification
          status={notification.status}
          title={notification.title}
          message={notification.message}
        />
      )}
      <Layout>
        {cart.length > 0 && <Cart />}
        <Products />
      </Layout>
    </>
  )
}

export default App
