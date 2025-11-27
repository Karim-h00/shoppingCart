import {type ProductType} from "@types"

type ProductDetailsProps = {
    product: ProductType;
    handleAddToCart: () => void
}

function ProductDetails({ product, handleAddToCart }: ProductDetailsProps ) {

    return(
        <>
            <div className="product-container">
                <div className="product-image">
                    <img src={`${product.image}`} alt={product.title} />
                </div>
                <div className="product-info">
                    <h3>{product.title}</h3>
                </div>
                <div>
                    <button onClick={handleAddToCart}>Add to cart</button>
                </div>
            </div>
        </>
    )
}

export default ProductDetails;