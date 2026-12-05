const ROOT_CLASS = "sb-on";

let enabled = true;

function isShortsPage() {
  return location.pathname.startsWith("/shorts");
}

function apply() {
  document.documentElement.classList.toggle(ROOT_CLASS, enabled);
  if (enabled && isShortsPage()) sbShowOverlay("Shorts are blocked.", "/", "Back to YouTube");
  else sbHideOverlay();
}

// Load state ASAP (document_start) so there is no flash of Shorts.
sbWatchSetting("youtube", (value) => {
  enabled = value;
  apply();
});

// YouTube is a single-page app: re-check on its navigation events,
// plus a light interval as a safety net (also keeps paused video paused).
window.addEventListener("yt-navigate-finish", apply);
window.addEventListener("popstate", apply);
setInterval(() => {
  if (enabled && isShortsPage()) {
    sbShowOverlay("Shorts are blocked.", "/", "Back to YouTube");
    sbPauseVideos();
  }
}, 500);
