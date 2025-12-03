import { NavLink, useOutletContext } from "react-router-dom";
import CartItemContainer from "../components/CartItemContainer.jsx";
import "./Cart.css";
import Checkout from "../components/Checkout.jsx";

export default function Cart() {
  const [cartItens] = useOutletContext();

  const entries = Array.from(cartItens.entries());

  return (
    <div className="Cart">
      <h1>Your Shopping Cart</h1>

      <div className="cart-grid">
        <div className="cart-items">
          {entries.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty.</p>
              <NavLink to="/shop" className="go-shop-button">
                Go shopping
              </NavLink>
            </div>
          ) : (
            <>
              {entries.map(([id, item]) => (
                <CartItemContainer key={id} item={item} />
              ))}

              {/* Add more products CTA under the items */}
              <div className="add-more-wrap">
                <NavLink to="/shop" className="add-more-button">
                  Add more products
                </NavLink>
              </div>
            </>
          )}
        </div>

        {entries.length > 0 && <Checkout />}
      </div>
    </div>
  );
}
