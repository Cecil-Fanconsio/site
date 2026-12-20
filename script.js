/*Shortens this long flippin statement to just Id */
const Id = document.getElementById.bind(document);
let count = 0;
counter.textContent = count; /* sets counter to 0 */

const counter = Id("counter");
const add = Id("add");
const subtract = Id("subtract");
const reset = Id("reset");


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
