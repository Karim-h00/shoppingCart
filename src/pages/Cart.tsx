import { useState, useEffect, useContext } from "react"
import { AppContext } from "../context/AppContext"
import CartItem  from "../components/CartItem"
import { type CartItems } from "../types"

function Cart(){

    const { cartItems } = useContext(AppContext)
    const [sortedCartItems, setSortedCartItems] = useState<CartItems[]>([]);

    useEffect(() => {
        const sortedItems = [...cartItems].sort((a, b) => a.id - b.id);
        setSortedCartItems(sortedItems);
    }, [cartItems]);

    return(
        <>
            <h3>Cart</h3>
            <div className="cart">
                {sortedCartItems.map( cartItem =>(
                    <CartItem key={cartItem.id} item={cartItem}/>
                ))}
            </div>
        </>
    )
}

export default Cart;