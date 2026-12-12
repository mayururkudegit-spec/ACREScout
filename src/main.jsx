import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import AdminPortal from "./AdminPortal.jsx";
import "./styles.css";
import "./leader-portraits.css";

const isAdminRoute = /^\/admin\/?$/.test(window.location.pathname);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>{isAdminRoute ? <AdminPortal /> : <App />}</React.StrictMode>
);