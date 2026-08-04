import { useDispatch } from "react-redux"

import { shoppingCartActions } from "../../store/Slices/shopping-cart"
import classes from "./CartItem.module.css"

const CartItem = (props) => {
  const { title, quantity, price } = props.item
  let total = quantity * price

  const dispatch = useDispatch()

  const incrementHandler = () => {
    dispatch(shoppingCartActions.incrementItem(props.item))
  }

  const decrementHandler = () => {
    dispatch(shoppingCartActions.decrementItem(props.item))
  }

  return (
    <li className={classes.item}>
      <header>
        <h3>{title}</h3>
        <div className={classes.price}>
          ${total.toFixed(2)}{" "}
          <span className={classes.itemprice}>(${price.toFixed(2)}/item)</span>
        </div>
      </header>
      <div className={classes.details}>
        <div className={classes.quantity}>
          x <span>{quantity}</span>
        </div>
        <div className={classes.actions}>
          <button onClick={decrementHandler}>-</button>
          <button onClick={incrementHandler}>+</button>
        </div>
      </div>
    </li>
  )
}

export default CartItem
