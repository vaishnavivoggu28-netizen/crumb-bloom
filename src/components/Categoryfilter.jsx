import "../styles/CategoryFilter.css";

const ICONS = { All: "🍽️", Cakes: "🎂", Pastries: "🥐", Cookies: "🍪", Breads: "🍞" };

export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`cat-btn ${active === cat ? "active" : ""}`}
          onClick={() => onSelect(cat)}
        >
          <span className="cat-icon">{ICONS[cat]}</span>
          {cat}
        </button>
      ))}
    </div>
  );
}
