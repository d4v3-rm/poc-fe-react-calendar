import {
  defaultColorMode,
  defaultVisualStyle,
  getModeThemePalette,
  getThemeCssVariables,
  type ColorMode,
  type VisualStyle,
} from "./colors";

const BASE_STYLE_TAG_ID = "poc-fe-react-calendar-base-style";
const MOTION_STYLE_TAG_ID = "poc-fe-react-calendar-motion-style";

const ensureBaseStyles = (): void => {
  if (document.getElementById(BASE_STYLE_TAG_ID)) {
    return;
  }

  const styleTag = document.createElement("style");
  styleTag.id = BASE_STYLE_TAG_ID;
  styleTag.textContent = `
    :root {
      --agenda-shell-background: #eef5ff;
      --agenda-text-primary: #102b4d;
      --agenda-transition-base: 240ms;
    }
    html, body, #root {
      height: 100%;
      min-height: 100%;
    }
    body {
      margin: 0;
      min-width: 320px;
      background-color: var(--agenda-shell-background);
      color: var(--agenda-text-primary);
      transition: background-color var(--agenda-transition-base) ease, color var(--agenda-transition-base) ease;
    }
  `;

  document.head.appendChild(styleTag);
};

const ensureMotionStyles = (): void => {
  if (document.getElementById(MOTION_STYLE_TAG_ID)) {
    return;
  }

  const styleTag = document.createElement("style");
  styleTag.id = MOTION_STYLE_TAG_ID;
  styleTag.textContent = `
    @keyframes agendaCardEnter {
      0% { opacity: 0; transform: translateY(10px) scale(0.985); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        animation-duration: 1ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 1ms !important;
      }
    }
  `;

  document.head.appendChild(styleTag);
};

export const applyThemeRuntimeTokens = (
  mode: ColorMode = defaultColorMode,
  visualStyle: VisualStyle = defaultVisualStyle,
): void => {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.documentElement;
  const palette = getModeThemePalette(mode, visualStyle);
  const variables = getThemeCssVariables(mode, visualStyle);

  root.dataset.themeMode = mode;
  root.dataset.visualStyle = visualStyle;
  root.style.colorScheme = mode;

  for (const [name, value] of Object.entries(variables)) {
    root.style.setProperty(name, value);
  }

  document.body.style.backgroundColor = palette.shellBackground;
  document.body.style.color = palette.textPrimary;
};

export const applyBaseDocumentStyles = (): void => {
  if (typeof document === "undefined") {
    return;
  }

  ensureBaseStyles();
  ensureMotionStyles();
  applyThemeRuntimeTokens(defaultColorMode, defaultVisualStyle);
};
