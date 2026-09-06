import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { appendToCollection, readCollection } from "@/lib/db";

const FILE = "orders.json";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, item, time, notes } = body;

    if (!name?.trim() || !phone?.trim() || !item?.trim()) {
      return NextResponse.json(
        { success: false, error: "Naam, phone aur item choose karna zaroori hai." },
        { status: 400 }
      );
    }

    const phoneDigits = phone.replace(/[^0-9]/g, "");
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { success: false, error: "Sahi phone / WhatsApp number likhein." },
        { status: 400 }
      );
    }

    const order = {
      id: uuidv4().slice(0, 8).toUpperCase(),
      name: name.trim(),
      phone: phone.trim(),
      item: item.trim(),
      time: time || null,
      notes: notes?.trim() || "",
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    await appendToCollection(FILE, order);

    return NextResponse.json({ success: true, orderId: order.id, order });
  } catch (err) {
    console.error("Pre-order error:", err);
    return NextResponse.json(
      { success: false, error: "Kuch ghalat ho gaya. Dobara try karein." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const orders = await readCollection(FILE);
  return NextResponse.json({ success: true, orders });
}
