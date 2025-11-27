import { useContext } from "react";
import { useParams } from "react-router-dom";
import { useFetchData } from "../hooks/UseFetchData";
import { AppContext } from "../context/AppContext";
import { BASEURL, URL } from "@config";
import ProductDetails from "../components/ProductDetails";
import { type ProductType } from "@types";

function Product() {
    const { addToCart } = useContext(AppContext);
    const { productId } = useParams<{productId: string}>();
    const {data, isLoading, error, success} = useFetchData<ProductType>(`${BASEURL}${URL.PRODUCT}/${productId}`)

    const handleAddToCart = () => {
        if(data){
            addToCart(data!.id, data!.title, data!.image, data!.price);
        }
    };

    return(
        <>
        {
            success === false && isLoading === true ? (
            <p>Loading...</p>
            ) : error ? (
                <p>error</p>
            ) : data === null ? (
                <div>
                    No data found
                </div>
            ) : data? (
            <ProductDetails product={data} handleAddToCart={handleAddToCart}/>
            ) : (
                null
            )
        }
        </>
    )
}

export default Product;