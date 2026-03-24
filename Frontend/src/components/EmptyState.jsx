export default function EmptyState({ title, description }) {
  return (
    <section className="card border-dashed text-center">
      <div className="mx-auto max-w-xl space-y-2 py-6">
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
        <p className="text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </section>
  );
}
