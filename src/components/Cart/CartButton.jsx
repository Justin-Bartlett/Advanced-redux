import { useSelector } from "react-redux"

import classes from "./CartButton.module.css"

const CartButton = (props) => {
  const items = useSelector((state) => state.shoppingCartReducer.items)

  const numItemsInCart = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <button className={classes.button}>
      <span>My Cart</span>
      <span className={classes.badge}>{numItemsInCart}</span>
    </button>
  )
}

export default CartButton
