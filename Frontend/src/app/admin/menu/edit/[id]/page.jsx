"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import MenuForm from "@/components/MenuForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import { getMenuById, updateMenuById } from "@/services/menuService";

export default function EditMenuPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getMenuById(id);
        setInitialData(data);
      } catch (err) {
        setError(err.message || "Failed to load menu item.");
      } finally {
        setLoading(false);
      }
    };
    if (id) run();
  }, [id]);

  const handleSubmit = async (payload) => {
    setSaving(true);
    setError("");
    try {
      await updateMenuById(id, payload);
      router.push("/admin/menu");
    } catch (err) {
      setError(err.message || "Failed to update menu item.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="container-page">
        <LoadingSpinner text="Loading menu item..." />
      </section>
    );
  }

  return (
    <section className="container-page max-w-3xl">
      <h1 className="mb-4 text-2xl font-bold">Edit Menu Item</h1>
      {error ? (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}
      {initialData ? (
        <MenuForm
          initialValues={initialData}
          onSubmit={handleSubmit}
          submitLabel={saving ? "Saving..." : "Update Item"}
        />
      ) : null}
    </section>
  );
}
