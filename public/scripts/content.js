(function() {
  // The site root, worked out from where this script was loaded
  // (<root>/public/scripts/content.js). Every path below is built from it, so
  // the site works from any folder or sub-path, not only from "/".
  const SITE_ROOT = new URL("../../", document.currentScript.src);
  const sitePath = (path) => new URL(String(path).replace(/^\.?\//, ""), SITE_ROOT).href;

  const CONTENT_INDEX_PATH = sitePath("public/content/index.json");
  // Each entry has its own page: projects/<slug>.html or updates/<slug>.html.
  const entryHref = (entry) => sitePath(`${encodeURIComponent(entry.type)}/${encodeURIComponent(entry.slug)}.html`);

  const escapeHtml = (value) => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");

  const getIndex = async () => {
    if (window.location.protocol === "file:") {
      throw new Error("This content page needs a local web server. Run python3 -m http.server and open http://localhost:8000.");
    }

    const response = await fetch(CONTENT_INDEX_PATH);
    if (!response.ok) {
      throw new Error("Unable to load content index.");
    }

    return response.json();
  };

  const renderTags = (tags, className) => {
    if (!tags || !tags.length) {
      return "";
    }

    return `<div class="${className}">${tags.map((tag) => `<span class="${className === "tag-list" ? "tag" : "entry-tag"}">${escapeHtml(tag)}</span>`).join("")}</div>`;
  };

  const renderLinks = (entry, className) => {
    const links = [];
    const sourceLabel = entry.github && entry.github.includes("git.sowinski.dev") ? "Gitea" : "GitHub";

    links.push(`<a class="${className} ${className}-primary" href="${entryHref(entry)}">Details</a>`);

    if (entry.demo) {
      links.push(`<a class="${className}" href="${escapeHtml(entry.demo)}" target="_blank" rel="noopener noreferrer">Live</a>`);
    } else if (entry.github) {
      links.push(`<a class="${className}" href="${escapeHtml(entry.github)}" target="_blank" rel="noopener noreferrer">${sourceLabel}</a>`);
    }

    return `<div class="${className.replace("card-link", "card-links")}">${links.join("")}</div>`;
  };

  const createCard = (entry) => {
    const featuredClass = entry.featured ? " featured" : "";
    const anchorId = entry.slug ? ` id="${escapeHtml(entry.slug)}"` : "";

    return `
      <article class="content-card surface${featuredClass}"${anchorId}>
        <div class="card-meta">
          <span class="card-kicker">${escapeHtml(entry.label || entry.type)}</span>
          ${entry.date ? `<span class="card-date">${escapeHtml(entry.date)}</span>` : ""}
        </div>
        <h3>${escapeHtml(entry.title)}</h3>
        <p class="card-summary">${escapeHtml(entry.summary || "")}</p>
        ${renderTags(entry.tags || [], "tag-list")}
        ${renderLinks(entry, "card-link")}
      </article>
    `;
  };

  const setSectionCount = (countId, entries) => {
    const element = document.getElementById(countId);
    if (!element) {
      return;
    }

    element.textContent = `${entries.length} ${entries.length === 1 ? "entry" : "entries"}`;
  };

  const renderSection = (containerId, entries, emptyMessage) => {
    const container = document.getElementById(containerId);
    if (!container) {
      return;
    }

    if (!entries.length) {
      container.innerHTML = `<p class="loading-state">${escapeHtml(emptyMessage)}</p>`;
      return;
    }

    container.innerHTML = entries.map(createCard).join("");
  };

  const initProjectsToggle = (entries) => {
    const projectsGrid = document.getElementById("projects-grid");
    const toggleShell = document.getElementById("projects-toggle-shell");
    const toggleButton = document.getElementById("projects-toggle");
    const defaultVisibleCount = 6;

    if (!projectsGrid || !toggleShell || !toggleButton) {
      return;
    }

    const cards = Array.from(projectsGrid.querySelectorAll(".content-card"));
    if (entries.length <= defaultVisibleCount || cards.length <= defaultVisibleCount) {
      toggleShell.hidden = true;
      return;
    }

    const setExpandedState = (expanded) => {
      cards.forEach((card, index) => {
        card.classList.toggle("is-hidden", !expanded && index >= defaultVisibleCount);
      });

      toggleButton.textContent = expanded ? "Show fewer projects" : "Show more projects";
      toggleButton.setAttribute("aria-expanded", String(expanded));
    };

    toggleShell.hidden = false;
    setExpandedState(false);

    toggleButton.addEventListener("click", () => {
      const expanded = toggleButton.getAttribute("aria-expanded") === "true";
      setExpandedState(!expanded);
    });
  };

  const compareByNewestDate = (left, right) => {
    const leftTime = left.date ? Date.parse(`${left.date}T00:00:00`) : Number.NEGATIVE_INFINITY;
    const rightTime = right.date ? Date.parse(`${right.date}T00:00:00`) : Number.NEGATIVE_INFINITY;

    if (leftTime !== rightTime) {
      return rightTime - leftTime;
    }

    const leftOrder = Number.isFinite(left.order) ? left.order : Number.MAX_SAFE_INTEGER;
    const rightOrder = Number.isFinite(right.order) ? right.order : Number.MAX_SAFE_INTEGER;

    if (leftOrder !== rightOrder) {
      return leftOrder - rightOrder;
    }

    return String(left.title || "").localeCompare(String(right.title || ""));
  };

  const compareByPriorityOrder = (left, right) => {
    const leftOrder = Number.isFinite(left.order) ? left.order : Number.MAX_SAFE_INTEGER;
    const rightOrder = Number.isFinite(right.order) ? right.order : Number.MAX_SAFE_INTEGER;

    if (leftOrder !== rightOrder) {
      return leftOrder - rightOrder;
    }

    const leftTime = left.date ? Date.parse(`${left.date}T00:00:00`) : Number.NEGATIVE_INFINITY;
    const rightTime = right.date ? Date.parse(`${right.date}T00:00:00`) : Number.NEGATIVE_INFINITY;

    if (leftTime !== rightTime) {
      return rightTime - leftTime;
    }

    return String(left.title || "").localeCompare(String(right.title || ""));
  };

  const initListPage = async () => {
    try {
      const index = await getIndex();
      const sortedProjects = [...(index.projects || [])].sort(compareByPriorityOrder);
      renderSection("projects-grid", sortedProjects, "No projects added yet.");
      setSectionCount("projects-count", sortedProjects);
      initProjectsToggle(sortedProjects);

      const sortedUpdates = [...(index.updates || [])].sort(compareByNewestDate);
      renderSection("updates-grid", sortedUpdates, "No updates added yet.");
      setSectionCount("updates-count", sortedUpdates);
    } catch (error) {
      renderSection("projects-grid", [], error.message);
      renderSection("updates-grid", [], error.message);
    }
  };

  window.PORTFOLIO_CONTENT = {
    initListPage
  };
})();
