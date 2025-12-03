import { NavLink } from "react-router-dom";
import "../styles/Home.css";

export default function Home() {
  return (
    <div className="HomePage">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">TopShop — Your favorite online store</h1>
          <p className="hero-sub">Discover quality products at great prices. Fast shipping and easy returns.</p>

          <div className="hero-ctas">
            <NavLink to="/shop" className="primary-cta">
              Shop Now
            </NavLink>
            <NavLink to="/cart" className="secondary-cta">
              View Cart
            </NavLink>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-card">🛍️</div>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <h3>Free shipping</h3>
          <p>On orders over $50 — fast and trackable delivery.</p>
        </div>
        <div className="feature">
          <h3>Secure payments</h3>
          <p>We support modern, secure payment methods.</p>
        </div>
        <div className="feature">
          <h3>Easy returns</h3>
          <p>Hassle-free returns within 30 days.</p>
        </div>
      </section>
    </div>
  );
}
