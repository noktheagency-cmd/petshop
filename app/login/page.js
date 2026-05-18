"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Navbar from "../../components/Navbar";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/site-auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.error || "Giriş alınmadı.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Giriş zamanı problem yarandı.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="auth-shell">
        <section className="auth-card">
          <span className="eyebrow">İstifadəçi girişi</span>
          <h1>Hesabına daxil ol</h1>
          <p>Favoritlərini qorumaq və rahat gəzmək üçün username ilə daxil ol.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Username
              <input
                value={form.username}
                onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
              />
            </label>

            <label>
              Şifrə
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              />
            </label>

            {error ? <p className="muted">{error}</p> : null}

            <div className="form-actions">
              <button type="submit" className="primary-btn" disabled={loading}>
                {loading ? "Yüklənir..." : "Daxil ol"}
              </button>
              <Link href="/register" className="ghost-link">
                Qeydiyyat
              </Link>
            </div>
          </form>
        </section>
      </main>
    </>
  );
}
