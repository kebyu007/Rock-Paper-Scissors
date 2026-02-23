"use strict";

// TOSH - 0
// QAYCHI - 1
// QOG'OZ - 2

const values = {
  0: "STONE",
  1: "SCISSORS",
  2: "PAPER",
};

const selectBtns = document.querySelectorAll(".select-btn");

const getComputerVal = () => Math.floor(Math.random() * 3);

selectBtns.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const selectedVal = this.dataset.value;
    const computerVal = getComputerVal();

    const res = getRes(selectedVal, computerVal);

    alert(
      `You: ${values[selectedVal]}\nComputer: ${values[computerVal]}\n\n Result: ${res}`
    );
  });
});

function getRes(selectedVal, computerVal) {
  if (selectedVal == computerVal) {
    return "Tie";
  }

  if (
    (selectedVal == 0 && computerVal == 1) ||
    (selectedVal == 1 && computerVal == 2) ||
    (selectedVal == 2 && computerVal == 0)
  ) {
    return "Win";
  } else {
    return "Lose";
  }
}
