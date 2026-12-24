// Shortens this long flippin statement to just Id
const Id = document.getElementById.bind(document);
let count = 0;

const counter = Id("counter");
const add = Id("add");
const subtract = Id("subtract");
const reset = Id("reset");
const ambience = Id("ambience");
const playPause = Id("playPause");
const volume = Id("volume");

add.addEventListener("click", () => {
  count++;
  counter.textContent = count;
});

subtract.addEventListener("click", () => {
  count--;
  counter.textContent = count;
});

reset.addEventListener("click", () => {
  count = 0;
  counter.textContent = count;
});

// Toggles audio being paused and unpaused
playPause.addEventListener("click", () => {

  if (ambience.paused()) {
    ambience.play()
  } else {
    ambience.pause()
  }
})

volume.addEventListener(input, () => {

  ambience.volume = volume.value;
})
