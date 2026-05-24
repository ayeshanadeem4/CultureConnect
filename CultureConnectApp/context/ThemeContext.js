import { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const theme = {
    darkMode,
    toggleDarkMode,
    colors: darkMode
      ? {
          background: "#121212",
          card: "#1E1E1E",
          text: "#FFFFFF",
          subText: "#CCCCCC",
          primary: "#C9A227",
          button: "#C9A227",
        }
      : {
          background: "#F8F4EC",
          card: "#FFFFFF",
          text: "#1F4D3A",
          subText: "#555555",
          primary: "#1F4D3A",
          button: "#1F4D3A",
        },
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}