import { describe, expect, it } from "vitest";
import { createAntdTheme } from "./antdTheme";
import { applyThemeRuntimeTokens } from "./bootstrap";
import {
  colorModes,
  getModeThemePalette,
  getThemeCssVariables,
  isColorMode,
  isVisualStyle,
  requiredThemeCssVariables,
  visualStyles,
} from "./colors";

describe("theme system", () => {
  it("configures every mode/style combination", () => {
    for (const mode of colorModes) {
      for (const visualStyle of visualStyles) {
        const palette = getModeThemePalette(mode, visualStyle);
        const config = createAntdTheme(mode, visualStyle);
        const variables = getThemeCssVariables(mode, visualStyle);

        expect(palette.shellBackground.length).toBeGreaterThan(0);
        expect(config.token?.colorPrimary).toBeTypeOf("string");
        expect(config.token?.colorBgContainer).toBe(
          palette.surfaceBackgroundElevated,
        );
        expect(variables["--agenda-shell-background"]).toBe(
          palette.shellBackground,
        );
        expect(variables["--agenda-surface-border"]).toBe(palette.surfaceBorder);
        expect(variables["--agenda-radius-lg"]).toBe("16px");

        for (const variableName of requiredThemeCssVariables) {
          expect(variables[variableName]).toBeTypeOf("string");
          expect(variables[variableName].length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("applies runtime css variables globally", () => {
    applyThemeRuntimeTokens("dark", "bladeRunner");
    const palette = getModeThemePalette("dark", "bladeRunner");

    expect(document.documentElement.dataset.themeMode).toBe("dark");
    expect(document.documentElement.dataset.visualStyle).toBe("bladeRunner");
    expect(document.documentElement.style.colorScheme).toBe("dark");
    expect(
      document.documentElement.style.getPropertyValue(
        "--agenda-shell-background",
      ),
    ).toBe(palette.shellBackground);
  });

  it("validates appearance values", () => {
    expect(isColorMode("light")).toBe(true);
    expect(isColorMode("dark")).toBe(true);
    expect(isColorMode("night")).toBe(false);

    expect(isVisualStyle("smart")).toBe(true);
    expect(isVisualStyle("bladeRunner")).toBe(true);
    expect(isVisualStyle("retro")).toBe(false);
  });
});
