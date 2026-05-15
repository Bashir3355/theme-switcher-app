// Import useContext hook
import { useContext } from "react";

// Import ThemeContext
import { ThemeContext } from "../ThemeContext";

// Create ThemeSwitcher component
function ThemeSwitcher() {

  // Get theme data from context
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  // Return button UI
  return (

    // Button for changing theme
    <button className="theme-btn" onClick={toggleTheme}>

      {/* Show different text depending on theme */}
      {theme === "light"
        ? "🌙 Switch to Dark Mode"
        : "☀️ Switch to Light Mode"}

    </button>
  );
}

// Export component
export default ThemeSwitcher;