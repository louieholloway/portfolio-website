const btn = document.getElementById("theme-toggle");
const saved = localStorage.getItem("theme") || "light";
document.documentElement.dataset.theme = saved;
btn?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
});
