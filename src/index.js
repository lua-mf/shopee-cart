import * as cartService from "./services/cart.js"
import createItem from "./services/item.js"

const cart = []
const whishlist = []

console.log("Welcome to the your Shopee Cart!")

const item1 = await createItem("Shampoo", 20.99, 1)
const item2 = await createItem("Condicionador", 39.99, 3)

await cartService.addItem(cart,item1)
await cartService.addItem(cart,item2)

// await cartService.calculateTotal(cart)
await cartService.removeItem(cart, item2)
await cartService.displaycart(cart)