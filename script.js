const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-val");

    if (value) {
      display.value += value;
    }
  });
});

// Clear button
document.getElementById("clear").addEventListener("click", () => {
  display.value = "";
});

// Equal button
document.getElementById("equal").addEventListener("click", () => {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
});
