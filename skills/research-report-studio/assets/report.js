/* Static-site navigation, active outline, and optional local search.
   Search data is embedded in <script id="search-index" type="application/json">. */
(() => {
  const tocLinks = [...document.querySelectorAll(".toc a[href^='#']")];
  const headings = tocLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);

  if ("IntersectionObserver" in window && headings.length) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = "#" + entry.target.id;
        tocLinks.forEach(link => {
          const active = link.getAttribute("href") === id;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    }, { rootMargin: "-12% 0px -72% 0px" });
    headings.forEach(heading => observer.observe(heading));
  }

  const menuButton = document.querySelector("[data-menu-toggle]");
  menuButton?.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".sidebar a").forEach(link => link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));

  const dialog = document.querySelector(".search-dialog");
  const searchInput = dialog?.querySelector("input[type='search']");
  const results = dialog?.querySelector(".search-results");
  const searchButton = document.querySelector("[data-search-open]");
  const indexNode = document.querySelector("#search-index");
  let index = [];
  try { index = indexNode ? JSON.parse(indexNode.textContent || "[]") : []; } catch (_) { index = []; }

  const closeSearch = () => { if (dialog?.open) dialog.close(); };
  const openSearch = () => {
    if (!dialog) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    searchInput?.focus();
  };
  searchButton?.addEventListener("click", openSearch);

  const renderResults = query => {
    if (!results) return;
    results.replaceChildren();
    const q = query.trim().toLocaleLowerCase();
    if (!q) return;
    const matches = index.filter(item => [item.title, item.summary, item.text].join(" ").toLocaleLowerCase().includes(q)).slice(0, 20);
    if (!matches.length) {
      const empty = document.createElement("p");
      empty.textContent = "没有找到匹配内容";
      results.append(empty);
      return;
    }
    for (const item of matches) {
      const a = document.createElement("a");
      a.className = "search-result";
      a.href = item.url;
      const title = document.createElement("strong");
      title.textContent = item.title || "未命名章节";
      const summary = document.createElement("small");
      summary.textContent = item.summary || "";
      a.append(title, summary);
      results.append(a);
    }
  };
  searchInput?.addEventListener("input", () => renderResults(searchInput.value));
  searchInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") results?.querySelector("a")?.click();
  });
  dialog?.addEventListener("click", event => {
    if (event.target === dialog) closeSearch();
  });
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }
    if (event.key === "Escape") document.body.classList.remove("nav-open");
  });
})();