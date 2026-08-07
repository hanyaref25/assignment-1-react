export default function CategoryFilter({ categories, active, onChange }) {
  const pillClass = (isActive) =>
    `whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${
      isActive
        ? "bg-ember-500 text-white shadow-lg shadow-ember-500/20"
        : "bg-white/5 text-white/70 hover:bg-white/10"
    }`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button className={pillClass(active === "الكل")} onClick={() => onChange("الكل")}>
        جميع المقالات
      </button>
      {categories.map((cat) => (
        <button
          key={cat.name}
          className={pillClass(active === cat.name)}
          onClick={() => onChange(cat.name)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
