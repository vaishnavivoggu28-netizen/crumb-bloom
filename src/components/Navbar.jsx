import { useState } from "react";
import "../styles/Navbar.css";

const PAGES = ["Home","Menu","Wishlist","Order","Reviews"];

export default function Navbar({ page, onNavigate, cartCount, wishlistCount, darkMode, onToggleDark, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navTo = (p) => { onNavigate(p); setMenuOpen(false); };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-logo" onClick={() => navTo("Home")}>
            <span className="logo-icon">🥐</span>
            <div>
              <div className="logo-name">Crumb &amp; Bloom</div>
              <span className="logo-tagline">Artisan Bakery</span>
            </div>
          </div>

          <div className="navbar-nav">
            {PAGES.map((p) => (
              <button
                key={p}
                className={`nav-btn ${page === p ? "active" : ""}`}
                onClick={() => navTo(p)}
              >
                {p}
                {p === "Wishlist" && wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
              </button>
            ))}
          </div>

          <div className="navbar-actions">
            <button className="icon-btn" onClick={onToggleDark} title="Toggle dark mode">
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button className="icon-btn" onClick={onOpenCart} title="Cart">
              🛒
              {cartCount > 0 && <span className="icon-count">{cartCount}</span>}
            </button>
            <button className="icon-btn hamburger" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          {PAGES.map((p) => (
            <button
              key={p}
              className={`mobile-nav-btn ${page === p ? "active" : ""}`}
              onClick={() => navTo(p)}
            >
              {p}
              {p === "Wishlist" && wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
