const buttons = document.querySelectorAll(".track-btn");
const sections = document.querySelectorAll(".track-section");

function applyTrack(track, updateUrl = true) {
  const valid = ["all", "ml", "swe"].includes(track) ? track : "all";

  buttons.forEach((btn) => {
    const active = btn.dataset.track === valid;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  sections.forEach((sec) => {
    const show = valid === "all" || sec.dataset.sectionTrack === valid;
    sec.classList.toggle("hidden", !show);
  });

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (valid === "all") {
      url.searchParams.delete("track");
    } else {
      url.searchParams.set("track", valid);
    }
    window.history.replaceState({}, "", url.toString());
  }
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => applyTrack(btn.dataset.track, true));
});

const initial = new URLSearchParams(window.location.search).get("track") || "all";
applyTrack(initial, false);
