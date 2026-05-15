// Import React
import React from "react";

// Import ReactDOM
import ReactDOM from "react-dom/client";

// Import App component
import App from "./App";

// Import ThemeProvider
import { ThemeProvider } from "./ThemeContext";

// Render app into root div
ReactDOM.createRoot(document.getElementById("root")).render(

  // React strict mode for development checks
  <React.StrictMode>

    {/* Wrap app with ThemeProvider */}
    <ThemeProvider>

      {/* Main app */}
      <App />

    </ThemeProvider>

  </React.StrictMode>
);