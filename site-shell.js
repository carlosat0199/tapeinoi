const header = document.querySelector("header");
if (header && "ResizeObserver" in window) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
  }).observe(header);
}
