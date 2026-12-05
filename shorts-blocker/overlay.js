// Shared by the YouTube and Facebook scripts (loaded first in each content script).
const SB_MESSAGE = "Go and study your Quran or your dev!";
const SB_OVERLAY_ID = "sb-overlay";

function sbShowOverlay(subtitle, backHref, backLabel) {
  if (document.getElementById(SB_OVERLAY_ID) || !document.body) return;
  const box = document.createElement("div");
  box.id = SB_OVERLAY_ID;
  box.innerHTML = "<h1></h1><p></p><a></a>";
  box.querySelector("h1").textContent = SB_MESSAGE;
  box.querySelector("p").textContent = subtitle;
  const link = box.querySelector("a");
  link.href = backHref;
  link.textContent = backLabel;
  document.body.appendChild(box);
  sbPauseVideos();
}

function sbHideOverlay() {
  document.getElementById(SB_OVERLAY_ID)?.remove();
}

function sbPauseVideos() {
  document.querySelectorAll("video").forEach((v) => !v.paused && v.pause());
}

// Read one on/off setting and call onChange now and whenever the popup flips it.
function sbWatchSetting(key, onChange) {
  chrome.storage.local.get({ [key]: true }, (s) => onChange(s[key]));
  chrome.storage.onChanged.addListener((changes) => {
    if (changes[key]) onChange(changes[key].newValue);
  });
}
