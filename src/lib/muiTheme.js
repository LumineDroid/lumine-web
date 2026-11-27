import { createTheme, alpha } from "@mui/material/styles";

/**
 * MUI theme — glassmorphism + minimalist.
 * Brand anchors: #e27396 (pink), #ea9ab2 (rose), #efcfe3 (purple),
 * #b3dee2 (cyan/blue), #eaf2d7 (mint).
 */

const bodyFont = '"Plus Jakarta Sans", sans-serif';
const displayFont = '"Plus Jakarta Sans", sans-serif';

const brand = {
  light: "#e88fab",
  main: "#e27396",
  dark: "#c06280",
  contrastText: "#ffffff",
};

const cool = {
  light: "#c2e4e7",
  main: "#b3dee2",
  dark: "#7d9b9e",
  contrastText: "#19151a",
};

const createAppTheme = (mode) => {
  const dark = mode === "dark";
  const glassBg = dark ? "#1e1720" : "#ffffff";
  const glassBorder = dark ? alpha("#ffffff", 0.1) : alpha("#ffffff", 0.5);
  const inputBg = dark ? alpha("#1e1720", 0.55) : alpha("#ffffff", 0.6);

  return createTheme({
    palette: {
      mode,
      primary: brand,
      secondary: cool,
      background: {
        default: dark ? "#150f14" : "#fbf0f4",
        paper: glassBg,
      },
      text: {
        primary: dark ? "#f4eef2" : "#1f1b1e",
        secondary: dark ? "#b9aab6" : "#6b5d64",
      },
      divider: dark ? "#382e3a" : "#ead9df",
      action: {
        hover: alpha(brand.main, dark ? 0.12 : 0.08),
      },
    },
    typography: {
      fontFamily: bodyFont,
      h1: { fontFamily: displayFont, fontWeight: 800 },
      h2: { fontFamily: displayFont, fontWeight: 800 },
      h3: { fontFamily: displayFont, fontWeight: 700 },
      h4: { fontFamily: displayFont, fontWeight: 700 },
      h5: { fontFamily: displayFont, fontWeight: 700 },
      h6: { fontFamily: displayFont, fontWeight: 700 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    shape: { borderRadius: 14 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            boxShadow: "none",
            borderRadius: 14,
            "&:hover": { boxShadow: "none" },
          },
          contained: {
            backgroundImage: "none",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(glassBg, dark ? 0.5 : 0.6),
            backgroundImage: "none",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: `1px solid ${alpha(dark ? "#ffffff" : "#ffffff", dark ? 0.08 : 0.4)}`,
            borderRadius: 28,
            boxShadow: `0 8px 28px ${alpha(dark ? "#000" : "#e27396", dark ? 0.12 : 0.06)}`,
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            color: dark ? "#b7a8b0" : "#6b5d64",
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            backgroundColor: alpha(glassBg, dark ? 0.72 : 0.78),
            backgroundImage: "none",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: `1px solid ${glassBorder}`,
            borderRadius: 20,
            boxShadow: `0 20px 50px ${alpha(dark ? "#000" : "#e27396", 0.18)}`,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            backgroundColor: alpha(glassBg, dark ? 0.75 : 0.85),
            backgroundImage: "none",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: `1px solid ${glassBorder}`,
            borderRadius: 14,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            backgroundColor: inputBg,
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: alpha(dark ? "#ffffff" : "#000", dark ? 0.1 : 0.12),
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: alpha(brand.main, 0.6),
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: brand.main,
              borderWidth: 1,
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(dark ? "#ffffff" : "#000", dark ? 0.08 : 0.05),
            fontWeight: 600,
          },
        },
      },
      MuiSwitch: {
        styleOverrides: {
          switchBase: {
            color: dark ? "#b7a8b0" : "#6b5d64",
          },
          track: {
            backgroundColor: dark ? "#352a30" : "#ead9df",
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: { backgroundColor: brand.main },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 600,
            "&.Mui-selected": { color: brand.main },
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: dark ? "#2a2026" : "#ffffff",
            color: dark ? "#f0e9ec" : "#1f1b1e",
            boxShadow: `0 8px 24px ${alpha(dark ? "#000" : "#e27396", 0.15)}`,
            border: `1px solid ${glassBorder}`,
          },
        },
      },
    },
  });
};

export const lightTheme = createAppTheme("light");
export const darkTheme = createAppTheme("dark");
