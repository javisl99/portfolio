export const portfolioThemeKey = "estrato-theme";

export const restorePortfolioTheme = `
  try {
    if (localStorage.getItem(${JSON.stringify(portfolioThemeKey)}) === "dark") {
      document.documentElement.dataset.theme = "dark";
    }
  } catch {}
`;
