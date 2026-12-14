import { useDispatch } from "react-redux";
import { addToCart } from "./features/cart/cartSlice";
import { Link } from "react-router-dom";
import products from "../data/products";

function Products() {
    const dispatch = useDispatch();

    return (
        <section className="products-section">
            <h1>Products</h1>

            <div className="products-grid">
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
                        <h2>{product.name}</h2>
                        <p>₹{product.price}</p>

                        <button onClick={() => dispatch(addToCart(product))}>
                            Add to Cart
                        </button>

                        <br />

                        <Link to={`/products/${product.id}`}>
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Products;
