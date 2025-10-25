// settings.js
document.addEventListener("DOMContentLoaded", () => {
  const themeMode = document.getElementById("theme-mode");
  const fontSize = document.getElementById("font-size");
  const accentColor = document.getElementById("accent-color");
  const saveBtn = document.getElementById("save-settings");

  // Load saved settings (if any)
  const savedSettings = JSON.parse(localStorage.getItem("userSettings")) || {};
  applySettings(savedSettings);

  // Populate dropdowns from saved settings
  if (savedSettings.theme) themeMode.value = savedSettings.theme;
  if (savedSettings.fontSize) fontSize.value = savedSettings.fontSize;
  if (savedSettings.accentColor) accentColor.value = savedSettings.accentColor;

  // Save button click handler
  saveBtn.addEventListener("click", () => {
    const settings = {
      theme: themeMode.value,
      fontSize: fontSize.value,
      accentColor: accentColor.value
    };

    // Save to localStorage
    localStorage.setItem("userSettings", JSON.stringify(settings));

    // Apply changes instantly
    applySettings(settings);
  });

  // Apply settings to the page
  function applySettings(settings) {
    document.body.style.backgroundColor = settings.theme === "dark" ? "#121212" : "#ffffff";
    document.body.style.color = settings.theme === "dark" ? "#f1f1f1" : "#222";

    if (settings.fontSize === "small") document.body.style.fontSize = "14px";
    else if (settings.fontSize === "large") document.body.style.fontSize = "18px";
    else document.body.style.fontSize = "16px";

    document.documentElement.style.setProperty("--accent-color", settings.accentColor || "#007bff");
  }
});
