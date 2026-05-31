import { createRoot } from "react-dom/client";
import App from "./App";
import { I18nProvider } from "./i18n";
// Local font bundles — replaces blocked Google Fonts CDN.
// Only the weights actually used by the design are imported.
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./styles.css";

// Error boundary for debugging
window.onerror = (msg, src, line, col, err) => {
  document.getElementById("root")!.innerHTML = `
    <div style="color:#ff4444;padding:20px;font-family:monospace;font-size:12px;white-space:pre-wrap">
      <b>Error:</b> ${msg}\n${src}:${line}:${col}\n${err?.stack || ""}
    </div>`;
};

createRoot(document.getElementById("root")!).render(
  <I18nProvider>
    <App />
  </I18nProvider>
);
