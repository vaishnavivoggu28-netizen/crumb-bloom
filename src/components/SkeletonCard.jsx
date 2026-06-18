import "../styles/SkeletonCard.css";

export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skel-img" />
      <div className="skel-body">
        <div className="skeleton skel-title" />
        <div className="skeleton skel-desc" />
        <div className="skeleton skel-desc2" />
      </div>
      <div className="skel-footer">
        <div className="skeleton skel-price" />
        <div className="skeleton skel-btn" />
      </div>
    </div>
  );
}
