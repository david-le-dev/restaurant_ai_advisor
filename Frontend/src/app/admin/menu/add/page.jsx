"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MenuForm from "@/components/MenuForm";
import { createMenu } from "@/services/menuService";

export default function AddMenuPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (payload) => {
    setSaving(true);
    setError("");
    try {
      await createMenu(payload);
      router.push("/admin/menu");
    } catch (err) {
      setError(err.message || "Failed to create menu item.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="container-page max-w-3xl">
      <h1 className="mb-4 text-2xl font-bold">Add Menu Item</h1>
      {error ? (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}
      <MenuForm onSubmit={handleSubmit} submitLabel={saving ? "Saving..." : "Create Item"} />
    </section>
  );
}
