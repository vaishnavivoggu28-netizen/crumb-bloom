import { useState } from "react";
import { initialReviews } from "../data/products";
import ReviewCard from "./ReviewCard";
import StarRating from "./StarRating";
import "../styles/Pages.css";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(initialReviews);
  const [form, setForm]       = useState({ name: "", rating: 0, product: "", comment: "" });
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name required";
    if (!form.rating)         e.rating  = "Please select a rating";
    if (!form.product.trim()) e.product = "Product name required";
    if (form.comment.trim().length < 10) e.comment = "Comment must be at least 10 characters";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const newReview = {
      id: Date.now(), name: form.name,
      avatar: form.name.split(" ").map((w) => w[0].toUpperCase()).join("").slice(0,2),
      rating: form.rating, comment: form.comment, product: form.product,
      date: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    };
    setReviews((r) => [newReview, ...r]);
    setForm({ name: "", rating: 0, product: "", comment: "" });
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((er) => { const n = {...er}; delete n[e.target.name]; return n; });
  };

  return (
    <div className="reviews-page">
      <div className="container">
        <div className="reviews-header fade-up">
          <h1>Customer <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Reviews</span></h1>
          <p>Honest words from our beloved regulars</p>
        </div>

        <div className="rating-overview">
          <div className="avg-score">{avgRating}</div>
          <div className="avg-stars">{"★".repeat(Math.round(avgRating))}{"☆".repeat(5 - Math.round(avgRating))}</div>
          <div className="avg-count">Based on {reviews.length} reviews</div>
        </div>

        <div className="reviews-layout">
          <div className="reviews-grid">
            {reviews.map((r, i) => <ReviewCard key={r.id} review={r} delay={i * 60} />)}
          </div>

          <div className="add-review-card">
            <h3>✍️ Write a Review</h3>
            {submitted && (
              <div style={{ background: "rgba(122,158,126,0.15)", color: "var(--sage)", padding: "12px 16px", borderRadius: "10px", marginBottom: "16px", fontSize: "0.88rem", fontWeight: "600" }}>
                ✅ Thank you! Your review was posted.
              </div>
            )}
            <form className="review-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input className={`form-input ${errors.name ? "error" : ""}`} name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Rating *</label>
                <StarRating value={form.rating} onChange={(v) => { setForm((f) => ({...f, rating: v})); if(errors.rating) setErrors((e) => {const n={...e}; delete n.rating; return n;}); }} />
                {errors.rating && <span className="form-error">{errors.rating}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Product *</label>
                <input className={`form-input ${errors.product ? "error" : ""}`} name="product" value={form.product} onChange={handleChange} placeholder="What did you try?" />
                {errors.product && <span className="form-error">{errors.product}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Your Review *</label>
                <textarea className={`form-textarea ${errors.comment ? "error" : ""}`} name="comment" value={form.comment} onChange={handleChange} placeholder="Tell us about your experience..." rows={4} />
                {errors.comment && <span className="form-error">{errors.comment}</span>}
              </div>
              <button type="submit" className="submit-btn" style={{ marginTop: "4px" }}>
                Post Review ✨
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
