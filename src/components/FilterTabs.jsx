export default function FilterTabs({ current, items, onChange, accent = "blue" }) {
  return (
    <div className="filter-tabs">
      <button
        className={`filter-tab ${current === "all" ? `is-${accent}` : ""}`}
        onClick={() => onChange("all")}
        type="button"
      >
        全部
      </button>
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <button
            className={`filter-tab ${current === item.slug ? `is-${accent}` : ""}`}
            key={item.slug}
            onClick={() => onChange(item.slug)}
            type="button"
          >
            {Icon ? <Icon size={16} /> : null}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
