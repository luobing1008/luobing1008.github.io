(() => {
  // Midnight on 1 January 2027 in Sydney (AEDT).
  const startsAt = Date.parse("2027-01-01T00:00:00+11:00");
  const websiteId = document.currentScript.dataset.websiteId;
  const { hostname, protocol, pathname } = window.location;
  const isHomepage = protocol === "https:" &&
    hostname === "luobing1008.github.io" &&
    (pathname === "/" || pathname === "/index.html");

  if (!isHomepage || !websiteId || Date.now() < startsAt) return;

  const tracker = document.createElement("script");
  tracker.src = "https://cloud.umami.is/script.js";
  tracker.async = true;
  tracker.dataset.websiteId = websiteId;
  tracker.dataset.domains = hostname;
  tracker.dataset.excludeSearch = "true";
  tracker.dataset.excludeHash = "true";
  tracker.dataset.doNotTrack = "true";
  tracker.dataset.autoTrack = "false";
  // Count page loads only, so clicking a section anchor is not a new view.
  tracker.addEventListener("load", () => window.umami?.track(), { once: true });
  document.head.append(tracker);
})();
