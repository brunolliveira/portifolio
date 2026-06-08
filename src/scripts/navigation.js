export function initMobileNavigation() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const drawer = document.querySelector("[data-nav-drawer]");
  const overlay = document.querySelector("[data-nav-overlay]");
  const links = Array.from(document.querySelectorAll("[data-nav-link]"));

  if (!toggle || !drawer || !overlay) {
    return;
  }

  const desktopMedia = window.matchMedia("(min-width: 768px)");

  const closeDrawer = () => {
    drawer.classList.remove("is-open");
    overlay.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("has-nav-open");
    syncDrawerAccessibility();
  };

  const openDrawer = () => {
    drawer.classList.add("is-open");
    overlay.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("has-nav-open");
    syncDrawerAccessibility();
  };

  const syncDrawerAccessibility = () => {
    const isDesktop = desktopMedia.matches;
    const isOpen = drawer.classList.contains("is-open");

    if (isDesktop) {
      drawer.inert = false;
      drawer.removeAttribute("aria-hidden");
      return;
    }

    drawer.inert = !isOpen;
    drawer.setAttribute("aria-hidden", String(!isOpen));
  };

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";

    if (isExpanded) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  overlay.addEventListener("click", closeDrawer);

  links.forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDrawer();
    }
  });

  const handleMediaChange = (event) => {
    if (event.matches) {
      closeDrawer();
      syncDrawerAccessibility();
      return;
    }

    syncDrawerAccessibility();
  };

  if (typeof desktopMedia.addEventListener === "function") {
    desktopMedia.addEventListener("change", handleMediaChange);
  } else {
    desktopMedia.addListener(handleMediaChange);
  }

  syncDrawerAccessibility();
}

export function initNavigation() {
  const links = Array.from(document.querySelectorAll("[data-nav-link]"));
  const sections = Array.from(document.querySelectorAll("[data-section][id]"));

  if (!links.length || !sections.length) {
    return;
  }

  links.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveLink(link.getAttribute("href"), links);
    });
  });

  setActiveLink("#inicio", links);

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visibleEntry) {
        return;
      }

      setActiveLink(`#${visibleEntry.target.id}`, links);
    },
    {
      rootMargin: "-32% 0px -48% 0px",
      threshold: [0.25, 0.5, 0.8]
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function setActiveLink(targetHash, links) {
  links.forEach((link) => {
    const isActive = link.getAttribute("href") === targetHash;

    link.classList.toggle("is-active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}
