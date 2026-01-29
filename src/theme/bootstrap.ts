const MOTION_STYLE_TAG_ID = "poc-fe-react-calendar-motion-style";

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
    @keyframes agendaNeonPulse {
      0%, 100% { filter: saturate(0.98) brightness(0.98); }
      50% { filter: saturate(1.08) brightness(1.05); }
    }
    @keyframes agendaGradientShift {
      0% { background-position: 0% 0%, 100% 100%, 82% 8%, center; }
      100% { background-position: 10% 6%, 90% 94%, 76% 12%, center; }
    }
    @keyframes agendaTitleFlicker {
      0%, 94%, 96%, 100% { opacity: 1; }
      95% { opacity: 0.82; }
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

export const applyBaseDocumentStyles = (): void => {
  document.documentElement.style.height = "100%";
  document.body.style.height = "100%";
  document.body.style.margin = "0";
  document.body.style.minWidth = "320px";
  ensureMotionStyles();
};
