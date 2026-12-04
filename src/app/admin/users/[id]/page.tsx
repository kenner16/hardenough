"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { CabinetPage, CabinetSection } from "@/components/RoleCabinet";
import { useI18n } from "@/components/I18nProvider";

type Role = "ADMIN" | "METHODIST" | "TEACHER" | "STUDENT";
const ROLES: Role[] = ["ADMIN", "METHODIST", "TEACHER", "STUDENT"];

type UserDetail = {
  id: string;
  email: string;
  name: string;
  roles: Role[];
  createdAt: string;
  disabledAt: string | null;
  deletedAt: string | null;
  mustChangePassword: boolean;
  hasStudentProfile: boolean;
  attemptCount: number;
  isSelf: boolean;
};

type LinkResult = {
  url: string;
  email?: { sent: boolean; error?: string };
};

export default function AdminUserDetailPage() {
  const { t, locale } = useI18n();
  const u = t.adminUsers;
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const [user, setUser] = useState<UserDetail | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [flash, setFlash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [password, setPassword] = useState("");
  const [forceChange, setForceChange] = useState(true);
  const [generated, setGenerated] = useState<string | null>(null);
  const [sendEmail, setSendEmail] = useState(false);
  const [link, setLink] = useState<LinkResult | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [confirmEmail, setConfirmEmail] = useState("");

  const errorByCode: Record<string, string> = {
    too_many: u.errors.tooMany,
    not_found: u.errors.notFound,
    self_lockout: u.errors.selfLockout,
    last_admin: u.errors.lastAdmin,
    roles_required: u.errors.rolesRequired,
    student_requires_group: u.errors.studentRequiresGroup,
    user_deleted: u.errors.userDeleted,
    password_too_short: u.errors.passwordTooShort,
    confirm_mismatch: u.errors.confirmMismatch,
  };

  const load = useCallback(async () => {
    const res = await fetch(`/api/admin/users/${id}`);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(errorByCode[data.code] ?? u.errors.generic);
      return;
    }
    const data: UserDetail = await res.json();
    setUser(data);
    setRoles(data.roles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/users/${id}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!active) return;
        if (!res.ok) {
          setError(errorByCode[data.code] ?? u.errors.generic);
          return;
        }
        setUser(data as UserDetail);
        setRoles((data as UserDetail).roles);
      })
      .catch(() => active && setError(u.errors.generic));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function call(
    url: string,
    method: string,
    body: unknown,
  ): Promise<Record<string, unknown> | null> {
    setBusy(true);
    setFlash(null);
    setError(null);
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(errorByCode[data.code] ?? u.errors.generic);
        return null;
      }
      return data;
    } catch {
      setError(u.errors.generic);
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function patch(body: Record<string, unknown>, message: string) {
    const data = await call(`/api/admin/users/${id}`, "PATCH", body);
    if (data) {
      setFlash(message);
      await load();
    }
  }

  async function saveRoles() {
    await patch({ roles }, u.rolesSaved);
  }

  async function setPasswordNow() {
    const data = await call(`/api/admin/users/${id}/password`, "POST", {
      mode: "set",
      password: password || undefined,
      forceChange,
    });
    if (!data) return;
    setPassword("");
    setLink(null);
    setGenerated(
      typeof data.generatedPassword === "string" ? data.generatedPassword : null,
    );
    setFlash(u.passwordSetDone);
    await load();
  }

  async function createLink() {
    const data = await call(`/api/admin/users/${id}/password`, "POST", {
      mode: "link",
      sendEmail,
    });
    if (!data) return;
    setGenerated(null);
    setLink({
      url: `${window.location.origin}${String(data.resetPath)}`,
      email: data.email as LinkResult["email"],
    });
    setFlash(u.linkCreated);
  }

  async function remove(mode: "anonymize" | "delete") {
    const data = await call(`/api/admin/users/${id}`, "DELETE", {
      mode,
      confirmEmail,
    });
    if (!data) return;
    if (mode === "delete") {
      router.replace("/admin/users");
      return;
    }
    setConfirmEmail("");
    setFlash(u.anonymizedDone);
    await load();
  }

  async function copy(key: string, value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  }

  function toggleRole(role: Role) {
    setRoles((cur) =>
      cur.includes(role) ? cur.filter((r) => r !== role) : [...cur, role],
    );
  }

  const back = (
    <Link href="/admin/users" className="app-btn app-btn--ghost">
      {u.back}
    </Link>
  );

  if (!user) {
    return (
      <CabinetPage title={u.title} actions={back}>
        {error ? (
          <p className="cabinet-flash">{error}</p>
        ) : (
          <p className="cabinet-empty">{u.loading}</p>
        )}
      </CabinetPage>
    );
  }

  const anonymized = Boolean(user.deletedAt);
  const disabled = Boolean(user.disabledAt);
  const rolesDirty =
    roles.length !== user.roles.length ||
    roles.some((r) => !user.roles.includes(r));
  const confirmed =
    confirmEmail.trim().toLowerCase() === user.email.toLowerCase();

  return (
    <CabinetPage
      title={user.name}
      lead={`${user.email} · ${u.created.replace(
        "{date}",
        new Date(user.createdAt).toLocaleDateString(locale),
      )}${user.isSelf ? ` · ${u.badgeYou}` : ""}${
        anonymized
          ? ` · ${u.badgeAnonymized}`
          : disabled
            ? ` · ${u.badgeDisabled}`
            : ""
      }`}
      actions={back}
    >
      {flash && (
        <p className="cabinet-flash" role="status">
          {flash}
        </p>
      )}
      {error && (
        <p className="cabinet-flash" role="alert">
          {error}
        </p>
      )}

      {!anonymized && (
        <>
          <div className="cabinet-form-grid">
            <CabinetSection title={u.rolesTitle} lead={u.rolesLead}>
              <div className="cabinet-form">
                <div className="cabinet-check-list">
                  {ROLES.map((r) => (
                    <label key={r}>
                      <input
                        type="checkbox"
                        checked={roles.includes(r)}
                        onChange={() => toggleRole(r)}
                      />
                      {t.roles[r]}
                    </label>
                  ))}
                </div>
                {!user.hasStudentProfile && (
                  <p className="cabinet-row__meta">{u.studentRoleHint}</p>
                )}
                <button
                  type="button"
                  className="app-btn app-btn--primary self-start"
                  disabled={busy || !rolesDirty || roles.length === 0}
                  onClick={saveRoles}
                >
                  {u.saveRoles}
                </button>
              </div>
            </CabinetSection>

            <CabinetSection
              title={u.statusTitle}
              lead={disabled ? u.statusDisabledLead : u.statusActiveLead}
            >
              <div className="cabinet-form">
                <button
                  type="button"
                  className={`app-btn self-start ${disabled ? "app-btn--primary" : "app-btn--ghost"}`}
                  disabled={busy || user.isSelf}
                  onClick={() =>
                    patch(
                      { disabled: !disabled },
                      disabled ? u.reactivatedDone : u.disabledDone,
                    )
                  }
                >
                  {disabled ? u.reactivate : u.disable}
                </button>
                <p className="cabinet-row__meta">
                  {user.mustChangePassword ? u.forceChangeOn : u.forceChangeOff}
                </p>
                <button
                  type="button"
                  className="app-btn app-btn--ghost self-start"
                  disabled={busy}
                  onClick={() =>
                    patch(
                      { mustChangePassword: !user.mustChangePassword },
                      u.forceChangeDone,
                    )
                  }
                >
                  {user.mustChangePassword
                    ? u.forceChangeDisable
                    : u.forceChangeEnable}
                </button>
              </div>
            </CabinetSection>
          </div>

          <div className="cabinet-form-grid">
            <CabinetSection title={u.passwordTitle} lead={u.passwordLead}>
              <form
                className="cabinet-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setPasswordNow();
                }}
              >
                <label className="cabinet-label">
                  {u.newPasswordLabel}
                  <input
                    className="app-field"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <span>{u.newPasswordHint}</span>
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={forceChange}
                    onChange={(e) => setForceChange(e.target.checked)}
                  />
                  {u.forceChangeLabel}
                </label>
                <button
                  type="submit"
                  className="app-btn app-btn--primary self-start"
                  disabled={busy}
                >
                  {u.setPassword}
                </button>
                {generated && (
                  <div className="cabinet-label">
                    {u.generatedPassword}
                    <div className="flex gap-2">
                      <input
                        className="app-field flex-1"
                        readOnly
                        value={generated}
                        onFocus={(e) => e.currentTarget.select()}
                      />
                      <button
                        type="button"
                        className="app-btn app-btn--ghost"
                        onClick={() => copy("password", generated)}
                      >
                        {copied === "password" ? u.copied : u.copy}
                      </button>
                    </div>
                    <span>{u.generatedPasswordNote}</span>
                  </div>
                )}
              </form>
            </CabinetSection>

            <CabinetSection title={u.linkTitle} lead={u.linkLead}>
              <div className="cabinet-form">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={sendEmail}
                    onChange={(e) => setSendEmail(e.target.checked)}
                  />
                  {u.sendEmailLabel}
                </label>
                <button
                  type="button"
                  className="app-btn app-btn--primary self-start"
                  disabled={busy}
                  onClick={createLink}
                >
                  {u.createLink}
                </button>
                {link && (
                  <div className="cabinet-label">
                    <div className="flex gap-2">
                      <input
                        className="app-field flex-1"
                        readOnly
                        value={link.url}
                        onFocus={(e) => e.currentTarget.select()}
                      />
                      <button
                        type="button"
                        className="app-btn app-btn--ghost"
                        onClick={() => copy("link", link.url)}
                      >
                        {copied === "link" ? u.copied : u.copy}
                      </button>
                    </div>
                    <span>{u.linkNote}</span>
                    {link.email && (
                      <span>
                        {link.email.sent ? u.emailSent : u.emailFailed}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </CabinetSection>
          </div>
        </>
      )}

      {!user.isSelf && (
        <CabinetSection title={u.dangerTitle} lead={u.dangerLead}>
          <div className="cabinet-form">
            {user.attemptCount > 0 && (
              <p className="cabinet-row__meta">
                {u.attemptsNote.replace("{n}", String(user.attemptCount))}
              </p>
            )}
            <label className="cabinet-label">
              {u.confirmEmailLabel}
              <input
                className="app-field"
                type="email"
                autoComplete="off"
                placeholder={user.email}
                value={confirmEmail}
                onChange={(e) => setConfirmEmail(e.target.value)}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              {!anonymized && (
                <button
                  type="button"
                  className="app-btn app-btn--ghost"
                  disabled={busy || !confirmed}
                  title={u.anonymizeDesc}
                  onClick={() => remove("anonymize")}
                >
                  {u.anonymize}
                </button>
              )}
              <button
                type="button"
                className="app-btn app-btn--ghost"
                style={{ color: "var(--danger)" }}
                disabled={busy || !confirmed}
                title={u.deleteDesc}
                onClick={() => remove("delete")}
              >
                {u.deletePermanently}
              </button>
            </div>
            <p className="cabinet-row__meta">{u.anonymizeDesc}</p>
            <p className="cabinet-row__meta">{u.deleteDesc}</p>
          </div>
        </CabinetSection>
      )}
    </CabinetPage>
  );
}
