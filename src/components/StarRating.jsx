import "../styles/StarRating.css";

export default function StarRating({ value, onChange, readonly = false }) {
  if (readonly) {
    return (
      <span className="star-rating-display">
        {"★".repeat(Math.floor(value))}{"☆".repeat(5 - Math.floor(value))}
      </span>
    );
  }
  return (
    <div className="star-rating">
      {[1,2,3,4,5].map((s) => (
        <button
          key={s} type="button"
          className={`star-btn ${s <= value ? "filled" : ""}`}
          onClick={() => onChange && onChange(s)}
        >★</button>
      ))}
    </div>
  );
}
