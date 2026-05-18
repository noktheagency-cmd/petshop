"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const emptyUser = { username: "", authenticated: false };

export default function Navbar() {
  const [user, setUser] = useState(emptyUser);

  useEffect(() => {
    let active = true;

    async function loadSession() {
      try {
        const response = await fetch("/api/site-auth/me", { cache: "no-store" });
        const payload = await response.json();

        if (active) {
          setUser(payload?.authenticated ? payload : emptyUser);
        }
      } catch {
        if (active) {
          setUser(emptyUser);
        }
      }
    }

    loadSession();
    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    await fetch("/api/site-auth/logout", { method: "POST" });
    setUser(emptyUser);
    window.location.reload();
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/" className="brand">
          <span className="brand-mark">PF</span>
          <span>
            <strong>Pet Food Shop</strong>
            <small>Ev heyvanları üçün yemlər</small>
          </span>
        </Link>

        <nav className="nav-links">
          <a href="#kateqoriyalar">Kateqoriyalar</a>
          <a href="#mehsullar">Məhsullar</a>
          <a href="#favoritlər">Favoritlər</a>
        </nav>

        <div className="nav-actions">
          {user.authenticated ? (
            <>
              <span className="hello-badge">Salam, {user.username}</span>
              <button type="button" className="logout-link" onClick={handleLogout}>
                Çıxış
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="ghost-link">
                Giriş
              </Link>
              <Link href="/register" className="primary-link">
                Qeydiyyat
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
