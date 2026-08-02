import { useSelector } from "react-redux"

import Card from "../UI/Card"
import classes from "./Cart.module.css"
import CartItem from "./CartItem"

const Cart = (props) => {
  const items = useSelector((state) => state.shoppingCartReducer.items)

  return (
    <Card className={classes.cart}>
      <h2>Your Shopping Cart</h2>
      <ul>
        {items.map(
          (item) =>
            item.quantity > 0 && (
              <CartItem key={item.description} item={item} />
            ),
        )}
      </ul>
    </Card>
  )
}

export default Cart
