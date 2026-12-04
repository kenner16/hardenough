"use client";

import type { ReactNode } from "react";
import { RoleCabinet } from "@/components/RoleCabinet";
import { useI18n } from "@/components/I18nProvider";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const c = t.cabinet.admin;

  return (
    <RoleCabinet
      title={c.title}
      lead={c.lead}
      items={[
        { href: "/admin", label: c.overview, description: c.overviewDesc },
        {
          href: "/admin/groups",
          label: c.groups,
          description: c.groupsDesc,
        },
        { href: "/admin/users", label: c.users, description: c.usersDesc },
      ]}
    >
      {children}
    </RoleCabinet>
  );
}
