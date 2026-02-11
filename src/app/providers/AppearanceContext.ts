import { createContext, useContext } from "react";
import type { ColorMode, VisualStyle } from "../../theme/antdTheme";

export interface AppearanceContextValue {
  mode: ColorMode;
  setMode: (mode: ColorMode) => void;
  visualStyle: VisualStyle;
  setVisualStyle: (style: VisualStyle) => void;
}

export const AppearanceContext = createContext<
  AppearanceContextValue | undefined
>(undefined);

export const useAppearance = (): AppearanceContextValue => {
  const context = useContext(AppearanceContext);

  if (!context) {
    throw new Error("useAppearance must be used within RootProviders");
  }

  return context;
};
