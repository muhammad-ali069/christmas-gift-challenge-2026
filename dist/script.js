const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigation");
const mobileLayout = window.matchMedia("(max-width: 800px)");

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}

menu.hidden = false;
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!open));
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.querySelector(".header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
mobileLayout.addEventListener("change", closeMenu);

const storageKey = "christmas-gift-challenge-2026-checklist";
const checkboxes = [...document.querySelectorAll("#checklist input")];
const checklistHelp = document.querySelector("#checklist-help");

try {
  const completed = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(completed)) {
    for (const checkbox of checkboxes) {
      checkbox.checked = completed.includes(checkbox.id);
    }
  }
  localStorage.setItem(storageKey, JSON.stringify(checkboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.id)));
  checklistHelp.hidden = false;
} catch {
  // The checkboxes still work when browser storage is unavailable.
}

document.querySelector("#checklist").addEventListener("change", () => {
  const completed = checkboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.id);
  try {
    localStorage.setItem(storageKey, JSON.stringify(completed));
    checklistHelp.hidden = false;
  } catch {
    checklistHelp.hidden = true;
  }
});
