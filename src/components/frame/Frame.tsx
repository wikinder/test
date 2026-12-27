"use client";

import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { SidebarMenuData } from "../../view/sidebar-menu.ts";
import { NARROW_SCREEN_QUERY, useMediaQuery } from "../hooks/useMediaQuery";
import { FrameContextProvider, type FrameActionsValue, type FrameStateValue } from "./FrameContext";
import FrameLayout from "./FrameLayout";

interface FrameProps {
  sidebarMenu: SidebarMenuData | null;
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

// Owns the contents drawer state and publishes it to the shell controls
// that survive route transitions.
export default function Frame({ sidebarMenu, header, footer, children }: FrameProps) {
  const [drawerOpen, setDrawerOpenState] = useState(false);
  const narrowScreen = useMediaQuery(NARROW_SCREEN_QUERY);
  const pathname = usePathname();

  // A navigation closes the drawer, as a full load would; the first standing
  // is remembered so it tells nothing.
  const stoodPathname = useRef(pathname);
  useEffect(() => {
    if (stoodPathname.current === pathname) {
      return;
    }
    stoodPathname.current = pathname;
    setDrawerOpenState(false);
  }, [pathname]);

  const tocToggleShown = sidebarMenu !== null && narrowScreen;

  const setDrawerOpen = useCallback((open: boolean) => {
    setDrawerOpenState(open);
  }, []);

  const stateValue = useMemo<FrameStateValue>(
    () => ({ drawerOpen, tocToggleShown }),
    [drawerOpen, tocToggleShown],
  );

  const actionsValue = useMemo<FrameActionsValue>(() => ({ setDrawerOpen }), [setDrawerOpen]);

  return (
    <FrameContextProvider state={stateValue} actions={actionsValue}>
      <FrameLayout sidebarMenu={sidebarMenu} header={header} footer={footer}>
        {children}
      </FrameLayout>
    </FrameContextProvider>
  );
}
