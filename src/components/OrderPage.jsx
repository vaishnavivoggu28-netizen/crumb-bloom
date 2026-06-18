import { useState } from "react";
import GuestOrderForm from "./GuestOrderForm";
import "../styles/Pages.css";

const fmt = (n) => `Rs.${n.toFixed(0)}`;
const getTotal = (items) => items.reduce((s, i) => s + i.price * i.qty, 0);

export default function OrderPage({ cart, onClearCart, onNavigate }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderRef, setOrderRef] = useState("");

  const subtotal = getTotal(cart);
  const discount = subtotal > 500 ? Math.round(subtotal * 0.1) : 0;
  const delivery = subtotal > 0 && subtotal < 300 ? 40 : 0;
  const total    = subtotal - discount + delivery;

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setOrderRef("CB" + Date.now().toString().slice(-6));
      setLoading(false);
      setSuccess(true);
      onClearCart();
    }, 2000);
  };

  if (success) {
    return (
      <div className="order-page">
        <div className="container">
          <div className="order-success">
            <div className="order-success-icon">🎉</div>
            <h2>Order Placed!</h2>
            <p>Your order <strong>#{orderRef}</strong> is confirmed.<br />We'll bake it fresh and deliver soon! 🥐</p>
            <div style={{ display:"flex", gap:"12px", justifyContent:"center", flexWrap:"wrap" }}>
              <button className="btn-primary" onClick={() => { setSuccess(false); onNavigate("Home"); }}>Back to Home</button>
              <button className="btn-secondary" onClick={() => { setSuccess(false); onNavigate("Menu"); }}>Order More</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-page">
      <div className="container">
        <div className="order-header fade-up">
          <h1>Place Your <span style={{ color:"var(--gold)", fontStyle:"italic" }}>Order</span></h1>
          <p>Fill in your details and we'll deliver fresh to your door</p>
        </div>

        {cart.length === 0 ? (
          <div className="order-empty">
            <div className="order-empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p style={{ marginBottom:"24px" }}>Add items to your cart before placing an order.</p>
            <button className="btn-primary" onClick={() => onNavigate("Menu")}>Browse Menu →</button>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 360px", gap:"28px", alignItems:"start" }}>
            <div className="order-card">
              <GuestOrderForm onSubmit={handleSubmit} loading={loading} />
            </div>
            <div className="cart-summary-card">
              <h2>Order Summary</h2>
              <div className="summary-items">
                {cart.map((item) => (
                  <div key={item.id} className="summary-item">
                    <span className="summary-item-name"><span>{item.emoji}</span>{item.name} ×{item.qty}</span>
                    <span className="summary-item-price">{fmt(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-totals">
                <div className="summary-total-row"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
                {discount > 0 && <div className="summary-total-row disc"><span>Discount (10%)</span><span>−{fmt(discount)}</span></div>}
                <div className="summary-total-row"><span>Delivery</span><span>{delivery > 0 ? fmt(delivery) : "Free"}</span></div>
                <div className="summary-total-row grand"><span>Total</span><span>{fmt(total)}</span></div>
              </div>
              {discount === 0 && subtotal > 0 && (
                <p style={{ fontSize:"0.78rem", color:"var(--sage)", marginTop:"10px", background:"rgba(122,158,126,0.1)", padding:"8px 12px", borderRadius:"8px" }}>
                  💡 Add Rs.{500 - subtotal} more for a 10% discount!
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
