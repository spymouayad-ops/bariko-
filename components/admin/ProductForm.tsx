"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X, Loader2 } from "lucide-react";
import ProductArt from "@/components/ProductArt";
import type { Category, Product, ProductColor } from "@/lib/types";

const IMAGE_KEYS = [
  { key: "bed", label: "سرير" },
  { key: "table", label: "طاولة" },
  { key: "cabinet", label: "خزانة" },
  { key: "sofa", label: "كنبة" },
  { key: "chair", label: "كرسي" },
];

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState(product?.name || "");
  const [description, setDescription] = useState(product?.description || "");
  const [price, setPrice] = useState(product?.price?.toString() || "");
  const [weight, setWeight] = useState(product?.weight?.toString() || "");
  const [categoryId, setCategoryId] = useState(product?.categoryId || "");
  const [imageKey, setImageKey] = useState(product?.imageKey || "chair");
  const [colors, setColors] = useState<ProductColor[]>(
    product?.colors || [{ name: "بني جوزي", hex: "#5b3a29" }]
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((c) => {
        setCategories(c);
        if (!categoryId && c[0]) setCategoryId(c[0].id);
      });
  }, []);

  function addColor() {
    setColors([...colors, { name: "", hex: "#999999" }]);
  }
  function updateColor(i: number, patch: Partial<ProductColor>) {
    setColors(colors.map((c, idx) => (idx === i ? { ...c, ...patch } : c)));
  }
  function removeColor(i: number) {
    setColors(colors.filter((_, idx) => idx !== i));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name,
      description,
      price: Number(price),
      weight: Number(weight),
      categoryId,
      imageKey,
      colors: colors.filter((c) => c.name && c.hex),
    };
    try {
      if (product) {
        await fetch(`/api/products/${product.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      router.push("/admin/dashboard/products");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 space-y-5">
        <div>
          <label className="text-sm font-medium mb-1.5 block">اسم المنتج</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
          />
        </div>

        <div>
          <label className="text-sm font-medium mb-1.5 block">الوصف</label>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-sm font-medium mb-1.5 block">السعر (دج)</label>
            <input
              required
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">الوزن (kg)</label>
            <input
              required
              type="number"
              min={0}
              step="0.5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
            />
            <p className="text-xs text-[var(--walnut-soft)] mt-1">يُستخدم لحساب سعر التوصيل</p>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">الفئة</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">الألوان المتوفرة</label>
          <div className="space-y-2">
            {colors.map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="color"
                  value={c.hex}
                  onChange={(e) => updateColor(i, { hex: e.target.value })}
                  className="w-10 h-9 rounded border border-[var(--line)] cursor-pointer"
                />
                <input
                  placeholder="اسم اللون (مثال: بني جوزي)"
                  value={c.name}
                  onChange={(e) => updateColor(i, { name: e.target.value })}
                  className="flex-1 bg-white border border-[var(--line)] rounded-lg px-3 py-2 text-sm outline-none focus-ring"
                />
                <button type="button" onClick={() => removeColor(i)} className="p-2 text-[var(--terracotta)]">
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addColor}
            className="flex items-center gap-1.5 text-sm text-[var(--sage)] mt-2"
          >
            <Plus size={15} /> إضافة لون
          </button>
        </div>
      </div>

      <div className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 space-y-5 h-fit">
        <div>
          <label className="text-sm font-medium mb-2 block">شكل المنتج (رسمة توضيحية)</label>
          <div className="grid grid-cols-3 gap-2">
            {IMAGE_KEYS.map((k) => (
              <button
                type="button"
                key={k.key}
                onClick={() => setImageKey(k.key)}
                className={`border rounded-xl p-2 flex flex-col items-center gap-1 ${
                  imageKey === k.key ? "border-[var(--terracotta)] bg-[var(--cream)]" : "border-[var(--line)]"
                }`}
              >
                <ProductArt imageKey={k.key} color={colors[0]?.hex} className="w-10 h-9" />
                <span className="text-xs">{k.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[var(--terracotta)] text-white py-3 rounded-full hover:bg-[var(--terracotta-deep)] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {saving && <Loader2 className="animate-spin" size={18} />}
          {product ? "حفظ التعديلات" : "إضافة المنتج"}
        </button>
      </div>
    </form>
  );
}
