import { useShallow } from "zustand/shallow"
import { useCartStore } from "../store/cartStore"


const Cart = () => {

    const {cart} = useCartStore(
        useShallow((state) => ({
            cart: state.cart
        }))
    )
    
  return (
    <div className="cart">
        Cart

        <div>
            {cart.map((item) => (
                <div> 
                    {item}
                </div>
            ))}
        </div>
    </div>
  )
}

export default Cart