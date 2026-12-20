"use strict";

function switchPolicy(key) {
  const isStudio = key === "studio";
  const tabBmi = document.getElementById("tab-bmi");
  const tabStudio = document.getElementById("tab-studio");
  const panelBmi = document.getElementById("panel-bmi");
  const panelStudio = document.getElementById("panel-studio");

  if (tabBmi) {
    tabBmi.classList.toggle("active", !isStudio);
    tabBmi.setAttribute("aria-selected", !isStudio ? "true" : "false");
  }
  if (tabStudio) {
    tabStudio.classList.toggle("active", isStudio);
    tabStudio.setAttribute("aria-selected", isStudio ? "true" : "false");
  }
  if (panelBmi) {
    panelBmi.classList.toggle("active", !isStudio);
  }
  if (panelStudio) {
    panelStudio.classList.toggle("active", isStudio);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-policy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPolicy(btn.getAttribute("data-policy"));
    });
  });

  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash.toLowerCase();
  if (params.get("app") === "studio" || hash.includes("studio")) {
    switchPolicy("studio");
  }
});
