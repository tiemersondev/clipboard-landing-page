// script.js
// Pequenos comportamentos de acessibilidade e UX,
// sem dependências externas.

// 1) Scroll suave para os links internos (fallback para navegadores antigos)
(function enableSmoothScroll() {
  const internalLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');

  internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href").slice(1);
      const targetEl = document.getElementById(targetId);

      if (!targetEl) return;

      event.preventDefault();

      targetEl.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
})();

// 2) Simula ação dos botões de download com mensagem amigável
(function bindDownloadButtons() {
  const buttons = document.querySelectorAll(".js-download");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const platform = button.dataset.platform || "your device";

      // Aqui poderíamos iniciar um download real; por enquanto,
      // apenas mostramos uma mensagem amigável no console e via alert.
      console.log(`Download triggered for: ${platform}`);
      alert(`Starting download for ${platform}... (demo behavior)`);
    });
  });
})();

// 3) Foco via teclado (adiciona classe para estilização futura, se necessário)
(function keyboardFocusHelper() {
  const body = document.body;
  let usingKeyboard = false;

  function handleFirstTab(e) {
    if (e.key === "Tab") {
      usingKeyboard = true;
      body.classList.add("using-keyboard");
      window.removeEventListener("keydown", handleFirstTab);
      window.addEventListener("mousedown", handleMouseDown);
    }
  }

  function handleMouseDown() {
    usingKeyboard = false;
    body.classList.remove("using-keyboard");
    window.removeEventListener("mousedown", handleMouseDown);
    window.addEventListener("keydown", handleFirstTab);
  }

  window.addEventListener("keydown", handleFirstTab);
})();