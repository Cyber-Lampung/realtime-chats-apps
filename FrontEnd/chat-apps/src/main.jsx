import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import RouterApps from "./RouterApps.jsx";
import { AuthProvider } from "./context/AuthContext";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      {/* <StrictMode> */}
      <RouterApps />
      {/* </StrictMode> */}
    </AuthProvider>
  </BrowserRouter>,
);
