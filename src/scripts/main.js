import { loadHomeContent } from "./content.js";
import { renderHome, showAppStatus } from "./render-home.js";
import { initMobileNavigation, initNavigation } from "./navigation.js";
import { initSectionObserver } from "./sections.js";
import { initContactActions } from "./contact.js";

async function bootstrap() {
  try {
    const content = await loadHomeContent();
    renderHome(content);
    initMobileNavigation();
    initNavigation();
    initSectionObserver();
    initContactActions();
  } catch (error) {
    console.error("Nao foi possivel inicializar o portfolio.", error);
    showAppStatus(
      "Nao foi possivel carregar os dados do portfolio. Use um servidor local para visualizar esta pagina."
    );
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    void bootstrap();
  }, { once: true });
} else {
  void bootstrap();
}
