"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MenuCard from "@/components/MenuCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { getMenus, deleteMenuById } from "@/services/menuService";

export default function AdminMenuPage() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchMenus = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getMenus();
      setMenus(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to fetch menus.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this menu item?");
    if (!confirmed) return;

    setDeletingId(id);
    setError("");
    try {
      await deleteMenuById(id);
      setMenus((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete item.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="container-page">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Menu Management</h1>
        <Link href="/admin/menu/add" className="btn-primary">
          Add Menu Item
        </Link>
      </div>

      {error ? (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {loading ? (
        <LoadingSpinner text="Loading menu items..." />
      ) : menus.length === 0 ? (
        <EmptyState
          title="No menu items yet"
          description="Create your first menu item to start getting AI recommendations."
          actionLabel="Add Menu Item"
          actionHref="/admin/menu/add"
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {menus.map((menu) => (
            <MenuCard
              key={menu.id}
              menu={menu}
              showActions
              onDelete={() => handleDelete(menu.id)}
              deleting={deletingId === menu.id}
            />
          ))}
        </div>
      )}
    </section>
  );
}
