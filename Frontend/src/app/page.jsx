import Link from "next/link";

export default function HomePage() {
  const quickLinks = [
    { href: "/admin", label: "Admin Dashboard" },
    { href: "/admin/menu", label: "Manage Menus" },
    { href: "/chat", label: "Customer Chat" }
  ];

  return (
    <section className="container-page">
      <div className="card">
        <p className="mb-3 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700">
          Restaurant AI Agent
        </p>
        <h1 className="mb-3 text-3xl font-bold md:text-4xl">
          Smart Menu Recommendations for Your Customers
        </h1>
        <p className="max-w-3xl text-slate-600">
          Manage menu items and ask natural questions like: "I like beef and I am
          allergic to peanuts." The app calls your backend AI and shows safe
          recommendations clearly.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {quickLinks.map((item) => (
            <Link key={item.href} href={item.href} className="btn-primary text-center">
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="card">
          <h2 className="text-lg font-semibold">Fast Admin Workflow</h2>
          <p className="mt-2 text-sm text-slate-600">
            Add, edit, and delete menu items with a beginner-friendly form.
          </p>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold">AI Recommendation Chat</h2>
          <p className="mt-2 text-sm text-slate-600">
            Parse customer preferences and return recommended and avoid items.
          </p>
        </div>
      </div>
    </section>
  );
}
