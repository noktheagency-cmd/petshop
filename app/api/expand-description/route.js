import { NextResponse } from "next/server";

function expandLocally({ name, category, brand, prompt }) {
  const parts = [prompt, `${brand || "Bu brendin"} ${category || "mehsulu"} gunluk qidalanmada rahat secimdir.`];

  if ((prompt || "").toLowerCase().includes("bala")) {
    parts.push("Xususile boyume dovrunde olan heyvanlar ucun qida balansini destekleyen yumsaq ve rahat qebul olunan menudur.");
  }

  if ((prompt || "").toLowerCase().includes("premium")) {
    parts.push("Premium seqmentde oldugu ucun daha balansli terkib, sabit keyfiyyet ve gunluk istifadede guven veren netice sunur.");
  }

  return `${name || "Bu mehsul"} ucun etrafli tesvir: ${parts.join(" ")}`.trim();
}

export async function POST(request) {
  const payload = await request.json();

  return NextResponse.json({
    description: expandLocally(payload)
  });
}
