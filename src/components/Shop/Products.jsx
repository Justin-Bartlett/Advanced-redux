import ProductItem from "./ProductItem"
import classes from "./Products.module.css"

const Products = (props) => {
  return (
    <section className={classes.products}>
      <h2>Buy your favorite products</h2>
      <ul>
        <ProductItem
          title="Test"
          price={6}
          description="This is a first product - amazing!"
        />
        <ProductItem
          title="Brolly"
          price={8}
          description="Keeps you dry in the wet weather."
        />
        <ProductItem
          title="Matches"
          price={1}
          description="Set stuff on fire with these."
        />
        <ProductItem
          title="Jacket"
          price={15}
          description="Nice Adidas jacket with big logo on the front."
        />
      </ul>
    </section>
  )
}

export default Products
