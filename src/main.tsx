import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import { rememberOrigin } from './lib/origin';
import App from "./App";
import { I18nProvider } from "./i18n/I18nProvider";

// Before the first render: the WhatsApp links read it.
rememberOrigin(window.location.search);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <I18nProvider>
          <App />
        </I18nProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);
