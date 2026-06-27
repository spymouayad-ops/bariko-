import { NextRequest, NextResponse } from "next/server";
import { listProducts, createProduct } from "@/lib/db";

export async function GET() {
  return NextResponse.json(listProducts());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const product = createProduct({
    name: body.name,
    description: body.description,
    price: Number(body.price),
    weight: Number(body.weight),
    categoryId: body.categoryId,
    colors: body.colors || [],
    imageKey: body.imageKey || "chair",
  });
  return NextResponse.json(product, { status: 201 });
}
