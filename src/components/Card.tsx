import { useContext } from "react";
import { AppContext } from "../context/AppContext";

type Product = {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    }
}

function Card({ product }: { product: Product }) {

    const { addToCart } = useContext(AppContext);

    return (
        <div className="card">
            <div className="card-image">
                <img src={product.image} alt={product.title} />
            </div>
            <div className="card-content">
                <div className="card-header">
                    <h3 className="card-title">{product.title}</h3>
                </div>
                <div className="card-rating">
                    <span className="card-star">★</span>
                    <span className="rating-text">{product.rating.rate} stars</span>
                    <span className="rating-count">({product.rating.count})</span>
                </div>
                <div className="card-description-container">
                    <p className="card-description">{product.description}</p>
                </div>

                <div className="card-footer">
                    <div className="card-price">
                        <span className="price-currency">$</span>
                        <span className="price-amount">{product.price}</span>
                    </div>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addToCart(
                            product.id,
                            product.title,
                            product.image,
                            product.price
                        );
                    }}
                        className="card-button">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Card;