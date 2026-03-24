const toneStyles = {
  good: {
    badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
    accent: "border-emerald-100"
  },
  avoid: {
    badge: "border-red-200 bg-red-50 text-red-700",
    accent: "border-red-100"
  }
};

export default function RecommendationCard({
  title,
  description,
  items = [],
  type = "good",
  emptyMessage = "No items found."
}) {
  const styles = toneStyles[type] || toneStyles.good;

  return (
    <section className="card space-y-4">
      <div className="space-y-2">
        <div
          className={`inline-flex rounded-full border px-3 py-1 text-sm font-semibold ${styles.badge}`}
        >
          {title}
        </div>
        {description ? <p className="text-sm text-slate-600">{description}</p> : null}
      </div>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
          {emptyMessage}
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li
              key={`${item.name}-${index}`}
              className={`rounded-xl border bg-white p-4 ${styles.accent}`}
            >
              <p className="text-base font-semibold text-slate-900">{item.name}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.reason}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
