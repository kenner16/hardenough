"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CabinetSection } from "@/components/RoleCabinet";
import { useI18n } from "@/components/I18nProvider";

type Role = "ADMIN" | "METHODIST" | "TEACHER" | "STUDENT";
const ROLES: Role[] = ["ADMIN", "METHODIST", "TEACHER", "STUDENT"];

type GroupOption = { id: string; name: string };

type Created = {
  userId: string;
  email: string;
  password: string;
  link: string;
  emailStatus: { sent: boolean; error?: string } | null;
};

/** Admin creates any role; teacher mode only offers students in the teacher's groups. */
export function CreateUserForm({
  mode,
  onCreated,
}: {
  mode: "admin" | "teacher";
  onCreated?: () => void;
}) {
  const { t } = useI18n();
  const c = t.createUser;
  const isAdmin = mode === "admin";
  const [groups, setGroups] = useState<GroupOption[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roles, setRoles] = useState<Role[]>(["STUDENT"]);
  const [groupId, setGroupId] = useState("");
  const [sendEmail, setSendEmail] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<Created | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/groups")
      .then((r) => (r.ok ? r.json() : []))
      .then((g: GroupOption[]) => {
        setGroups(g);
        setGroupId((cur) => cur || g[0]?.id || "");
      })
      .catch(() => setGroups([]));
  }, []);

  const needsGroup = roles.includes("STUDENT");

  const errorByCode: Record<string, string> = {
    too_many: c.errors.tooMany,
    invalid_name: c.errors.invalidName,
    invalid_email: c.errors.invalidEmail,
    roles_required: c.errors.rolesRequired,
    group_required: c.errors.groupRequired,
    group_not_found: c.errors.groupNotFound,
    emailStatustaken: c.errors.emailTaken,
    forbidden: c.errors.forbidden,
  };

  function toggleRole(role: Role) {
    setRoles((cur) =>
      cur.includes(role) ? cur.filter((r) => r !== role) : [...cur, role],
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCreated(null);
    setBusy(true);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          ...(isAdmin ? { roles } : {}),
          groupId: needsGroup ? groupId : undefined,
          sendEmail,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(errorByCode[data.code] ?? c.errors.generic);
        return;
      }
      setCreated({
        userId: data.user.id,
        email: data.user.email,
        password: data.generatedPassword,
        link: `${window.location.origin}${data.signInPath}`,
        emailStatus: data.email ?? null,
      });
      setName("");
      setEmail("");
      onCreated?.();
    } catch {
      setError(c.errors.generic);
    } finally {
      setBusy(false);
    }
  }

  async function copy(key: string, value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <CabinetSection
      title={isAdmin ? c.title : c.teacherTitle}
      lead={isAdmin ? c.adminLead : c.teacherLead}
    >
      <form onSubmit={onSubmit} className="cabinet-form cabinet-form--wide">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="cabinet-label">
            {c.name}
            <input
              className="app-field"
              value={name}
              maxLength={100}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label className="cabinet-label">
            {c.email}
            <input
              className="app-field"
              type="email"
              autoComplete="off"
              value={email}
              maxLength={254}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
        </div>
        {isAdmin && (
          <fieldset className="cabinet-label">
            {c.rolesLabel}
            <div className="flex flex-wrap gap-4">
              {ROLES.map((r) => (
                <label key={r} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={roles.includes(r)}
                    onChange={() => toggleRole(r)}
                  />
                  {t.roles[r]}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {needsGroup && (
          <label className="cabinet-label">
            {c.groupLabel}
            <select
              className="app-field"
              value={groupId}
              onChange={(e) => setGroupId(e.target.value)}
              required
            >
              {groups.length === 0 && <option value="">{c.noGroups}</option>}
              {groups.length > 0 && !groupId && (
                <option value="">{c.groupPlaceholder}</option>
              )}
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={sendEmail}
            onChange={(e) => setSendEmail(e.target.checked)}
          />
          {c.sendEmailLabel}
        </label>
        {error && (
          <p className="cabinet-flash" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="app-btn app-btn--primary self-start"
          disabled={busy || (needsGroup && !groupId) || roles.length === 0}
        >
          {busy ? c.creating : c.submit}
        </button>
      </form>

      {created && (
        <div className="cabinet-form cabinet-form--wide mt-4" role="status">
          <p className="cabinet-flash">
            {c.created.replace("{email}", created.email)}
          </p>
          <strong>{c.credentialsTitle}</strong>
          <div className="cabinet-label">
            {c.generatedPassword}
            <div className="flex gap-2">
              <input
                className="app-field flex-1"
                readOnly
                value={created.password}
                onFocus={(e) => e.currentTarget.select()}
              />
              <button
                type="button"
                className="app-btn app-btn--ghost"
                onClick={() => copy("password", created.password)}
              >
                {copied === "password" ? c.copied : c.copy}
              </button>
            </div>
          </div>
          <div className="cabinet-label">
            {c.signInLink}
            <div className="flex gap-2">
              <input
                className="app-field flex-1"
                readOnly
                value={created.link}
                onFocus={(e) => e.currentTarget.select()}
              />
              <button
                type="button"
                className="app-btn app-btn--ghost"
                onClick={() => copy("link", created.link)}
              >
                {copied === "link" ? c.copied : c.copy}
              </button>
            </div>
            <span>{c.linkNote}</span>
            {created.emailStatus && (
              <span>
                {created.emailStatus.sent ? c.emailSent : c.emailFailed}
              </span>
            )}
          </div>
          <p className="text-sm text-[var(--muted)]">{c.credentialsNote}</p>
          <div className="flex gap-2">
            {isAdmin && (
              <Link
                href={`/admin/users/${created.userId}`}
                className="app-btn app-btn--ghost"
              >
                {c.openUser}
              </Link>
            )}
            <button
              type="button"
              className="app-btn app-btn--ghost"
              onClick={() => setCreated(null)}
            >
              {c.dismiss}
            </button>
          </div>
        </div>
      )}
    </CabinetSection>
  );
}
