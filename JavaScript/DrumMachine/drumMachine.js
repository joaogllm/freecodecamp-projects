const pads = document.querySelectorAll(".drum-pad");
const powerBtn = document.getElementById("power-toggle");
const powerBtnStatus = document.getElementById("power-status");
function flashPad(pad) {
  pad.classList.add("active");
  setTimeout(() => pad.classList.remove("active"), 120);
}

function playPad(pad) {
  if (!powerBtn.checked) return;
  flashPad(pad);
  document.getElementById("display").textContent = pad.id.replaceAll("-", " ");
  const clip = pad.querySelector(".clip");
  clip.currentTime = 0;
  clip.play().catch((err) => {
    console.log(err.name, err.message);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.toUpperCase();
  const pad = Array.from(pads).find((p) => p.textContent.trim() === key);
  if (!pad) return; // not one of the drum keys
  playPad(pad);
});

pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    playPad(pad);
  });
});
powerBtn.addEventListener("change", () => {
  powerBtnStatus.textContent = powerBtn.checked ? "ON" : "OFF";
});
