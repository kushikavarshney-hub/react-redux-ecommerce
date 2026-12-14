import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import products from "../data/products";

function ProductDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();

    const product = products.find((item) => item.id === Number(id));

    if (!product) {
        return <h1>Product not found</h1>;
    }

    return (
        <section className="product-details">
            <h1>{product.name}</h1>
            <h2>₹{product.price}</h2>
            <p>{product.description}</p>

            <button onClick={() => dispatch(addToCart(product))}>
                Add to Cart
            </button>
            <br />
            <Link to="/products">Back to Products</Link>
        </section>
    );
}

export default ProductDetails;
