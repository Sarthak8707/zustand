import { useShallow } from "zustand/shallow"
import { useCartStore } from "../store/cartStore"


const Products = () => {

    const {addToCart} = useCartStore(useShallow((state) => ({addToCart: state.addToCart})));
    
    return (
        <div>
            <div>
                
                <div> Phone  </div> <button onClick={() => {
                    addToCart("Phone")
                }}> Buy </button>

                <div> Laptop  </div> <button onClick={() => {
                    addToCart("Laptop")
                }}> Buy </button>


                <div> Dryer  </div> <button onClick={() => {
                    addToCart("Dryer")
                }}> Buy </button>

                <div> Keyboard  </div> <button onClick={() => {
                    addToCart("Keyboard")
                }}> Buy </button>

            </div>
        </div>
    )
}

export default Products