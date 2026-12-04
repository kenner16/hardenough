"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { useI18n } from "@/components/I18nProvider";

const FIELD = "border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5";

function ResetForm() {
  const { t } = useI18n();
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const welcome = params.get("welcome") === "1";
  const r = t.resetPassword;
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const errorByCode: Record<string, string> = {
    invalid_token: r.errors.invalidToken,
    password_too_short: r.errors.passwordTooShort,
    too_many: r.errors.tooMany,
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (newPassword !== confirmPassword) {
      setError(r.errors.mismatch);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(errorByCode[data.code] ?? r.errors.generic);
        return;
      }
      setDone(true);
    } catch {
      setError(r.errors.generic);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <h1
        className="text-3xl tracking-tight sm:text-4xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {welcome ? r.welcomeTitle : r.title}
      </h1>
      {!token ? (
        <p className="mt-3 text-[var(--danger)]" role="alert">
          {r.missingToken}
        </p>
      ) : done ? (
        <div className="mt-6 flex flex-col gap-4">
          <p className="text-[var(--accent)]" role="status">
            {r.success}
          </p>
          <Link
            href="/login"
            className="self-start bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white"
          >
            {r.goToLogin}
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-3 text-[var(--muted)]">
            {welcome ? r.welcomeLead : r.lead}
          </p>
          <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-[var(--muted)]">
                {r.newPassword}
              </span>
              <input
                type="password"
                autoComplete="new-password"
                className={FIELD}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={8}
              />
              <span className="text-xs text-[var(--muted)]">
                {r.passwordHint}
              </span>
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-[var(--muted)]">
                {r.confirmPassword}
              </span>
              <input
                type="password"
                autoComplete="new-password"
                className={FIELD}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
              />
            </label>
            {error && (
              <p className="text-sm text-[var(--danger)]" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="self-start bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {busy ? r.saving : r.submit}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  const { t } = useI18n();
  return (
    <Suspense fallback={<p className="text-[var(--muted)]">{t.auth.loading}</p>}>
      <ResetForm />
    </Suspense>
  );
}
