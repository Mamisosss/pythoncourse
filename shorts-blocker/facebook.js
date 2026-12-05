// Facebook's class names are random and change often, so everything here keys
// off things that stay stable: reel URLs (/reel/..., /reels/...), ARIA roles
// and labels ("Reels" carousel, "Reel par …" / "Reel by …" links).
const ROOT_CLASS = "rb-on";
const HIDDEN_ATTR = "data-rb-hidden";
const REEL_SELECTOR = [
  'a[href*="/reel/"]',
  'a[href*="/reels/"]',
  'a[href*="/reels_tab"]',
  'a[aria-label^="Reel "]',
  '[aria-label="Reels"]',
].join(", ");

let enabled = true;

function isReelsPage() {
  return /^\/(reel|reels)(\/|$)/.test(location.pathname);
}

// Mark whatever holds a reel link: the whole post in the feed (this also
// catches the "Reels" carousel), the menu entry in a sidebar, or else the link.
function markReels(root) {
  root.querySelectorAll(REEL_SELECTOR).forEach((a) => {
    const target =
      a.closest('[role="feed"] > div') ||
      a.closest('[role="article"]') ||
      a.closest("li") ||
      a;
    target.setAttribute(HIDDEN_ATTR, "");
  });
}

function apply() {
  document.documentElement.classList.toggle(ROOT_CLASS, enabled);
  if (enabled && isReelsPage()) sbShowOverlay("Reels are blocked.", "/", "Back to Facebook");
  else sbHideOverlay();
}

sbWatchSetting("facebook", (value) => {
  enabled = value;
  apply();
});

// Facebook loads the feed endlessly: mark new posts as soon as they appear.
new MutationObserver(() => {
  if (enabled && document.body) markReels(document.body);
}).observe(document.documentElement, { childList: true, subtree: true });

// Facebook changes pages without reloading and fires no event for it,
// so check the URL on a short interval (also keeps the reel paused).
window.addEventListener("popstate", apply);
let lastPath = location.pathname;
setInterval(() => {
  // Facebook rewrites <html class="..."> on its own; put our class back.
  if (enabled && !document.documentElement.classList.contains(ROOT_CLASS)) apply();
  if (location.pathname !== lastPath) {
    lastPath = location.pathname;
    apply();
  }
  if (enabled && isReelsPage()) {
    sbShowOverlay("Reels are blocked.", "/", "Back to Facebook");
    sbPauseVideos();
  }
}, 500);
