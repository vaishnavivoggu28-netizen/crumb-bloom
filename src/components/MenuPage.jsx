import { useEffect, useState, useCallback } from "react";
import { products, categories } from "../data/products";
import MenuItemCard from "./MenuItemCard";
import CategoryFilter from "./CategoryFilter";
import SkeletonCard from "./SkeletonCard";
import "../styles/Pages.css";

export default function MenuPage({ cart, wishlist, onAddCart, onUpdateQty, onToggleWish }) {
  const [loading, setLoading] = useState(true);
  const [items, setItems]     = useState([]);
  const [active, setActive]   = useState("All");

  useEffect(() => {
    const t = setTimeout(() => { setItems(products); setLoading(false); }, 1000);
    return () => clearTimeout(t);
  }, []);

  const getCartItem = useCallback((id) => cart.find((c) => c.id === id), [cart]);

  const filtered = items.filter((p) => active === "All" || p.category === active);

  return (
    <div className="menu-page">
      <div className="container">
        <div className="menu-header fade-up">
          <h1>Our <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Menu</span></h1>
          <p>Every item baked fresh daily with the finest ingredients</p>
        </div>

        <CategoryFilter categories={categories} active={active} onSelect={setActive} />

        <div style={{ marginBottom: "16px" }}>
          <span style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Showing <strong style={{ color: "var(--text)" }}>{loading ? "..." : filtered.length}</strong> items
            {active !== "All" && <> in <strong style={{ color: "var(--text)" }}>{active}</strong></>}
          </span>
        </div>

        {loading ? (
          <div className="menu-grid">
            {Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div className="menu-grid">
            {filtered.map((p) => (
              <MenuItemCard
                key={p.id} product={p}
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