const buttons = document.querySelectorAll("button[data-key]");

function render(btn, enabled) {
  btn.textContent = `${btn.dataset.label}: ${enabled ? "BLOCKED" : "allowed"}`;
  btn.className = enabled ? "on" : "off";
}

buttons.forEach((btn) => {
  const key = btn.dataset.key;
  chrome.storage.local.get({ [key]: true }, (s) => render(btn, s[key]));
  btn.addEventListener("click", () => {
    chrome.storage.local.get({ [key]: true }, (s) => {
      const enabled = !s[key];
      chrome.storage.local.set({ [key]: enabled }, () => render(btn, enabled));
    });
  });
});
