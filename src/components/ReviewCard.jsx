import StarRating from "./StarRating";

export default function ReviewCard({ review, delay = 0 }) {
  return (
    <div className="review-card fade-up" style={{ animationDelay: `${delay}ms` }}>
      <div className="review-top">
        <div className="reviewer-avatar">{review.avatar}</div>
        <div className="reviewer-info">
          <div className="reviewer-name">{review.name}</div>
          <div className="reviewer-meta">
            <StarRating value={review.rating} readonly />
          </div>
        </div>
        <div className="review-date">{review.date}</div>
      </div>
      <p className="review-comment">"{review.comment}"</p>
      <span className="review-product-tag">📦 {review.product}</span>
    </div>
  );
}
