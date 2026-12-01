(function () {
  "use strict";

  window.GAMESTATE = {
    wood: 9, seeds: 8, oil: 6, warmth: 9,
    hunger: 78, wolves: 11, wall: 3, plants: 12
  };

  var VALID = ["cover", "night", "ledger", "dawn"];
  var shot = "cover";
  try {
    var q = new URLSearchParams(window.location.search).get("shot");
    if (q && VALID.indexOf(q) !== -1) shot = q;
  } catch (e) {}

  var flashEl = document.getElementById("flash");
  var flashTimer = null;

  function render() {
    if (window.RENDER && typeof window.RENDER.drawShot === "function") {
      window.RENDER.drawShot(shot);
    }
  }

  function flash(text) {
    if (!flashEl || text === undefined || text === null || text === "") return;
    flashEl.textContent = String(text);
    flashEl.style.opacity = "1";
    if (flashTimer) clearTimeout(flashTimer);
    flashTimer = setTimeout(function () {
      flashEl.textContent = "";
      flashEl.style.opacity = "0";
    }, 900);
  }

  window.addEventListener("keydown", function (ev) {
    var msg;
    if (window.SIM && typeof window.SIM.KEYS === "function") {
      msg = window.SIM.KEYS(window.GAMESTATE, ev.key);
    }
    render();
    flash(msg);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();