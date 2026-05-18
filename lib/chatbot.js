import { normalizeText, parsePrice } from "./format";

export function byCategory(products, label) {
  return products.filter((item) => normalizeText(item.category).includes(label));
}

export function pickTop(products, count = 3) {
  return products
    .slice(0, count)
    .map((item) => `${item.name} (${item.price})`)
    .join(", ");
}

export function buildChatReply(message, history, products) {
  const text = normalizeText(message);
  const previous = normalizeText(history.map((item) => item.text).join(" "));

  if (!text) {
    return "Sualını yaza bilərsən. Məsələn: bala pişik üçün ən yaxşı yem hansıdır?";
  }

  if (text.includes("salam") || text.includes("necese") || text.includes("necesen")) {
    return "Salam. Mən sənə məhsul seçimi, qiymət, növlər və ümumi pet qidalanması barədə kömək edə bilərəm.";
  }

  if (text.includes("hansi yem novleri var") || (text.includes("umumi") && previous.includes("novleri"))) {
    return "Hazırda dörd əsas istiqamət var: it yemləri, pişik yemləri, quş yemləri və balıq yemləri. Hər birində quru yem, yaş yem və gündəlik qarışıq tipli seçimlər var.";
  }

  if (text.includes("bala pisik") || (text.includes("pisik") && text.includes("en yaxsi"))) {
    const kittens = products.filter(
      (item) =>
        normalizeText(item.category).includes("pisik") &&
        (normalizeText(item.name).includes("kitten") ||
          normalizeText(item.shortDescription).includes("bala") ||
          normalizeText(item.longDescription).includes("bala"))
    );

    if (kittens.length) {
      const best = [...kittens].sort((a, b) => parsePrice(b.price) - parsePrice(a.price))[0];
      return `Bala pişik üçün mən ${best.name} məhsulunu önərərəm. ${best.shortDescription} Qiyməti ${best.price}-dir.`;
    }
  }

  if (text.includes("20 azn") || text.includes("ucuz")) {
    const cheap = products.filter((item) => parsePrice(item.price) < 20);
    if (cheap.length) {
      return `20 AZN-dən aşağı seçimlər var: ${pickTop(cheap, 4)}. İstəsən bunları kateqoriya üzrə də ayırım.`;
    }
  }

  if (text.includes("it")) {
    const dogs = byCategory(products, "it");
    return dogs.length
      ? `İt yemləri arasında bunları görə bilərsən: ${pickTop(dogs)}. İstəsən quru yem, yaş yem və ya premium seçim kimi daha da daraldaq.`
      : "Hazırda it yemi tapılmadı.";
  }

  if (text.includes("pisik")) {
    const cats = byCategory(products, "pisik");
    return cats.length
      ? `Pişik yemləri arasında bunları görə bilərsən: ${pickTop(cats)}. İstəsən bala pişik, steril pişik və ya premium seçim kimi daha da dəqiqləşdirək.`
      : "Hazırda pişik yemi tapılmadı.";
  }

  if (text.includes("qus")) {
    const birds = byCategory(products, "qus");
    return birds.length ? `Quş yemlərində seçimlər bunlardır: ${pickTop(birds)}.` : "Hazırda quş yemi tapılmadı.";
  }

  if (text.includes("baliq")) {
    const fish = byCategory(products, "baliq");
    return fish.length ? `Balıq yemlərində seçimlər bunlardır: ${pickTop(fish)}.` : "Hazırda balıq yemi tapılmadı.";
  }

  const named = products.find((item) => text.includes(normalizeText(item.name)));
  if (named) {
    return `${named.name}: ${named.longDescription || named.shortDescription} Qiyməti ${named.price}-dir.`;
  }

  if (text.includes("komek")) {
    if (previous.includes("pisik")) {
      return "Pişik yemi seçimi üçün yaş qrupu, premium istəyi və qiymət aralığını de. Məsələn: bala pişik üçün 30 AZN-ə qədər premium yem.";
    }

    if (previous.includes("it")) {
      return "İt yemi seçimi üçün cins ölçüsü, quru və ya yaş yem istəyi, bir də qiymət aralığını de. Mən daha dəqiq seçim edim.";
    }

    return "Sənə daha yaxşı kömək etməyim üçün heyvan növünü de: it, pişik, quş yoxsa balıq?";
  }

  return "Mən sənə məhsul seçimi, qiymət, premium seçim, bala heyvanlar üçün yem və kateqoriya üzrə kömək edə bilərəm. Məsələn: 20 AZN-dən ucuz pişik yemi var?";
}
