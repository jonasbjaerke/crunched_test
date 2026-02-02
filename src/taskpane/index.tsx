import * as React from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App";

/* global Office */

Office.onReady(() => {
  const container = document.getElementById("container");
  if (!container) return;

  const root = createRoot(container);
  root.render(<App title="Crunched" />);
});
