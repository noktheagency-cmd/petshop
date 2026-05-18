import { NextResponse } from "next/server";
import { buildChatReply } from "../../../lib/chatbot";
import { fetchProducts } from "../../../lib/productsApi";

export async function POST(request) {
  const { message, history = [] } = await request.json();
  const products = await fetchProducts();

  return NextResponse.json({
    reply: buildChatReply(message, history, products)
  });
}
