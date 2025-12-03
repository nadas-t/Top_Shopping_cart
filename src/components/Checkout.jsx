import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import "../pages/Cart.css";

export default function Checkout() {
  const [cartItens, setCartItens] = useOutletContext();

  const entries = Array.from(cartItens.entries());

  const totalItems = entries.reduce(
    (sum, [, item]) => sum + (item.quantidade || 0),
    0
  );
  const totalPrice = entries.reduce(
    (sum, [, item]) => sum + (item.price || 0) * (item.quantidade || 0),
    0
  );

  const format = (v) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(v);

  const clearCart = () => setCartItens(new Map());

  const [showModal, setShowModal] = useState(false);

  const handleCheckout = () => {
    // show confirmation modal
    setShowModal(true);
  };

  const handleConfirm = () => {
    // clear cart and close modal
    setCartItens(new Map());
    setShowModal(false);
  };

  const handleClose = () => setShowModal(false);

  return (
    <aside className="Checkout">
      <h3>Order Summary</h3>
      <div className="summary-row">
        <span>Items</span>
        <strong>{totalItems}</strong>
      </div>
      <div className="summary-row">
        <span>Subtotal</span>
        <strong>{format(totalPrice)}</strong>
      </div>

      <div className="checkout-actions">
        <button
          className="checkout-button"
          disabled={totalItems === 0}
          onClick={handleCheckout}
        >
          Proceed to Checkout
        </button>
        <button
          className="clear-button"
          onClick={clearCart}
          disabled={totalItems === 0}
        >
          Clear Cart
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-dialog">
            <h4>Thank you for buying with us!</h4>
            <p>Your products will be sent to your address.</p>
            <div className="modal-actions">
              <button className="checkout-button" onClick={handleConfirm}>
                OK
              </button>
              <button className="clear-button" onClick={handleClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
