import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@/index.css";
import AppRoutes from "@/AppRoutes";

const container = document.getElementById("root");
const tree = (
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
);

// Inner pages ship prerendered HTML inside #root (see scripts/prerender.js):
// hydrate it. The homepage ships an empty #root and renders normally.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, tree);
} else {
  ReactDOM.createRoot(container).render(tree);
}
