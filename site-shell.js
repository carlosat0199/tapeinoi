const header = document.querySelector("header");
if (header && "ResizeObserver" in window) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
  }).observe(header);
}

const menuToggle = header?.querySelector(".menu-toggle");
const primaryNav = header?.querySelector("#primary-navigation");

if (menuToggle && primaryNav) {
  header.dataset.menuReady = "";
  const mobileLayout = window.matchMedia("(max-width: 760px)");
  const menuIsOpen = () => menuToggle.getAttribute("aria-expanded") === "true";
  const setMenuOpen = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
  };

  menuToggle.addEventListener("click", () => setMenuOpen(!menuIsOpen()));
  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (menuIsOpen() && !header.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuIsOpen()) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
  mobileLayout.addEventListener("change", () => setMenuOpen(false));
}

if (/^https?:$/.test(location.protocol) && /\/index\.html$/.test(location.pathname)) {
  const cleanPath = location.pathname.slice(0, -"index.html".length);
  history.replaceState(history.state, "", cleanPath + location.search + location.hash);
}
