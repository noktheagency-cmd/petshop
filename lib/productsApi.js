import { starterProducts } from "./petData";
import { parsePrice } from "./format";
import { isSupabaseConfigured, supabase } from "./supabase";

const TABLE_NAME = "products";

function normalizeProduct(product) {
  const shortDescription =
    product.short_description ||
    product.shortDescription ||
    product.taste ||
    (product.origin ? `${product.origin} mənşəli məhsul.` : "");

  const longDescription =
    product.long_description ||
    product.longDescription ||
    [shortDescription, product.origin ? `${product.origin} mənşəlidir.` : "", product.taste ? `Xüsusiyyəti: ${product.taste}.` : ""]
      .filter(Boolean)
      .join(" ");

  return {
    id: product.id,
    name: product.name,
    category: product.category || "Məhsul",
    brand: product.brand || "Brend göstərilməyib",
    shortDescription,
    longDescription,
    price: product.price,
    image: product.image || "",
    origin: product.origin || "",
    taste: product.taste || ""
  };
}

function toRow(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    brand: product.brand,
    origin: product.origin || "",
    taste: product.taste || "",
    short_description: product.shortDescription,
    long_description: product.longDescription,
    price: product.price,
    image: product.image || ""
  };
}

export async function fetchProducts() {
  if (!isSupabaseConfigured || !supabase) {
    return [...starterProducts].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) {
    throw error;
  }

  return (data || []).map(normalizeProduct);
}

export async function fetchProductById(id) {
  const products = await fetchProducts();
  return products.find((item) => item.id === id) || null;
}

export async function createProduct(product) {
  if (!isSupabaseConfigured || !supabase) {
    return normalizeProduct(product);
  }

  const { data, error } = await supabase.from(TABLE_NAME).insert(toRow(product)).select().single();

  if (error) {
    throw error;
  }

  return normalizeProduct(data);
}

export async function updateProduct(id, product) {
  if (!isSupabaseConfigured || !supabase) {
    return normalizeProduct({ ...product, id });
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update(toRow({ ...product, id }))
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return normalizeProduct(data);
}

export async function deleteProduct(id) {
  if (!isSupabaseConfigured || !supabase) {
    return true;
  }

  const { error } = await supabase.from(TABLE_NAME).delete().eq("id", id);

  if (error) {
    throw error;
  }

  return true;
}

export async function bulkDeleteProducts(ids) {
  if (!ids.length) {
    return true;
  }

  if (!isSupabaseConfigured || !supabase) {
    return true;
  }

  const { error } = await supabase.from(TABLE_NAME).delete().in("id", ids);

  if (error) {
    throw error;
  }

  return true;
}
