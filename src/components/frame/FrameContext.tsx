"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

// The contents drawer state, shared by the toggle and the drawer.
export interface FrameStateValue {
  drawerOpen: boolean;
  tocToggleShown: boolean;
}

export interface FrameActionsValue {
  setDrawerOpen: (open: boolean) => void;
}

const FrameStateContext = createContext<FrameStateValue | null>(null);
const FrameActionsContext = createContext<FrameActionsValue | null>(null);

export function FrameContextProvider({
  state,
  actions,
  children,
}: {
  state: FrameStateValue;
  actions: FrameActionsValue;
  children: ReactNode;
}) {
  return (
    <FrameStateContext.Provider value={state}>
      <FrameActionsContext.Provider value={actions}>{children}</FrameActionsContext.Provider>
    </FrameStateContext.Provider>
  );
}

export const useFrame = (): FrameStateValue & FrameActionsValue => {
  const state = useContext(FrameStateContext);
  const actions = useContext(FrameActionsContext);
  if (!state || !actions) {
    throw new Error("useFrame outside the frame");
  }
  return useMemo(() => ({ ...state, ...actions }), [state, actions]);
};
