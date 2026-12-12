/* Progressive enhancements; all reading and resource links work without JavaScript. */
(() => {
  const header = document.querySelector(".site-header");
  const navLinks = [...document.querySelectorAll('nav a[href^="#"]')];
  const sections = navLinks.map(link => document.querySelector(link.hash)).filter(Boolean);
  let scheduled = false;
  let requestedSection = window.location.hash;

  function updateNavigation() {
    const threshold = window.scrollY + header.getBoundingClientRect().height + 70;
    let active = "";
    let activeTop = -Infinity;
    for (const section of sections) {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= threshold && top > activeTop) {
        active = "#" + section.id;
        activeTop = top;
      }
    }
    const pageHeight = document.documentElement.scrollHeight;
    if (pageHeight > window.innerHeight && window.scrollY + window.innerHeight >= pageHeight - 2) {
      // These nearby targets cannot always scroll to the top of the viewport.
      active = ["#service", "#cv", "#honors"].includes(requestedSection) ? requestedSection : "#honors";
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
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      requestedSection = link.hash;
      window.requestAnimationFrame(updateNavigation);
    });
  });
  window.addEventListener("hashchange", () => {
    requestedSection = window.location.hash;
    updateNavigation();
  });
  function resumeScrollTracking() {
    if (!requestedSection) return;
    requestedSection = "";
    updateNavigation();
  }
  window.addEventListener("wheel", resumeScrollTracking, { passive: true });
  window.addEventListener("touchmove", resumeScrollTracking, { passive: true });
  window.addEventListener("pointerdown", resumeScrollTracking, { passive: true });
  window.addEventListener("keydown", event => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
      resumeScrollTracking();
    }
  });
  window.addEventListener("load", updateHeaderHeight);
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(updateHeaderHeight).observe(header);
  }
  updateHeaderHeight();

  const cvSection = document.getElementById("cv");
  if (cvSection) {
    // WebKit can insert map links around institution names in the CV.
    const removeDetectedLinks = () => {
      for (const link of cvSection.querySelectorAll('a[x-apple-data-detectors="true"]')) {
        link.replaceWith(...link.childNodes);
      }
    };
    removeDetectedLinks();
    new MutationObserver(removeDetectedLinks).observe(cvSection, { childList: true, subtree: true });
  }

  const moreResearch = document.getElementById("more-research");
  function revealResearchTarget() {
    if (!moreResearch || !window.location.hash) return;
    let target;
    try {
      target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    } catch {
      return;
    }
    if (!target || !moreResearch.contains(target)) return;
    const disclosure = target.closest(".research-disclosure");
    if (!disclosure) return;
    disclosure.open = true;
    target.scrollIntoView({ block: "start" });
    updateNavigation();
  }
  window.addEventListener("hashchange", revealResearchTarget);
  window.addEventListener("load", revealResearchTarget);
  revealResearchTarget();

  const imageDialog = document.getElementById("image-dialog");
  if (imageDialog && typeof imageDialog.showModal === "function") {
    const image = imageDialog.querySelector("img");
    const imageTitle = document.getElementById("image-title");
    const imageFallback = imageDialog.querySelector(".image-fallback");
    document.querySelectorAll("[data-image]").forEach(link => {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        imageTitle.textContent = link.dataset.title || "Event image";
        image.alt = link.dataset.imageAlt || link.querySelector("img")?.alt || imageTitle.textContent;
        image.src = link.href;
        imageFallback.href = link.href;
        imageDialog.showModal();
        document.body.classList.add("image-open");
      });
    });
    imageDialog.querySelector(".dialog-close").addEventListener("click", () => imageDialog.close());
    imageDialog.addEventListener("click", event => {
      if (event.target !== imageDialog) return;
      const rect = imageDialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) imageDialog.close();
    });
    imageDialog.addEventListener("close", () => {
      image.removeAttribute("src");
      document.body.classList.remove("image-open");
    });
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
