(function () {
  "use strict";

  var ICONS = {
    fishbowl:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M7 5h10" />' +
      '<path d="M8.5 5c-3 2.1-4.5 5-4.5 8a8 8 0 0 0 16 0c0-3-1.5-5.9-4.5-8" />' +
      '<path d="M5 12.5c2 .9 3.6.9 5.5 0s3.5-.9 5.5 0 2.7.7 3.8.2" />' +
      '<path d="M13.5 16c-1.5 0-2.6.8-3.3 1.5.7.7 1.8 1.5 3.3 1.5 1.1 0 2-.5 2.5-1.1l1.5.8v-3.4l-1.5.8c-.5-.6-1.4-1.1-2.5-1.1z" />' +
      "</svg>",
    charades:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 5.5C4 4.7 4.7 4 5.5 4h13c.8 0 1.5.7 1.5 1.5v5.5c0 4.4-3.6 8-8 8s-8-3.6-8-8V5.5z" />' +
      '<circle cx="9.2" cy="9.5" r="1" fill="currentColor" stroke="none" />' +
      '<circle cx="14.8" cy="9.5" r="1" fill="currentColor" stroke="none" />' +
      '<path d="M9 13.5c.8 1.2 1.9 1.8 3 1.8s2.2-.6 3-1.8" />' +
      "</svg>",
  };

  var ARROW_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M5 12h14" />' +
    '<path d="m13 6 6 6-6 6" />' +
    "</svg>";

  function parseValidUrl(rawUrl) {
    if (typeof rawUrl !== "string" || !rawUrl.trim()) {
      return null;
    }

    try {
      var parsed = new URL(rawUrl.trim());
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return null;
      }
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function createChip(text, className) {
    var chip = document.createElement("span");
    chip.className = className ? "chip " + className : "chip";
    chip.textContent = text;
    return chip;
  }

  function createIconBadge(iconValue) {
    var badge = document.createElement("div");
    badge.className = "game-icon";
    badge.setAttribute("aria-hidden", "true");

    if (
      typeof iconValue === "string" &&
      Object.prototype.hasOwnProperty.call(ICONS, iconValue)
    ) {
      badge.innerHTML = ICONS[iconValue];
      return badge;
    }

    var emoji = document.createElement("span");
    emoji.className = "game-icon-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent =
      typeof iconValue === "string" && iconValue.trim()
        ? iconValue.trim()
        : "🎮";
    badge.appendChild(emoji);
    return badge;
  }

  function buildGameCard(game) {
    if (!game || typeof game !== "object") {
      return null;
    }

    var titleText = typeof game.title === "string" ? game.title.trim() : "";
    var parsedUrl = parseValidUrl(game.url);
    if (!titleText || !parsedUrl) {
      return null;
    }

    var card = document.createElement("a");
    card.className = "game-card";
    card.href = parsedUrl.href;

    if (game.newTab === true) {
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }

    if (typeof game.accent === "string" && game.accent.trim()) {
      card.style.setProperty("--card-accent", game.accent.trim());
    }

    var topRow = document.createElement("div");
    topRow.className = "card-top";
    topRow.appendChild(createIconBadge(game.icon));

    var arrow = document.createElement("span");
    arrow.className = "card-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.innerHTML = ARROW_ICON;
    topRow.appendChild(arrow);

    card.appendChild(topRow);

    var title = document.createElement("h2");
    title.className = "game-title";
    title.textContent = titleText;
    card.appendChild(title);

    var domain = document.createElement("p");
    domain.className = "game-domain";
    domain.textContent = parsedUrl.hostname.replace(/^www\./, "");
    card.appendChild(domain);

    if (typeof game.description === "string" && game.description.trim()) {
      var description = document.createElement("p");
      description.className = "game-description";
      description.textContent = game.description.trim();
      card.appendChild(description);
    }

    var hasPlayers = typeof game.players === "string" && game.players.trim();
    var hasTag = typeof game.tag === "string" && game.tag.trim();

    if (hasPlayers || hasTag) {
      var meta = document.createElement("div");
      meta.className = "game-meta";
      if (hasPlayers) {
        meta.appendChild(createChip(game.players.trim(), "chip-players"));
      }
      if (hasTag) {
        meta.appendChild(createChip(game.tag.trim(), "chip-tag"));
      }
      card.appendChild(meta);
    }

    return card;
  }

  function renderGames() {
    var grid = document.getElementById("games-grid");
    if (!grid) {
      return;
    }

    var games = Array.isArray(window.GAMES) ? window.GAMES : [];
    var fragment = document.createDocumentFragment();
    var renderedCount = 0;

    for (var i = 0; i < games.length; i += 1) {
      var card = buildGameCard(games[i]);
      if (card) {
        fragment.appendChild(card);
        renderedCount += 1;
      }
    }

    grid.textContent = "";

    if (renderedCount === 0) {
      var emptyState = document.createElement("div");
      emptyState.className = "empty-state";

      var emptyTitle = document.createElement("p");
      emptyTitle.className = "empty-title";
      emptyTitle.textContent = "No games listed yet";

      var emptyNote = document.createElement("p");
      emptyNote.className = "empty-note";
      emptyNote.textContent =
        "Add entries to games.js to display your games here.";

      emptyState.appendChild(emptyTitle);
      emptyState.appendChild(emptyNote);
      grid.appendChild(emptyState);
      return;
    }

    grid.appendChild(fragment);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderGames);
  } else {
    renderGames();
  }
})();
