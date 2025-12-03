import { useState, useEffect } from "react";
import "../styles/Card.css";
import { useOutletContext } from "react-router-dom";
import { Trash2, Minus, Plus } from "lucide-react";

export default function Card({ product }) {
  const [cartItens, setCartItens] = useOutletContext();
  const [quantidade, setQuantidade] = useState(0);

  if (!product) return null;

  const { id, title, price, description, category, image } = product;

  // SINCRONIZA O ESTADO LOCAL COM O GLOBAL
  useEffect(() => {
    const item = cartItens.get(id);
    if (item) {
      setQuantidade(item.quantidade);
    } else {
      setQuantidade(0);
    }
  }, [cartItens, id]);

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

  const shortDescription =
    description && description.length > 140
      ? description.slice(0, 137) + "..."
      : description;

  return (
    <article className="Card" aria-labelledby={`product-${id}`}>
      <img className="card-image" src={image} alt={title} />
      <div className="card-body">
        <h3 id={`product-${id}`} className="card-title">
          {title}
        </h3>
        <p className="card-category">{category}</p>
        <p className="card-price">{formattedPrice}</p>
        <p className="card-description">{shortDescription}</p>
      </div>

      {quantidade === 0 ? (
        <button
          onClick={() => {
            setQuantidade(1);
            setCartItens((prev) => {
              const newMap = new Map(prev);
              newMap.set(id, { ...product, quantidade: 1 });
              return newMap;
            });
          }}
          className="add-to-cart-button"
        >
          Add to Cart
        </button>
      ) : (
        <>
          <p>Quantity: {quantidade}</p>

          <button
            onClick={() => {
              setQuantidade(0);
              setCartItens((prev) => {
                const newMap = new Map(prev);
                newMap.delete(id);
                return newMap;
              });
            }}
          >
            <Trash2 />
          </button>

          <button
            onClick={() => {
              const newQ = quantidade + 1;
              setQuantidade(newQ);
              setCartItens((prev) => {
                const newMap = new Map(prev);
                newMap.set(id, { ...product, quantidade: newQ });
                return newMap;
              });
            }}
          >
            <Plus />
          </button>

          <button
            onClick={() => {
              const newQ = quantidade - 1;
              setQuantidade(newQ);
              setCartItens((prev) => {
                const newMap = new Map(prev);
                newQ <= 0
                  ? newMap.delete(id)
                  : newMap.set(id, { ...product, quantidade: newQ });
                return newMap;
              });
            }}
          >
            <Minus />
          </button>
        </>
      )}
    </article>
  );
}
