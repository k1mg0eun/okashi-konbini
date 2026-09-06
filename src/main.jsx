import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/global.css";
import App from "./App.jsx";
import { UI_ZOOM } from "./theme/layout.js";

const root = document.getElementById("root");
root.style.zoom = UI_ZOOM; // 디자인 기준 배율 (theme/layout.js)

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
