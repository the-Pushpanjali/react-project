import { createContext, useContext, useMemo, useState } from "react";
import { initialProducts } from "../data/products";
import { ToastContainer, toast, Bounce } from "react-toastify"

const CartContext = createContext();


export const CartProvider = (props) => {
  const [cart, setCart] = useState([])
  const products = initialProducts;
  const addToCart = (product) => {
    toast.success("Item Added to Cart", {
      position:'top-right',
              autoClose:1500,
              hideProgressBar:false,
              newestOnTop:false,
              closeOnClick:false,
              draggable: true,
              pauseOnHover: true,
              theme:'dark',
              transition: Bounce
    })
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  // Decrease Quantity / Remove All
  const removeFromCart = (productId, removeAll = false) => {
    toast.success("Item Removed From Cart", {
      position:'top-right',
              autoClose:1500,
              hideProgressBar:false,
              newestOnTop:false,
              closeOnClick:false,
              draggable: true,
              pauseOnHover: true,
              theme:'dark',
              transition: Bounce
    })
    setCart((prevCart) => {
      if (removeAll) {
        return prevCart.filter((item) => item.id !== productId);
      }

      return prevCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    });
  };


  const clearCart = () => {
    setCart([])
  }

  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart])

  const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart])
  console.log("cart", cart)
  return (
    <CartContext.Provider value={{ products, cart, addToCart, clearCart, cartTotal, cartCount, removeFromCart }}>
      {props.children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)