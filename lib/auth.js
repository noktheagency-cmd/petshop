import crypto from "crypto";
import { isSupabaseConfigured, supabase } from "./supabase";

const USER_COOKIE = "site_session";
const PANEL_COOKIE = "panel_session";

function getPasswordSecret(scope) {
  return (
    process.env.AUTH_PASSWORD_SECRET ||
    process.env.ADMIN_PASSWORD_SECRET ||
    process.env.USER_PASSWORD_SECRET ||
    "shared-password-secret"
  );
}

function getSessionSecret(scope) {
  if (scope === "panel") {
    return process.env.ADMIN_SESSION_SECRET || process.env.AUTH_SESSION_SECRET || "panel-session";
  }

  return process.env.USER_SESSION_SECRET || process.env.AUTH_SESSION_SECRET || "user-session";
}

function getCookieName(scope) {
  return scope === "panel" ? PANEL_COOKIE : USER_COOKIE;
}

export function hashPassword(password, scope = "site") {
  return crypto
    .createHmac("sha256", getPasswordSecret(scope))
    .update(password)
    .digest("hex");
}

export function createSession(username, scope = "site") {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * 7;
  const payload = `${username}.${scope}.${expiresAt}`;
  const signature = crypto
    .createHmac("sha256", getSessionSecret(scope))
    .update(payload)
    .digest("hex");

  return `${payload}.${signature}`;
}

export function verifySession(token, scope = "site") {
  if (!token) {
    return null;
  }

  const parts = token.split(".");

  if (parts.length < 4) {
    return null;
  }

  const [username, tokenScope, expiresAt, signature] = parts;

  if (tokenScope !== scope || Number(expiresAt) < Date.now()) {
    return null;
  }

  const payload = `${username}.${tokenScope}.${expiresAt}`;
  const expected = crypto
    .createHmac("sha256", getSessionSecret(scope))
    .update(payload)
    .digest("hex");

  return expected === signature ? { username, scope } : null;
}

export function buildCookie(session, scope = "site", remove = false) {
  return {
    name: getCookieName(scope),
    value: remove ? "" : session,
    options: {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/",
      maxAge: remove ? 0 : 60 * 60 * 24 * 7
    }
  };
}

export async function findUserByUsername(username) {
  if (!isSupabaseConfigured || !supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("site_users")
    .select("*")
    .eq("username", username)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function createUser(username, passwordHash) {
  if (!isSupabaseConfigured || !supabase) {
    return { username };
  }

  const { data, error } = await supabase
    .from("site_users")
    .insert({ username, password_hash: passwordHash })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}
