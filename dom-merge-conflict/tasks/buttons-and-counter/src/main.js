  export function Main() {
  const main = document.createElement("main");
  main.innerHTML = `
        <p id="counter" data-testid="counter">0</p>
        <button id="increment">Increment</button>
          <button id="increment">Decrement</button>
    `;
  const button =main.querySelector("#increment");
  const button2 =main.querySelector("#decrement");
  const counter =main.querySelector("#counter");
  button.addEventListener("click", () => {
    increment(counter)});
  button.addEventListener("click", () => {
    (counter);
  });

  return main;
}