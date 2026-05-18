"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Navbar from "../../components/Navbar";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/site-auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.error || "Qeydiyyat alinmadi.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Qeydiyyat zamani problem yarandi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="auth-shell">
        <section className="auth-card">
          <span className="eyebrow">Qeydiyyat</span>
          <h1>Yeni hesab yarat</h1>
          <p>Sadə username ve sifre ile qeydiyyatdan kec ve favoritlerini saxla.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Username
              <input
                value={form.username}
                onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
              />
            </label>

            <label>
              Sifre
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              />
            </label>

            {error ? <p className="muted">{error}</p> : null}

            <div className="form-actions">
              <button type="submit" className="primary-btn" disabled={loading}>
                {loading ? "Yuklenir..." : "Qeydiyyat et"}
              </button>
              <Link href="/login" className="ghost-link">
                Giris
              </Link>
            </div>
          </form>
        </section>
      </main>
    </>
  );
}
