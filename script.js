const themeBtn = document.getElementById("themeBtn");
const brandDockHome = document.getElementById("brandDockHome");
const dockItems = document.querySelectorAll(".dock-item");
const body = document.body;

themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
});

function setView(viewName) {
  body.classList.remove(
    "view-home",
    "view-work",
    "view-play",
    "view-vision",
    "view-blog",
    "view-contact",
  );
  body.classList.add(`view-${viewName}`);

  dockItems.forEach((item) => {
    const isActive = item.dataset.view === viewName;
    item.classList.toggle("is-active", isActive);
    item.setAttribute("aria-current", isActive ? "page" : "false");
  });
}

brandDockHome.addEventListener("click", () => setView("home"));

dockItems.forEach((item) => {
  item.addEventListener("click", () => {
    setView(item.dataset.view);
  });
});
