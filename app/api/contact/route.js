import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { appendToCollection, readCollection } from "@/lib/db";

const FILE = "messages.json";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, message } = body;

    if (!name?.trim() || !phone?.trim() || !message?.trim()) {
      return NextResponse.json(
        { success: false, error: "Sab fields fill karna zaroori hai." },
        { status: 400 }
      );
    }

    const entry = {
      id: uuidv4().slice(0, 8).toUpperCase(),
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    await appendToCollection(FILE, entry);

    return NextResponse.json({ success: true, entry });
  } catch (err) {
    console.error("Contact error:", err);
    return NextResponse.json(
      { success: false, error: "Kuch ghalat ho gaya. Dobara try karein." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const messages = await readCollection(FILE);
  return NextResponse.json({ success: true, messages });
}
