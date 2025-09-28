import "./index.css";
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const container = document.getElementById("root");

if (!container) {
  document.body.innerHTML = `
    <div style="padding: 20px; color: red; font-family: sans-serif;">
      <strong>Error:</strong> Root element with id 'root' not found.
    </div>`;
} else {
  try {
    const root = createRoot(container);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (error) {
    console.error("Failed to render React app:", error);
    container.innerHTML = `
      <div style="padding: 20px; color: red; font-family: sans-serif;">
        <strong>Application Error:</strong> Failed to render. Check the browser console for details.
      </div>`;
  }
}
import axios from "axios";