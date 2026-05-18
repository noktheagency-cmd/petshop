"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Navbar from "./Navbar";
import PetHeroVisual from "./PetHeroVisual";
import ProductAdvisorChat from "./ProductAdvisorChat";
import { FAVORITES_KEY, categoryCards, starterProducts } from "../lib/petData";
import { parsePrice } from "../lib/format";
import { fetchProducts } from "../lib/productsApi";

function matchesSearch(product, query) {
  const haystack = [
    product.name,
    product.brand,
    product.category,
    product.shortDescription,
    product.longDescription
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query.toLowerCase());
}

function normalizeCategoryTitle(title) {
  if (title === "İt yemləri") return "İt yemi";
  if (title === "Pişik yemləri") return "Pişik yemi";
  if (title === "Quş yemləri") return "Quş yemi";
  if (title === "Balıq yemləri") return "Balıq yemi";
  return title;
}

export default function MarketHome() {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Hamısı");
  const [priceFilter, setPriceFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const revealSeed = products.length;

  useEffect(() => {
    let active = true;

    async function loadItems() {
      try {
        const loaded = await fetchProducts();
        if (active) {
          setProducts(loaded);
        }
      } catch {
        if (active) {
          setProducts(starterProducts);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadItems();

    try {
      const savedFavorites = window.localStorage.getItem(FAVORITES_KEY);
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch {
      setFavorites([]);
    }

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) {
      return undefined;
    }

    nodes.forEach((node) => {
      if (!node.classList.contains("is-visible")) {
        node.classList.add("reveal-pending");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    nodes.forEach((node) => observer.observe(node));

    const fallback = window.setTimeout(() => {
      nodes.forEach((node) => {
        node.classList.remove("reveal-pending");
        node.classList.add("is-visible");
      });
      observer.disconnect();
    }, 1400);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [revealSeed]);

  const categories = useMemo(
    () => ["Hamısı", ...new Set(products.map((item) => item.category).filter(Boolean))],
    [products]
  );

  const categorySummaries = useMemo(() => {
    const sourceProducts = products.length ? products : starterProducts;

    return categoryCards.map((card) => {
      const normalizedTitle = normalizeCategoryTitle(card.title);
      const source = sourceProducts.filter((item) => item.category === normalizedTitle);
      const brands = [...new Set(source.map((item) => item.brand).filter(Boolean))].slice(0, 3);
      const prices = source.map((item) => parsePrice(item.price)).filter(Boolean);

      return {
        ...card,
        count: source.length,
        brands,
        minPrice: prices.length ? Math.min(...prices).toFixed(2) : null
      };
    });
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (search && !matchesSearch(product, search)) {
        return false;
      }

      if (categoryFilter !== "Hamısı" && product.category !== categoryFilter) {
        return false;
      }

      const price = parsePrice(product.price);

      if (priceFilter === "under10" && price >= 10) {
        return false;
      }

      if (priceFilter === "10to20" && (price < 10 || price > 20)) {
        return false;
      }

      if (priceFilter === "20plus" && price <= 20) {
        return false;
      }

      return true;
    });
  }, [products, search, categoryFilter, priceFilter]);

  const favoriteProducts = useMemo(
    () => filteredProducts.filter((item) => favorites.includes(item.id)),
    [favorites, filteredProducts]
  );

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  return (
    <main className="page-shell">
      <Navbar />

      <section className="hero-section reveal-block is-visible" data-reveal>
        <div className="hero-copy">
          <h1>Sizin sağlam tüklü dostlarınız üçün düzgün yem seçimi.</h1>
          <p>
            İt, pişik, quş və balıq yemləri bir yerdədir. Premium, gündəlik və büdcəyə uyğun
            seçimləri axtarın, filterləyin və ətraflı məlumatla müqayisə edin.
          </p>
          <div className="hero-actions">
            <a href="#mehsullar" className="primary-link">
              Məhsullara bax
            </a>
            <a href="#kateqoriyalar" className="ghost-link">
              Kateqoriyalara keç
            </a>
          </div>
        </div>

        <PetHeroVisual />
      </section>

      <section className="category-section reveal-block" id="kateqoriyalar" data-reveal>
        <div className="section-heading section-heading-wide">
          <span className="eyebrow">Kateqoriyalar</span>
          <h2>Hansı növ yemləri tapa bilərsiniz?</h2>
          <p>
            Hər kateqoriya üzrə seçilmiş yemlər, fərqli brendlər və qiymət aralıqları ilə daha
            rahat seçim etməyiniz üçün bir yerdə toplanıb.
          </p>
        </div>

        <div className="category-grid">
          {categorySummaries.map((item, index) => (
            <article
              key={item.id}
              className="category-card category-card-rich reveal-block"
              data-reveal
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="category-card-top">
                <span className="category-icon">
                  {item.id.startsWith("it")
                    ? "İt"
                    : item.id.startsWith("pisik")
                      ? "Pişik"
                      : item.id.startsWith("qus")
                        ? "Quş"
                        : "Balıq"}
                </span>
                <span className="category-pill">{item.count} məhsul</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="category-meta">
                <span>{item.minPrice ? `${item.minPrice} AZN-dən başlayır` : "Qiymət əlavə olunur"}</span>
                <strong>{item.brands.length ? item.brands.join(" • ") : "Müxtəlif brendlər"}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="products-section reveal-block" id="mehsullar" data-reveal>
        <div className="section-heading">
          <span className="eyebrow">Məhsullar</span>
          <h2>Filterlə, axtar və seçim et</h2>
        </div>

        <div className="filters-bar">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Məhsul, brend və ya təsvir üzrə axtarış"
          />

          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select value={priceFilter} onChange={(event) => setPriceFilter(event.target.value)}>
            <option value="all">Bütün qiymətlər</option>
            <option value="under10">10 AZN-dən aşağı</option>
            <option value="10to20">10-20 AZN</option>
            <option value="20plus">20 AZN-dən yuxarı</option>
          </select>
        </div>

        {loading ? <div className="empty-state">Məhsullar yüklənir...</div> : null}

        {!loading && filteredProducts.length === 0 ? (
          <div className="empty-state">Bu filterlərə uyğun məhsul tapılmadı.</div>
        ) : null}

        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <article
              key={product.id}
              className="product-card reveal-block product-card-animated"
              data-reveal
              style={{ transitionDelay: `${index * 55}ms` }}
            >
              {product.image ? (
                <div className="product-image-wrap">
                  <img className="product-image" src={product.image} alt={product.name} />
                </div>
              ) : null}

              <div className="product-copy">
                <div className="product-top">
                  <div>
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p className="product-brand">{product.brand}</p>
                  </div>

                  <button
                    type="button"
                    className={`favorite-icon-btn ${favorites.includes(product.id) ? "is-active" : ""}`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={favorites.includes(product.id) ? "Favoritdən çıxar" : "Favoritə əlavə et"}
                    title={favorites.includes(product.id) ? "Favoritdən çıxar" : "Favoritə əlavə et"}
                  >
                    <span aria-hidden="true">{favorites.includes(product.id) ? "♥" : "♡"}</span>
                  </button>
                </div>

                <p className="product-description">{product.shortDescription}</p>

                <div className="product-footer">
                  <strong>{product.price}</strong>
                  <Link href={`/products/${product.id}`} className="ghost-link">
                    Ətraflı bax
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="favorites-section reveal-block" id="favoritlər" data-reveal>
        <div className="section-heading">
          <span className="eyebrow">Favoritlər</span>
          <h2>Seçdiyiniz məhsullar</h2>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="empty-state">Hələ favorit seçilməyib.</div>
        ) : (
          <div className="product-grid compact-grid">
            {favoriteProducts.map((product, index) => (
              <article
                key={product.id}
                className="product-card compact-card reveal-block"
                data-reveal
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.price}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <ProductAdvisorChat />
    </main>
  );
}
