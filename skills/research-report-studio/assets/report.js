/* Minimal progressive enhancement for a static report page. */
(() => {
  const tocLinks = [...document.querySelectorAll(".toc a[href^='#']")];
  const headings = tocLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || !headings.length) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = "#" + entry.target.id;
      tocLinks.forEach(link => {
        const active = link.getAttribute("href") === id;
        if (active) link.classList.add("active");
        else link.classList.remove("active");
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
  }, { rootMargin: "-12% 0px -72% 0px" });

  headings.forEach(heading => observer.observe(heading));
})();
