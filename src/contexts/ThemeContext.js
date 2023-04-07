import React, { createContext, useState } from "react";
export const ThemeContext = createContext();
export const ThemeContextProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  document.body.classList.add("light-mode");
  const changeTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
    } else {
      document.body.classList.add("dark-mode");
      document.body.classList.remove("light-mode");
    }
  };
  return (
    <ThemeContext.Provider value={{ isDarkMode, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
