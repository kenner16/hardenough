"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/components/I18nProvider";

const FIELD =
  "border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5";

export default function AccountPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [forced, setForced] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        setEmail(d.user?.email ?? "");
        setForced(Boolean(d.user?.mustChangePassword));
      })
      .catch(() => setEmail(""));
  }, []);

  const errors = t.account.errors;
  const errorByCode: Record<string, string> = {
    current_required: errors.currentRequired,
    current_invalid: errors.currentInvalid,
    password_too_short: errors.passwordTooShort,
    same_as_current: errors.sameAsCurrent,
    too_many: errors.tooMany,
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setDone(false);
    setError(null);
    if (newPassword !== confirmPassword) {
      setError(errors.mismatch);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(errorByCode[data.code] ?? errors.generic);
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setDone(true);
      if (forced && typeof data.redirect === "string") {
        router.replace(data.redirect);
        router.refresh();
      }
    } catch {
      setError(errors.generic);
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
        {t.account.title}
      </h1>
      {email && (
        <p className="mt-3 text-[var(--muted)]">
          {t.account.lead.replace("{email}", email)}
        </p>
      )}
      {forced && (
        <p
          className="mt-4 border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm"
          role="status"
        >
          {t.account.forcedNotice}
        </p>
      )}
      <h2 className="mt-8 text-lg font-semibold">
        {t.account.changePasswordTitle}
      </h2>
      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-[var(--muted)]">
            {t.account.currentPassword}
          </span>
          <input
            type="password"
            autoComplete="current-password"
            className={FIELD}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-[var(--muted)]">
            {t.account.newPassword}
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
            {t.account.passwordHint}
          </span>
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-[var(--muted)]">
            {t.account.confirmPassword}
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
        {done && (
          <p className="text-sm text-[var(--accent)]" role="status">
            {t.account.success}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? t.account.saving : t.account.submit}
        </button>
      </form>
    </div>
  );
}
