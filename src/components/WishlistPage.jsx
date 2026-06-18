import { useCallback } from "react";
import { products } from "../data/products";
import MenuItemCard from "./MenuItemCard";
import "../styles/Pages.css";

export default function WishlistPage({ cart, wishlist, onAddCart, onUpdateQty, onToggleWish, onNavigate }) {
  const wishProducts = products.filter((p) => wishlist.includes(p.id));
  const getCartItem  = useCallback((id) => cart.find((c) => c.id === id), [cart]);

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header fade-up">
          <h1>My <span style={{ color: "var(--rose)", fontStyle: "italic" }}>Wishlist</span></h1>
          <p style={{ color: "var(--text-muted)" }}>{wishProducts.length} item{wishProducts.length !== 1 ? "s" : ""} saved</p>
        </div>

        {wishProducts.length === 0 ? (
          <div className="wishlist-empty">
            <div className="wishlist-empty-icon">♡</div>
            <h2>Your wishlist is empty</h2>
            <p>Save your favourite treats and find them here!</p>
            <button className="btn-primary" onClick={() => onNavigate("Menu")}>
              Browse Menu →
            </button>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishProducts.map((p) => (
              <MenuItemCard
                key={p.id}
                product={p}
                cartItem={getCartItem(p.id)}
                wishlist={wishlist}
                onAddCart={onAddCart}
                onUpdateQty={onUpdateQty}
                onToggleWish={onToggleWish}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
