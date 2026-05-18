import { describe, expect, it } from "vitest";
import { buildChatReply } from "../lib/chatbot";

const products = [
  {
    id: "cat-kitten",
    name: "Royal Canin Kitten",
    category: "Pişik yemi",
    brand: "Royal Canin",
    shortDescription: "Bala pişiklər üçün premium quru yem.",
    longDescription: "Bala pişiklər üçün balanslı premium seçim.",
    price: "28.10 AZN"
  },
  {
    id: "dog-basic",
    name: "Dog Chow Adult",
    category: "İt yemi",
    brand: "Dog Chow",
    shortDescription: "Yetkin itlər üçün gündəlik quru yem.",
    longDescription: "Gündəlik istifadə üçün münasib seçim.",
    price: "18.40 AZN"
  },
  {
    id: "bird-basic",
    name: "Vitakraft Menu Parakeet",
    category: "Quş yemi",
    brand: "Vitakraft",
    shortDescription: "Tutuquşular üçün qarışıq yem.",
    longDescription: "Gündəlik quş yemi.",
    price: "9.10 AZN"
  }
];

describe("chatbot reply builder", () => {
  it("returns category overview for generic food type question", () => {
    const reply = buildChatReply("Hansi yem novleri var?", [], products);
    expect(reply).toContain("dörd əsas istiqamət");
  });

  it("recommends kitten food for kitten-related questions", () => {
    const reply = buildChatReply("Bala pisik ucun en yaxsi yem hansidir?", [], products);
    expect(reply).toContain("Royal Canin Kitten");
  });

  it("uses history when user asks for help", () => {
    const reply = buildChatReply("Komek et", [{ text: "Pisik ucun yem axtariram" }], products);
    expect(reply).toContain("Pişik yemi seçimi");
  });
});
