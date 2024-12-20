import { MIXPANEL_KEY } from "./app/const/mixpanel-key.ts";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App.tsx";

import mixpanel from "mixpanel-browser";
import WebApp from "@twa-dev/sdk";

import "./index.scss";

WebApp.ready();
WebApp.disableVerticalSwipes();
WebApp.expand();

mixpanel.init(MIXPANEL_KEY, {
  debug: true,
  track_pageview: false,
  persistence: "localStorage",
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
