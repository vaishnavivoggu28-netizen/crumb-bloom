import "../styles/MenuItemCard.css";
import StarRating from "./StarRating";

const formatPrice = (n) => `Rs.${n.toFixed(0)}`;

export default function MenuItemCard({ product, cartItem, wishlist, onAddCart, onUpdateQty, onToggleWish }) {
  const inWish = wishlist.includes(product.id);
  const qty    = cartItem ? cartItem.qty : 0;
  const saving = product.originalPrice ? product.originalPrice - product.price : 0;

  return (
    <div className="card">
      <div className="card-emoji-wrap">
        <span className="card-emoji">{product.emoji}</span>
        {product.badge && (
          <span className={`card-badge ${product.badge.includes("%") ? "sale" : product.badge === "New" ? "new" : ""}`}>
            {product.badge}
          </span>
        )}
        <button className={`wishlist-btn ${inWish ? "active" : ""}`} onClick={() => onToggleWish(product.id)}>
          {inWish ? "♥" : "♡"}
        </button>
      </div>
      <div className="card-body">
        <div className="card-name">{product.name}</div>
        <div className="card-desc">{product.description}</div>
        <div className="card-rating">
          <StarRating value={product.rating} readonly />
          <span className="rating-num">{product.rating}</span>
          <span className="rating-count">({product.reviewCount})</span>
        </div>
      </div>
      <div className="card-footer">
        <div className="price-wrap">
          <span className="price-current">{formatPrice(product.price)}</span>
          {product.originalPrice && <span className="price-original">{formatPrice(product.originalPrice)}</span>}
          {saving > 0 && <span className="price-save">Save {formatPrice(saving)}</span>}
        </div>
        {qty === 0 ? (
          <button className="add-btn" onClick={() => onAddCart(product)}>🛒 Add</button>
        ) : (
          <div className="qty-controls">
            <button className="qty-btn" onClick={() => onUpdateQty(product.id, qty - 1)}>−</button>
            <span className="qty-num">{qty}</span>
            <button className="qty-btn" onClick={() => onUpdateQty(product.id, qty + 1)}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}
