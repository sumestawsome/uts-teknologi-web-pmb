import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext";
import { PendaftaranProvider } from "./context/PendaftaranContext";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 3,
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <PendaftaranProvider>
          <App />
          <Toaster
            position="top-right"
            reverseOrder={false}
            toastOptions={{
              duration: 4000,
              style: {
                borderRadius: "0px",
                border: "2px solid #0f172a",
                background: "#ffffff",
                color: "#0f172a",
                fontSize: "13px",
                fontWeight: "600",
              },
            }}
          />
        </PendaftaranProvider>
      </AuthProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
