import "../styles/CartDrawer.css";

const fmt = (n) => `Rs.${n.toFixed(0)}`;
const getTotal = (items) => items.reduce((s, i) => s + i.price * i.qty, 0);

export default function CartDrawer({ cart, onClose, onUpdateQty, onRemove, onClear, onCheckout }) {
  const subtotal = getTotal(cart);
  const discount = subtotal > 500 ? Math.round(subtotal * 0.1) : 0;
  const delivery = subtotal > 0 && subtotal < 300 ? 40 : 0;
  const total    = subtotal - discount + delivery;

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">
        <div className="cart-header">
          <div>
            <div className="cart-title">Your Cart</div>
            <div className="cart-count">{cart.length} item{cart.length !== 1 ? "s" : ""}</div>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Add some delicious items!</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <span className="cart-item-emoji">{item.emoji}</span>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">{fmt(item.price)} each</div>
                  </div>
                  <div className="cart-item-controls">
                    <button className="ci-qty-btn" onClick={() => onUpdateQty(item.id, item.qty - 1)}>−</button>
                    <span className="ci-qty">{item.qty}</span>
                    <button className="ci-qty-btn" onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
                    <button className="ci-remove" onClick={() => onRemove(item.id)}>🗑</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-summary">
                <div className="summary-row"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
                {discount > 0 && <div className="summary-row discount"><span>Discount (10%)</span><span>−{fmt(discount)}</span></div>}
                <div className="summary-row"><span>Delivery</span><span>{delivery > 0 ? fmt(delivery) : "Free"}</span></div>
                {subtotal > 0 && subtotal < 300 && (
                  <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
                    Add Rs.{300 - subtotal} more for free delivery
                  </div>
                )}
                <div className="summary-row total"><span>Total</span><span>{fmt(total)}</span></div>
              </div>
              <button className="checkout-btn" onClick={onCheckout}>Place Order →</button>
              <button className="clear-btn" onClick={onClear}>Clear cart</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
