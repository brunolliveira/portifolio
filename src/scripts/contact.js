export function initContactActions() {
  const copyButton = document.querySelector("[data-copy-email]");
  const feedbackNode = document.querySelector("[data-copy-feedback]");
  const buttonLabel = copyButton?.querySelector("[data-copy-email-label]");

  if (!copyButton || !buttonLabel) {
    return;
  }

  copyButton.addEventListener("click", async () => {
    const email = copyButton.getAttribute("data-email");

    if (!email) {
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      buttonLabel.textContent = "E-mail copiado";

      if (feedbackNode) {
        feedbackNode.textContent = "E-mail copiado para a area de transferencia.";
      }

      window.setTimeout(() => {
        buttonLabel.textContent = buttonLabel.dataset.defaultLabel ?? "Copiar e-mail";
      }, 1600);
    } catch (error) {
      console.error("Nao foi possivel copiar o e-mail.", error);

      if (feedbackNode) {
        feedbackNode.textContent = "Nao foi possivel copiar o e-mail.";
      }
    }
  });
}
