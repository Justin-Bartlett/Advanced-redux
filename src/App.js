import { useSelector } from "react-redux"

import Cart from "./components/Cart/Cart"
import Layout from "./components/Layout/Layout"
import Products from "./components/Shop/Products"

function App() {
  const items = useSelector((state) => state.shoppingCartReducer.items)

  return (
    <Layout>
      {items.length > 0 && <Cart />}
      <Products />
    </Layout>
  )
}

export default App
