import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "./index.css";

// ครอบ App ด้วย BrowserRouter เพื่อให้ใช้ Routes, Link, useParams ฯลฯ ได้ทั้งแอป
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
