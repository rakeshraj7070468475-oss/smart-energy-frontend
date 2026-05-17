import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import './index.css'
import { Toaster } from "react-hot-toast";
import { AlertProvider } from "./context/AlertContext";
import { AuthProvider }
from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
  <AuthProvider>

 

    <App />

    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#081028",
          color: "#fff",
          border:
            "1px solid rgba(34,211,238,0.2)",
        },
      }}
    />

  

</AuthProvider>
</React.StrictMode>
);