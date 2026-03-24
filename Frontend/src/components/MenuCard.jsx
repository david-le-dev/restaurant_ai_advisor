import Link from "next/link";

function Tag({ label }) {
  return (
    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">{label}</span>
  );
}

export default function MenuCard({ menu, showActions = false, onDelete, deleting = false }) {
  return (
    <article className="card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">{menu.name}</h2>
          <p className="mt-1 text-sm text-slate-600">{menu.description || "No description"}</p>
        </div>
        <p className="text-lg font-bold text-teal-700">${Number(menu.price || 0).toFixed(2)}</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {menu.category ? <Tag label={`Category: ${menu.category}`} /> : null}
        {menu.is_spicy ? <Tag label="Spicy" /> : <Tag label="Not spicy" />}
        {menu.is_vegetarian ? <Tag label="Vegetarian" /> : <Tag label="Non-vegetarian" />}
      </div>

      <div className="mt-3">
        <h3 className="text-sm font-semibold">Ingredients</h3>
        <p className="mt-1 text-sm text-slate-600">
          {Array.isArray(menu.ingredients) && menu.ingredients.length > 0
            ? menu.ingredients.join(", ")
            : "No ingredients listed"}
        </p>
      </div>

      <div className="mt-3">
        <h3 className="text-sm font-semibold">Allergens</h3>
        <p className="mt-1 text-sm text-slate-600">
          {Array.isArray(menu.allergens) && menu.allergens.length > 0
            ? menu.allergens.join(", ")
            : "No allergens listed"}
        </p>
      </div>

      {showActions ? (
        <div className="mt-4 flex gap-2">
          <Link href={`/admin/menu/edit/${menu.id}`} className="btn-secondary">
            Edit
          </Link>
          <button className="btn-danger" type="button" onClick={onDelete} disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      ) : null}
    </article>
  );
}
