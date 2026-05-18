"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PanelRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/panel/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const payload = await response.json();

    if (!response.ok) {
      setError(payload.error || "Panel qeydiyyati alinmadi.");
      return;
    }

    router.push("/panel");
    router.refresh();
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <span className="eyebrow">Panel qeydiyyati</span>
        <h1>Admin hesabini yarat</h1>
        <p>Bu giris ana navbar-da gorunmur, sadece panel hissesi ucundur.</p>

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
              Hesab yarat
            </button>
            <a href="/panel/login" className="ghost-link">
              Giris
            </a>
          </div>
        </form>
      </section>
    </main>
  );
}
