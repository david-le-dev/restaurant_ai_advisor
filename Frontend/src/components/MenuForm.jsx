"use client";

import { useMemo, useState } from "react";

const defaultValues = {
  name: "",
  description: "",
  ingredients: "",
  allergens: "",
  price: "",
  category: "main",
  is_spicy: false,
  is_vegetarian: false
};

export default function MenuForm({
  initialValues = defaultValues,
  onSubmit,
  submitLabel = "Save"
}) {
  const parsedInitial = useMemo(
    () => ({
      ...defaultValues,
      ...initialValues,
      ingredients: Array.isArray(initialValues.ingredients)
        ? initialValues.ingredients.join(", ")
        : initialValues.ingredients || "",
      allergens: Array.isArray(initialValues.allergens)
        ? initialValues.allergens.join(", ")
        : initialValues.allergens || ""
    }),
    [initialValues]
  );

  const [formData, setFormData] = useState(parsedInitial);
  const [localError, setLocalError] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const normalizeToArray = (value) => {
    return String(value || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLocalError("");

    if (!formData.name.trim()) {
      setLocalError("Name is required.");
      return;
    }

    if (!formData.price || Number.isNaN(Number(formData.price))) {
      setLocalError("Price must be a valid number.");
      return;
    }

    const payload = {
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
      ingredients: normalizeToArray(formData.ingredients),
      allergens: normalizeToArray(formData.allergens),
      price: Number(formData.price)
    };

    await onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      {localError ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {localError}
        </div>
      ) : null}

      <div>
        <label className="mb-1 block text-sm font-medium">Name *</label>
        <input
          className="input"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Beef Burger"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Description</label>
        <textarea
          className="input min-h-24"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Juicy grilled beef burger"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">
            Ingredients (comma separated)
          </label>
          <input
            className="input"
            name="ingredients"
            value={formData.ingredients}
            onChange={handleChange}
            placeholder="beef, bun, lettuce"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">
            Allergens (comma separated)
          </label>
          <input
            className="input"
            name="allergens"
            value={formData.allergens}
            onChange={handleChange}
            placeholder="dairy, gluten"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Price *</label>
          <input
            className="input"
            name="price"
            value={formData.price}
            onChange={handleChange}
            type="number"
            min="0"
            step="0.01"
            placeholder="12.5"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Category</label>
          <input
            className="input"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="main"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="is_spicy"
            checked={Boolean(formData.is_spicy)}
            onChange={handleChange}
          />
          Is spicy
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="is_vegetarian"
            checked={Boolean(formData.is_vegetarian)}
            onChange={handleChange}
          />
          Is vegetarian
        </label>
      </div>

      <button type="submit" className="btn-primary">
        {submitLabel}
      </button>
    </form>
  );
}
