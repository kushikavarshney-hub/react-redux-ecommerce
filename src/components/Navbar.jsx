import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
    const items = useSelector((state) => state.cart.items);

    const cartCount = items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <nav>
            <h2>ShopEase</h2>
            <div>
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/cart">Cart ({cartCount})</Link>
            </div>
        </nav>
    );
}

export default Navbar;
