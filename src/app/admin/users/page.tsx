"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CabinetPage, CabinetSection } from "@/components/RoleCabinet";
import { CreateUserForm } from "@/components/CreateUserForm";
import { useI18n } from "@/components/I18nProvider";

type Role = "ADMIN" | "METHODIST" | "TEACHER" | "STUDENT";
const ROLES: Role[] = ["ADMIN", "METHODIST", "TEACHER", "STUDENT"];

type UserRow = {
  id: string;
  email: string;
  name: string;
  roles: Role[];
  disabledAt: string | null;
  deletedAt: string | null;
  mustChangePassword: boolean;
};

type Listing = {
  users: UserRow[];
  total: number;
  page: number;
  pageSize: number;
};

export default function AdminUsersPage() {
  const { t } = useI18n();
  const u = t.adminUsers;
  const [q, setQ] = useState("");
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [data, setData] = useState<Listing | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(q.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [q]);

  useEffect(() => {
    const ctrl = new AbortController();
    const params = new URLSearchParams({ page: String(page) });
    if (query) params.set("q", query);
    if (role) params.set("role", role);
    if (status) params.set("status", status);
    fetch(`/api/admin/users?${params}`, { signal: ctrl.signal })
      .then(async (r) => {
        if (!r.ok) throw new Error();
        setData(await r.json());
        setError(null);
      })
      .catch((err) => {
        if (err?.name !== "AbortError") setError(u.errors.generic);
      });
    return () => ctrl.abort();
  }, [query, role, status, page, reloadKey, u.errors.generic]);

  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <CabinetPage title={u.title} lead={u.lead}>
      <CreateUserForm mode="admin" onCreated={() => setReloadKey((k) => k + 1)} />

      <CabinetSection>
        <div className="cabinet-form cabinet-form--wide">
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="cabinet-label">
              {u.searchLabel}
              <input
                className="app-field"
                type="search"
                placeholder={u.searchPlaceholder}
                value={q}
                maxLength={100}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
            <label className="cabinet-label">
              {u.roleFilter}
              <select
                className="app-field"
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">{u.allRoles}</option>
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {t.roles[r]}
                  </option>
                ))}
              </select>
            </label>
            <label className="cabinet-label">
              {u.statusFilter}
              <select
                className="app-field"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">{u.statusAll}</option>
                <option value="active">{u.statusActive}</option>
                <option value="disabled">{u.statusDisabled}</option>
                <option value="anonymized">{u.statusAnonymized}</option>
              </select>
            </label>
          </div>
        </div>
      </CabinetSection>

      <CabinetSection
        lead={data ? u.total.replace("{n}", String(data.total)) : undefined}
      >
        {error && <p className="cabinet-flash">{error}</p>}
        {!data && !error && <p className="cabinet-empty">{u.loading}</p>}
        {data && data.users.length === 0 && (
          <p className="cabinet-empty">{u.empty}</p>
        )}
        {data && data.users.length > 0 && (
          <ul className="cabinet-list">
            {data.users.map((user) => (
              <li key={user.id} className="cabinet-row">
                <div>
                  <strong>{user.name}</strong>
                  <p className="cabinet-row__meta">{user.email}</p>
                  <p className="cabinet-row__meta">
                    {user.roles.length
                      ? user.roles.map((r) => t.roles[r]).join(" · ")
                      : u.noRoles}
                    {user.deletedAt
                      ? ` · ${u.badgeAnonymized}`
                      : user.disabledAt
                        ? ` · ${u.badgeDisabled}`
                        : ""}
                    {user.mustChangePassword && ` · ${u.badgeMustChange}`}
                  </p>
                </div>
                <Link
                  href={`/admin/users/${user.id}`}
                  className="app-btn app-btn--ghost"
                >
                  {u.manage}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {data && pages > 1 && (
          <div className="mt-3 flex items-center gap-3 text-sm">
            <button
              type="button"
              className="app-btn app-btn--ghost"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              {u.prev}
            </button>
            <span className="text-[var(--muted)]">
              {u.pageOf
                .replace("{page}", String(page))
                .replace("{pages}", String(pages))}
            </span>
            <button
              type="button"
              className="app-btn app-btn--ghost"
              disabled={page >= pages}
              onClick={() => setPage(page + 1)}
            >
              {u.next}
            </button>
          </div>
        )}
      </CabinetSection>
    </CabinetPage>
  );
}
