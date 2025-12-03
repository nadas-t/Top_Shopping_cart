import { NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import "../styles/NavBar.css";

export default function NavBar({ cartItens }) {
  function countCartItems(map_itens) {
    let total = 0;
    for (let item of map_itens.values()) {
      total += item.quantidade;
    }
    return total;
  }

  return (
    <nav className="NavBar" aria-label="Main navigation">
      <div className="nav-container">
        <NavLink to="/" className="brand">
          TopShop
        </NavLink>
        <div className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Shop
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <span className="cart-icon">
              <ShoppingCart size={18} />
              <span>{countCartItems(cartItens)}</span>
            </span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
