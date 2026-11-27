import { useEffect, useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { lightTheme, darkTheme } from "../lib/muiTheme";
import { getStoredTheme, applyTheme } from "../lib/theme";

const isDark = () => document.documentElement.classList.contains("dark");

const AppThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(isDark);

  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => setDark(isDark()));
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    // Keep system theme in sync when the OS color-scheme changes.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onMediaChange = () => {
      if (getStoredTheme() === "system") {
        applyTheme();
        setDark(isDark());
      }
    };
    media.addEventListener("change", onMediaChange);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", onMediaChange);
    };
  }, []);

  return (
    <ThemeProvider theme={dark ? darkTheme : lightTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default AppThemeProvider;
