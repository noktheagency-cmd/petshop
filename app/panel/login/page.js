"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PanelLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/panel/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const payload = await response.json();

    if (!response.ok) {
      setError(payload.error || "Panel girisi alinmadi.");
      return;
    }

    router.push("/panel");
    router.refresh();
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <span className="eyebrow">Panel girisi</span>
        <h1>Admin paneline daxil ol</h1>
        <p>Bu hissə ayridir ve sadece panel URL-si ile acilir.</p>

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
            <button type="submit" className="primary-btn">
              Daxil ol
            </button>
            <a href="/panel/register" className="ghost-link">
              Panel qeydiyyati
            </a>
          </div>
        </form>
      </section>
    </main>
  );
}
