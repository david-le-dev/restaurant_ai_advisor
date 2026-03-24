import Link from "next/link";

export default function AdminPage() {
  return (
    <section className="container-page">
      <div className="card">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="mt-2 text-slate-600">
          Use this page to manage menu data used by the AI recommendation system.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/admin/menu" className="btn-primary">
            View Menu Items
          </Link>
          <Link href="/admin/menu/add" className="btn-secondary">
            Add New Menu Item
          </Link>
        </div>
      </div>
    </section>
  );
}
