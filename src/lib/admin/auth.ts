import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * One admin, one password (ADMIN_PASSWORD). After logging in the browser keeps a signed cookie
 * for 7 days. Changing the password logs everyone out.
 */
const COOKIE = "admin_session";
const DAYS = 7;

const secret = () => {
  const s = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD;
  return s ? createHash("sha256").update(`admin:${s}`).digest() : null;
};

const sign = (payload: string, key: Buffer) => createHmac("sha256", key).update(payload).digest("base64url");

export const adminEnabled = () => Boolean(process.env.ADMIN_PASSWORD);

export function passwordMatches(input: string) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real) return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(real).digest();
  return timingSafeEqual(a, b);
}

export async function startSession() {
  const key = secret();
  if (!key) throw new Error("ADMIN_PASSWORD is not set");
  const exp = String(Date.now() + DAYS * 864e5);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp, key)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: DAYS * 86400,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  const key = secret();
  const value = (await cookies()).get(COOKIE)?.value;
  if (!key || !value) return false;
  const [exp, sig] = value.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = Buffer.from(sign(exp, key));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** For pages and actions: stop here unless logged in. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
