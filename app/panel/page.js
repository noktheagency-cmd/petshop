"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import {
  bulkDeleteProducts,
  createProduct,
  deleteProduct,
  fetchProducts,
  updateProduct
} from "../../lib/productsApi";
import { isSupabaseConfigured, supabase } from "../../lib/supabase";

const STORAGE_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || "product-images";

const emptyForm = {
  id: "",
  name: "",
  category: "İt yemi",
  brand: "",
  shortDescription: "",
  longDescription: "",
  price: "",
  image: ""
};

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

async function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadImageToStorage(file, productId) {
  if (!isSupabaseConfigured || !supabase) {
    return readFileAsDataUrl(file);
  }

  const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safeId = productId || `product-${Date.now()}`;
  const filePath = `${safeId}/${Date.now()}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: true,
      contentType: file.type || "image/jpeg"
    });

  if (uploadError) {
    throw uploadError;
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

export default function PanelPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState("");
  const [panelUser, setPanelUser] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    loadProducts();
    loadMe();
  }, []);

  async function loadProducts() {
    const data = await fetchProducts();
    setProducts(data);
  }

  async function loadMe() {
    try {
      const response = await fetch("/api/panel/me", { cache: "no-store" });
      const payload = await response.json();
      setPanelUser(payload?.username || "");
    } catch {
      setPanelUser("");
    }
  }

  const filteredProducts = useMemo(() => {
    const query = search.toLowerCase();

    return products.filter((product) =>
      [product.name, product.brand, product.category, product.shortDescription]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [products, search]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId("");
    setNotice("");
  }

  function startEdit(product) {
    setEditingId(product.id);
    setForm({
      id: product.id,
      name: product.name,
      category: product.category,
      brand: product.brand,
      shortDescription: product.shortDescription,
      longDescription: product.longDescription,
      price: product.price.replace(" AZN", ""),
      image: product.image || ""
    });
    setNotice("");
  }

  function toggleSelected(id) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setNotice("");

    const payload = {
      id: editingId || slugify(form.name),
      name: form.name.trim(),
      category: form.category.trim(),
      brand: form.brand.trim(),
      shortDescription: form.shortDescription.trim(),
      longDescription: form.longDescription.trim(),
      price: `${form.price.trim()} AZN`,
      image: form.image.trim()
    };

    try {
      if (editingId) {
        await updateProduct(editingId, payload);
      } else {
        await createProduct(payload);
      }

      resetForm();
      await loadProducts();
      setNotice("Məhsul uğurla saxlanıldı.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    await deleteProduct(id);
    if (editingId === id) {
      resetForm();
    }
    setSelectedIds((current) => current.filter((item) => item !== id));
    await loadProducts();
  }

  async function handleBulkDelete() {
    await bulkDeleteProducts(selectedIds);
    setSelectedIds([]);
    if (selectedIds.includes(editingId)) {
      resetForm();
    }
    await loadProducts();
  }

  async function handleEnhanceDescription() {
    const response = await fetch("/api/expand-description", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        category: form.category,
        brand: form.brand,
        prompt: form.shortDescription
      })
    });

    const payload = await response.json();
    setForm((current) => ({
      ...current,
      longDescription: payload.description || current.longDescription
    }));
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setUploading(true);
    setNotice("");

    try {
      const imageUrl = await uploadImageToStorage(file, editingId || slugify(form.name || "product"));
      setForm((current) => ({ ...current, image: imageUrl }));
      setNotice(
        isSupabaseConfigured
          ? "Şəkil Supabase Storage-a yükləndi və link forma əlavə olundu."
          : "Supabase qurulmadığı üçün şəkil lokal data formatında saxlandı."
      );
    } catch {
      setNotice("Şəkil yüklənərkən problem yarandı.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function handleLogout() {
    await fetch("/api/panel/logout", { method: "POST" });
    window.location.href = "/panel/login";
  }

  return (
    <main className="panel-shell">
      <section className="panel-intro">
        <div>
          <span className="eyebrow">Admin panel</span>
          <h1>Salam, {panelUser || "admin"}</h1>
          <p>Buradan məhsulları əlavə et, yenilə, axtar və toplu sil.</p>
        </div>

        <div className="panel-head-actions">
          <span className="hello-badge">{products.length} məhsul</span>
          <button type="button" className="logout-link" onClick={handleLogout}>
            Çıxış
          </button>
        </div>
      </section>

      <section className="panel-card">
        <h2>{editingId ? "Məhsulu yenilə" : "Yeni məhsul əlavə et"}</h2>

        <form className="panel-form" onSubmit={handleSubmit}>
          <label>
            Məhsul adı
            <input name="name" value={form.name} onChange={handleChange} />
          </label>

          <label>
            Kateqoriya
            <select name="category" value={form.category} onChange={handleChange}>
              <option>İt yemi</option>
              <option>Pişik yemi</option>
              <option>Quş yemi</option>
              <option>Balıq yemi</option>
            </select>
          </label>

          <label>
            Brend
            <input name="brand" value={form.brand} onChange={handleChange} />
          </label>

          <label>
            Qısa təsvir
            <textarea
              name="shortDescription"
              value={form.shortDescription}
              onChange={handleChange}
            />
          </label>

          <div className="table-actions">
            <button type="button" className="secondary-btn" onClick={handleEnhanceDescription}>
              AI ilə genişləndir
            </button>
            <span className="muted">Qısa yaz, sistem ətraflı açıqlama qursun.</span>
          </div>

          <label>
            Ətraflı təsvir
            <textarea
              name="longDescription"
              value={form.longDescription}
              onChange={handleChange}
            />
          </label>

          <label>
            Qiymət
            <input name="price" value={form.price} onChange={handleChange} placeholder="29.90" />
          </label>

          <label>
            Şəkil linki
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://... və ya Storage linki"
            />
          </label>

          <label>
            Şəkil yüklə
            <input type="file" accept="image/*" onChange={handleImageUpload} />
          </label>

          {notice ? <p className="muted">{notice}</p> : null}

          {form.image ? (
            <div className="panel-image-preview">
              <img src={form.image} alt="Məhsul önizləməsi" />
            </div>
          ) : null}

          <div className="form-actions">
            <button type="submit" className="primary-btn" disabled={saving || uploading}>
              {saving ? "Saxlanır..." : uploading ? "Şəkil yüklənir..." : editingId ? "Yenilə" : "Əlavə et"}
            </button>
            <button type="button" className="ghost-link" onClick={resetForm}>
              Formu təmizlə
            </button>
          </div>
        </form>
      </section>

      <section className="panel-card">
        <div className="panel-head-actions">
          <h2>Məhsul siyahısı</h2>
          <button
            type="button"
            className="danger-btn"
            disabled={!selectedIds.length}
            onClick={handleBulkDelete}
          >
            Toplu sil ({selectedIds.length})
          </button>
        </div>

        <div className="search-line">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Ad, brend, kateqoriya və ya qısa təsvir üzrə axtarış"
          />
        </div>

        <div className="panel-list">
          {filteredProducts.map((product) => (
            <article className="panel-product" key={product.id}>
              <div className="product-top">
                <div className="panel-product-main">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(product.id)}
                    onChange={() => toggleSelected(product.id)}
                  />{" "}
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p className="muted">{product.brand}</p>
                  <p>{product.shortDescription}</p>
                  <strong>{product.price}</strong>
                </div>

                <div className="table-actions">
                  <button type="button" className="secondary-btn" onClick={() => startEdit(product)}>
                    Yenilə
                  </button>
                  <button type="button" className="danger-btn" onClick={() => handleDelete(product.id)}>
                    Sil
                  </button>
                </div>
              </div>

              {product.image ? (
                <div className="panel-list-image">
                  <img src={product.image} alt={product.name} />
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
