import { getProduct, listDeliveryRates, listCustomBaladiyat } from "@/lib/db";
import { notFound } from "next/navigation";
import ProductArt from "@/components/ProductArt";
import OrderForm from "@/components/OrderForm";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const deliveryRates = listDeliveryRates();
  const customBaladiyat = listCustomBaladiyat();

  return (
    <section className="max-w-6xl mx-auto px-5 py-12 grid md:grid-cols-2 gap-10">
      <div>
        <div className="bg-[var(--cream-deep)] rounded-3xl p-10 texture-noise sticky top-24">
          <ProductArt imageKey={product.imageKey} color={product.colors[0]?.hex} className="w-full h-72" />
        </div>
      </div>

      <div>
        <h1 className="font-display text-4xl mb-3">{product.name}</h1>
        <p className="text-[var(--walnut-soft)] leading-relaxed mb-4">{product.description}</p>
        <div className="flex items-center gap-4 mb-6 text-sm text-[var(--walnut-soft)]">
          <span>الوزن: {product.weight} kg</span>
          <span className="font-semibold text-[var(--terracotta)] text-xl">
            {product.price.toLocaleString("ar-DZ")} دج
          </span>
        </div>

        <OrderForm
          product={product}
          deliveryRates={deliveryRates}
          customBaladiyat={customBaladiyat}
        />
      </div>
    </section>
  );
}
