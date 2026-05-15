// Import useContext hook
import { useContext } from "react";

// Import ThemeContext
import { ThemeContext } from "./ThemeContext";

// Import ThemeSwitcher component
import ThemeSwitcher from "./components/ThemeSwitcher";

// Import CSS file
import "./App.css";

// Main App component
function App() {

  // Get current theme from context
  const { theme } = useContext(ThemeContext);

  // Return app UI
  return (

    // Main container
    // Use ternary operator for theme class
    <main
      className={
        theme === "dark"
          ? "app dark-mode"
          : "app light-mode"
      }
    >

      {/* Card container */}
      <section className="card">

        {/* Main title */}
        <h1>Global Theme Switcher</h1>

        {/* Description text */}
        <p>
          This React app uses Context API to switch
          between light and dark mode globally.
        </p>

        {/* Theme button component */}
        <ThemeSwitcher />

        {/* Small information box */}
        <div className="test-box">

          {/* Show current theme */}
          <h2>Current Theme: {theme}</h2>

          {/* Extra text */}
          <p>
            The theme state is shared globally using
            React Context.
          </p>

        </div>
      </section>
    </main>
  );
}

// Export App component
export default App;