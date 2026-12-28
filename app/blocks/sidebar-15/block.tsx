"use client";

import { AppShell, AppShellContent, AppShellHeader, Breadcrumb, BreadcrumbItem } from "@graftwork/ui";
import { SidebarLeft } from "./sidebar-left";
import { SidebarRight } from "./sidebar-right";

/*
 * sidebar-15: a left and a right sidebar.
 * Rebuilt from shadcn/ui's sidebar-15 block with @graftwork/ui. Copyright (c) 2023 shadcn. MIT licence.
 * Sample only: the pages, people and content are placeholders to replace.
 */

export default function Block() {
  return (
    <AppShell sidebar={<SidebarLeft />} sidebarEnd={<SidebarRight />}>
      <AppShellHeader className="border-b-0 h-14 px-3">
        <Breadcrumb>
          <BreadcrumbItem>Project management and task tracking</BreadcrumbItem>
        </Breadcrumb>
      </AppShellHeader>
      <AppShellContent className="max-md:py-10">
        <h1 className="mx-auto w-full max-w-3xl text-2xl leading-heading font-semibold">
          Project management and task tracking
        </h1>
        <div aria-hidden className="mx-auto h-24 w-full max-w-3xl rounded-xl bg-surface-subtle" />
        <div aria-hidden className="mx-auto min-h-96 w-full max-w-3xl flex-1 rounded-xl bg-surface-subtle" />
      </AppShellContent>
    </AppShell>
  );
}
