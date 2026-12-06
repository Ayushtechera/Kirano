import React from "react";
import ReactDOM from "react-dom/client"; // render react UI in browser DOM
import { BrowserRouter } from "react-router-dom"; // enables url-based navigation
import { AuthProvider } from "./context/AuthContext"; // make authentication state globally available 
import AppRoutes from "./routes/AppRoutes"; // load all routes of application
import "./index.css"; // apply global styling 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Helps detect potential problems in development */}
    <BrowserRouter> 
    {/* Enables URL-based navigation */}
      <AuthProvider>
         {/* Makes authentication state globally available */}
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
