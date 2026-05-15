// Import React functions we need
import { createContext, useState, useEffect } from "react";

// Create theme color objects
export const themes = {
  // Light theme colors
  light: {
    background: "#ffffff",
    text: "#111111",
  },

  // Dark theme colors
  dark: {
    background: "#1f2937",
    text: "#ffffff",
  },
};

// Create global context
export const ThemeContext = createContext();

// Create provider component
export function ThemeProvider({ children }) { //children is all components wrapped by provider.
  
  // Get saved theme from localStorage
  // If nothing saved, use light theme
  const savedTheme = localStorage.getItem("theme") || "light";

  // Store current theme state
  const [theme, setTheme] = useState(savedTheme);

  // Function to switch themes
  function toggleTheme() { //toggleTheme is called when user clicks the button in ThemeSwitcher.jsx

    // Check current theme
    // If light -> change to dark
    // Else -> change to light
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  }

  // Save theme whenever it changes
  useEffect(() => {

    // Store selected theme in browser
    localStorage.setItem("theme", theme);

  }, [theme]);

  // Provide theme values to all components
  return (
    <ThemeContext.Provider
      value={{
        theme,        // Current theme name
        toggleTheme, // Theme switch function
        themes,      // Theme color objects
      }}
    >
      {/* Render all child components */}
      {children}
    </ThemeContext.Provider>
  );
}