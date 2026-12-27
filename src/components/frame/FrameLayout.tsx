"use client";

import type { ReactNode } from "react";
import type { SidebarMenuData } from "../../view/sidebar-menu.ts";
import SidebarMenu from "../sidebar/SidebarMenu";
import TocDrawer from "../toc/TocDrawer";

interface FrameLayoutProps {
  sidebarMenu: SidebarMenuData | null;
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

// The row's columns: sidebar, article measure, balancing third, so the
// article stands centred.
export default function FrameLayout({ sidebarMenu, header, footer, children }: FrameLayoutProps) {
  return (
    <>
      <div className="flex min-h-dvh flex-col gap-6 px-4">
        {header}
        <div className="grid flex-1 gap-8 max-md:grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_minmax(0,65ch)_minmax(0,1fr)]">
          <aside className="sticky top-6 w-fit max-w-[33ch] self-start justify-self-end max-md:hidden">
            {sidebarMenu && <SidebarMenu data={sidebarMenu} />}
          </aside>
          <main id="main-content" tabIndex={-1} className="col-start-2 min-w-0 max-md:col-start-1">
            {children}
          </main>
        </div>
        {footer}
      </div>
      <TocDrawer data={sidebarMenu} />
    </>
  );
}
