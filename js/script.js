// Gets the navigation and theme controls from the page.
const menuToggle = document.querySelector("#menu-toggle");
const mainNavigation = document.querySelector("#main-navigation");
const themeToggle = document.querySelector("#theme-toggle");
const mainContent = document.querySelector("#home");
const navigationLinks = Array.from(mainNavigation.querySelectorAll("a"));
const initialNavigationIndex = navigationLinks.findIndex(
  (link) => link.hash === window.location.hash,
);
const pagePanels = Array.from(mainContent.querySelectorAll("[data-page]"));
let currentNavigationIndex = Math.max(0, initialNavigationIndex);
let pageTransition;

// Shows the page panel associated with the current navigation hash.
const showPageForHash = (hash) => {
  const matchingLinkIndex = navigationLinks.findIndex(
    (link) => link.hash === hash,
  );
  if (matchingLinkIndex !== -1) currentNavigationIndex = matchingLinkIndex;

  const targetPage = pagePanels.find((panel) => `#${panel.dataset.page}` === hash);
  if (!targetPage) return null;

  pagePanels.forEach((panel) => {
    panel.hidden = panel !== targetPage;
  });
  return targetPage;
};

showPageForHash(window.location.hash || "#home");
window.addEventListener("hashchange", () => {
  showPageForHash(window.location.hash || "#home");
});

// Updates the navigation button's accessible state and menu visibility.
const setMenuOpen = (isOpen) => {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );
  mainNavigation.classList.toggle("is-open", isOpen);
};

// Toggles the responsive navigation when its button is activated.
menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

// Slides only the active page panel in the selected navigation direction.
navigationLinks.forEach((link, index) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);

    if (index === currentNavigationIndex) return;

    const direction = Math.sign(index - currentNavigationIndex);
    currentNavigationIndex = index;
    const activePage =
      showPageForHash(link.hash) ??
      pagePanels.find((panel) => !panel.hidden);

    pageTransition?.cancel();

    if (
      !activePage ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    pageTransition = activePage.animate(
      [
        {
          transform: `translateX(${direction * 48}px)`,
          opacity: 0,
        },
        { transform: "translateX(0)", opacity: 1 },
      ],
      { duration: 420, easing: "ease-out" },
    );
  });
});

// Closes the responsive menu when the Escape key is pressed.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

// Applies the selected theme and updates the switch's accessible label.
themeToggle.addEventListener("change", () => {
  const theme = themeToggle.checked ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
  );
});