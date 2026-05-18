/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchProductById, fetchProducts } from "../../../lib/productsApi";

export default async function ProductDetailPage({ params }) {
  const product = await fetchProductById(params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = (await fetchProducts())
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <main className="detail-shell">
      <section className="detail-card">
        <div className="detail-head">
          <div>
            <span className="product-category">{product.category}</span>
            <h1>{product.name}</h1>
            <div className="detail-meta">
              <span className="status-chip">{product.brand}</span>
              <span className="status-chip">{product.price}</span>
            </div>
          </div>

          <Link href="/" className="ghost-link">
            Geri qayıt
          </Link>
        </div>

        {product.image ? (
          <div className="detail-image-wrap">
            <img className="detail-image" src={product.image} alt={product.name} />
          </div>
        ) : null}

        <div className="detail-body">
          <p>{product.longDescription || product.shortDescription}</p>
        </div>
      </section>

      <section className="favorites-section">
        <div className="section-heading">
          <span className="eyebrow">Oxşar məhsullar</span>
          <h2>Bu kateqoriyada digər seçimlər</h2>
        </div>

        <div className="product-grid">
          {relatedProducts.map((item) => (
            <article className="product-card" key={item.id}>
              {item.image ? (
                <div className="product-image-wrap">
                  <img className="product-image" src={item.image} alt={item.name} />
                </div>
              ) : null}
              <div className="product-copy">
                <span className="product-category">{item.category}</span>
                <h3>{item.name}</h3>
                <p className="product-brand">{item.brand}</p>
                <p className="product-description">{item.shortDescription}</p>
                <div className="product-footer">
                  <strong>{item.price}</strong>
                  <Link href={`/products/${item.id}`} className="ghost-link">
                    Ətraflı bax
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
