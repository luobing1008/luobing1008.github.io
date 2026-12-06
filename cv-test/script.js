/* Progressive enhancements; all reading and resource links work without JavaScript. */
(() => {
  const header = document.querySelector(".site-header");
  const navLinks = [...document.querySelectorAll('nav a[href^="#"]')];
  const sections = navLinks.map(link => document.querySelector(link.hash)).filter(Boolean);
  let scheduled = false;

  function updateNavigation() {
    const threshold = window.scrollY + header.getBoundingClientRect().height + 70;
    let active = "";
    for (const section of sections) {
      if (section.offsetTop <= threshold) active = "#" + section.id;
    }
    for (const link of navLinks) {
      if (link.hash === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    scheduled = false;
  }

  function updateHeaderHeight() {
    document.documentElement.style.setProperty("--nav-height", header.getBoundingClientRect().height + "px");
    updateNavigation();
  }

  window.addEventListener("scroll", () => {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateNavigation);
    }
  }, { passive: true });
  window.addEventListener("resize", updateHeaderHeight);
  updateHeaderHeight();

  const printButton = document.querySelector("[data-print]");
  if (typeof window.print === "function") {
    printButton.hidden = false;
    printButton.addEventListener("click", () => window.print());
  }

  const dialog = document.getElementById("video-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const player = dialog.querySelector("video");
  const title = document.getElementById("video-title");
  const fallback = dialog.querySelector(".video-fallback");

  document.querySelectorAll("[data-video]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      title.textContent = link.dataset.title || "Research video";
      fallback.href = link.href;
      player.src = link.href;
      dialog.showModal();
      document.body.classList.add("video-open");
    });
  });
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    player.pause();
    player.removeAttribute("src");
    player.load();
    document.body.classList.remove("video-open");
  });
})();

