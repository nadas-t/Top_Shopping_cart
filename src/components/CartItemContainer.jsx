import { useOutletContext } from "react-router-dom";
import "../styles/CartItemContainer.css";

export default function CartItemContainer({ item }) {
  const [cartItens, setCartItens] = useOutletContext();

  if (!item) return null;

  const { id, title, price, image, quantidade = 0 } = item;

  const format = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);

  const increment = () => {
    setCartItens((prev) => {
      const newMap = new Map(prev);
      const existing = newMap.get(id) || { ...item, quantidade: 0 };
      const nextQ = (existing.quantidade || 0) + 1;
      newMap.set(id, { ...existing, quantidade: nextQ });
      return newMap;
    });
  };

  const decrement = () => {
    setCartItens((prev) => {
      const newMap = new Map(prev);
      const existing = newMap.get(id);
      if (!existing) return newMap;
      const nextQ = (existing.quantidade || 0) - 1;
      if (nextQ <= 0) {
        newMap.delete(id);
      } else {
        newMap.set(id, { ...existing, quantidade: nextQ });
      }
      return newMap;
    });
  };

  const remove = () => {
    setCartItens((prev) => {
      const newMap = new Map(prev);
      newMap.delete(id);
      return newMap;
    });
  };

  const subtotal = price * quantidade;

  return (
    <div className="CartItem">
      <img className="cart-item-image" src={image} alt={title} />
      <div className="cart-item-body">
        <h4 className="cart-item-title">{title}</h4>
        <p className="cart-item-unit">Unit: {format(price)}</p>

        <div className="cart-item-controls">
          <button
            className="qty-btn"
            onClick={decrement}
            aria-label={`Decrease quantity for ${title}`}
          >
            -
          </button>
          <span className="qty-value">{quantidade}</span>
          <button
            className="qty-btn"
            onClick={increment}
            aria-label={`Increase quantity for ${title}`}
          >
            +
          </button>
        </div>

        <p className="cart-item-subtotal">Subtotal: {format(subtotal)}</p>

        <div className="cart-item-actions">
          <button
            className="remove-button"
            onClick={remove}
            aria-label={`Remove ${title}`}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
