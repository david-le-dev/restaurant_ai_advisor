import RecommendationCard from "@/components/RecommendationCard";

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

export default function HistoryCard({ record, index }) {
  const parsed = record.parsed_preferences || {};
  const query = record.query || record.user_query || "Unknown query";
  const createdAt = record.created_at || record.createdAt || "";

  return (
    <article className="card">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">History #{index + 1}</h2>
        {createdAt ? <span className="text-xs text-slate-500">{createdAt}</span> : null}
      </div>

      <p className="rounded-md bg-slate-50 px-3 py-2 text-sm">
        <span className="font-semibold">Query:</span> {query}
      </p>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {Object.entries(parsed).map(([key, value]) => (
          <div key={key} className="rounded-md border border-slate-200 p-3">
            <p className="text-sm font-semibold capitalize">{key.replace("_", " ")}</p>
            <p className="mt-1 text-sm text-slate-600">
              {safeArray(value).length > 0 ? safeArray(value).join(", ") : "None"}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <RecommendationCard title="Recommended Items" items={safeArray(record.recommended_items)} />
        <RecommendationCard
          title="Avoid Items"
          items={safeArray(record.avoid_items)}
          type="avoid"
        />
      </div>
    </article>
  );
}
