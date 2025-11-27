import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { type CartItems } from "../types";

type CartItemProps = {
    item: CartItems;
};

function CartItem({ item }: CartItemProps) {
    const { addToCart, decreaseFromCart, removeFromCart } = useContext(AppContext);

    const handleDecrease = () => {
        if (item.quantity > 1) {
            decreaseFromCart(item.id);
        } else {
            removeFromCart(item.id);
        }
    };

    const handleRemove = () => {
        removeFromCart(item.id);
    };

    const totalPrice = (item.price * item.quantity).toFixed(2);

    return (
        <div className="cart-item">
            <div className="cart-item-image">
                <img src={item.image} alt={item.title} />
            </div>
            
            <div className="cart-item-info">
                <h3 className="cart-item-title">{item.title}</h3>
                <div className="cart-item-price">
                    <span className="price-currency">$</span>
                    <span className="price-amount">{item.price}</span>
                </div>
            </div>

            <div className="cart-item-controls">
                <div className="quantity-controls">
                    <button 
                        onClick={handleDecrease}
                        className="quantity-btn"
                        aria-label="Decrease quantity"
                    >
                        -
                    </button>
                    <span className="quantity-display">{item.quantity}</span>
                    <button 
                        onClick={() => addToCart(item.id, item.title, item.image, item.price)}
                        className="quantity-btn"
                        aria-label="Increase quantity"
                    >
                        +
                    </button>
                </div>
                
                <div className="cart-item-total">
                    <span className="total-label">Total:</span>
                    <span className="total-price">${totalPrice}</span>
                </div>
            </div>

            <button 
                onClick={handleRemove}
                className="remove-btn"
                aria-label="Remove item from cart"
            >
                x
            </button>
        </div>
    );
}

export default CartItem;