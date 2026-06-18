import { useEffect, useState, useCallback } from "react";
import { products, stats, initialReviews } from "../data/products";
import MenuItemCard from "./MenuItemCard";
import ReviewCard from "./ReviewCard";
import SkeletonCard from "./SkeletonCard";
import "../styles/Pages.css";

export default function HomePage({ cart, wishlist, onAddCart, onUpdateQty, onToggleWish, onNavigate }) {
  const [loading, setLoading] = useState(true);
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const t = setTimeout(() => {
      setFeatured(products.filter((p) => p.featured));
      setLoading(false);
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  const getCartItem = useCallback((id) => cart.find((c) => c.id === id), [cart]);

  const avgRating = (initialReviews.reduce((s, r) => s + r.rating, 0) / initialReviews.length).toFixed(1);

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-badge"> Freshly baked every morning</div>
          <h1 className="hero-title">
            Where Every Bite Tells<br /><span>a Delicious Story</span>
          </h1>
          <p className="hero-desc">
            Hand-crafted pastries, artisan breads, and celebration cakes — made with love and the finest ingredients since 2016.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => onNavigate("Menu")}>
               Explore Menu
            </button>
            <button className="btn-secondary" onClick={() => onNavigate("Order")}>
              Place Order
            </button>
          </div>
        </div>
      </section>

      <div className="container">
        {/* STATS */}
        <div className="stats-bar">
          {stats.map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* FEATURED */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Our <span>Signature</span> Bakes</h2>
            <button className="see-all-btn" onClick={() => onNavigate("Menu")}>See all →</button>
          </div>
          <div className="featured-grid">
            {loading
              ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
              : featured.map((p, i) => (
                <MenuItemCard
                  key={p.id}
                  product={p}
                  cartItem={getCartItem(p.id)}
                  wishlist={wishlist}
                  onAddCart={onAddCart}
                  onUpdateQty={onUpdateQty}
                  onToggleWish={onToggleWish}
                />
              ))
            }
          </div>
        </section>

        {/* OFFER BANNER */}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="offer-banner">
            <div className="offer-text">
              <div className="offer-tag">Limited Time Offer</div>
              <div className="offer-title">Get 10% off on orders above Rs.500!</div>
              <div className="offer-desc">
                Use code <strong>BLOOM10</strong> at checkout — on cakes, pastries, cookies and more.
              </div>
            </div>
            <button className="offer-btn" onClick={() => onNavigate("Menu")}>
              Shop Now →
            </button>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">What Our <span>Customers</span> Say</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
              <span style={{ color: "var(--gold)", fontSize: "1rem" }}>★</span>
              <strong style={{ color: "var(--text)" }}>{avgRating}</strong> avg from {initialReviews.length} reviews
            </div>
          </div>
          <div className="testimonials-grid">
            {initialReviews.slice(0, 3).map((r, i) => (
              <ReviewCard key={r.id} review={r} delay={i * 80} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <button className="btn-secondary" onClick={() => onNavigate("Reviews")}>
              Read all reviews →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
