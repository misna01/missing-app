import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./auth/AuthContext";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>   {/* ✅ Router FIRST */}
      <AuthProvider>  {/* ✅ Then Context */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);