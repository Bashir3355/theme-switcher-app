Global Theme Switcher

This is a React Vite app that uses the React Context API to create a global light and dark mode switcher.

# Features

- Uses React Context API
- Uses useState for theme state
- Uses useContext to access global theme
- Switches between light mode and dark mode
- Saves theme choice in localStorage
- Uses dynamic CSS classes

# How to Run

```bash
npm install
npm run dev

Open the local host link shown in the terminal.

Test Cases
Normal Test Cases
Click the button once.
Expected: Theme changes from light mode to dark mode.
Click the button again.
Expected: Theme changes from dark mode back to light mode.
Refresh the page after choosing dark mode.
Expected: Dark mode stays saved because of localStorage.
Edge Test Cases
Start app with no saved theme.
Expected: App starts in light mode.
Click the toggle button many times quickly.
Expected: App still switches correctly between light and dark.
Refresh page after switching several times.
Expected: The last selected theme remains saved.

The images show a React Context API app that switches globally between light mode and dark mode using a theme toggle button.